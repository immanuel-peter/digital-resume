"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { BASE, BEAM, GHOST, HAIR, INK, MUTE } from "../data";
import { useTip } from "./ModelContext";
import { useWidth } from "./useWidth";

export type Series = {
  name: string;
  x: number[];
  y: number[];
  lo?: (number | null)[];
  hi?: (number | null)[];
  /** Unshifted scores, used to order the tooltip when `y` is a change. */
  raw?: number[];
  color: string;
  highlighted: boolean;
  dash?: string;
};

type Scale = (v: number) => number;

type Props = {
  label: string;
  height: number;
  margin?: Partial<{ top: number; right: number; bottom: number; left: number }>;
  series: Series[];
  stops: number[];
  xDomain: [number, number];
  yDomain: [number, number];
  xTicks: [number, string][];
  yTicks: number[];
  yFormat?: (v: number) => string;
  log?: boolean;
  centerTicks?: boolean;
  projector?: boolean;
  dots?: boolean;
  dashedAt?: number;
  markAt?: number;
  /** Every series is highlighted, so the tooltip sorts by value alone. */
  allHighlighted?: boolean;
  endLabel?: (s: Series) => string;
  tipHead: (stop: number) => string;
  tipValue: (s: Series, stop: number) => string;
  children?: (X: Scale, Y: Scale) => ReactNode;
};

function spread<T extends { y: number }>(labels: T[], gap: number, max: number) {
  const out = labels.map((l) => ({ ...l })).sort((a, b) => a.y - b.y);
  for (let i = 1; i < out.length; i++) out[i].y = Math.max(out[i].y, out[i - 1].y + gap);
  if (out[out.length - 1].y > max) {
    out[out.length - 1].y = max;
    for (let i = out.length - 2; i >= 0; i--) out[i].y = Math.min(out[i].y, out[i + 1].y - gap);
  }
  return out;
}

export default function LineChart({ label, height, margin, series, stops, xDomain, yDomain, xTicks, yTicks, yFormat = String, log, centerTicks, projector, dots, dashedAt, markAt, allHighlighted, endLabel, tipHead, tipValue, children }: Props) {
  const [ref, width] = useWidth();
  const svgRef = useRef<SVGSVGElement>(null);
  const lastStop = useRef(stops.length - 1);
  const [cursor, setCursor] = useState<number | null>(null);
  const { showTip, hideTip } = useTip();

  const m = { top: 10, right: 12, bottom: 26, left: 38, ...margin };
  const bottom = height - m.bottom;
  const right = width - m.right;
  const scaled = (v: number) => (log ? Math.log10(Math.max(v, yDomain[0])) : v);
  const X: Scale = (v) => m.left + ((v - xDomain[0]) / (xDomain[1] - xDomain[0])) * (right - m.left);
  const Y: Scale = (v) => bottom - ((scaled(v) - scaled(yDomain[0])) / (scaled(yDomain[1]) - scaled(yDomain[0]))) * (bottom - m.top);
  const point = (x: number, y: number) => `${X(x).toFixed(1)} ${Y(y).toFixed(1)}`;
  const line = (points: string[]) => `M${points.join("L")}`;
  const band = ({ x, lo, hi }: Series) => {
    const known = x.map((_, i) => i).filter((i) => lo![i] != null);
    return `${line([...known.map((i) => point(x[i], hi![i]!)), ...known.reverse().map((i) => point(x[i], lo![i]!))])}Z`;
  };

  const moveTo = (stop: number, clientX?: number, clientY?: number) => {
    lastStop.current = stop;
    setCursor(stop);
    const box = svgRef.current!.getBoundingClientRect();
    const rows = series
      .map((s) => ({ order: (s.raw ?? s.y)[stop], value: tipValue(s, stop), name: s.name, strong: s.highlighted && !allHighlighted }))
      .sort((a, b) => Number(b.strong) - Number(a.strong) || b.order - a.order);
    showTip(clientX ?? box.left + X(stops[stop]), clientY ?? box.top + height / 2, tipHead(stop), rows);
  };
  const leave = () => {
    setCursor(null);
    hideTip();
  };
  const onPointerMove = (e: PointerEvent) => {
    const px = e.clientX - svgRef.current!.getBoundingClientRect().left;
    const distances = stops.map((v) => Math.abs(X(v) - px));
    moveTo(distances.indexOf(Math.min(...distances)), e.clientX, e.clientY);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    moveTo(Math.max(0, Math.min(stops.length - 1, lastStop.current + step)));
  };

  const highlighted = series.filter((s) => s.highlighted);
  const drawn = [...series.filter((s) => !s.highlighted), ...highlighted];

  return (
    <div ref={ref} className="chart" style={{ minHeight: height }}>
      {width > 0 && (
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          height={height}
          tabIndex={0}
          role="img"
          aria-label={`${label}. Use the left and right arrow keys to read values, or open the table below.`}
          onPointerMove={onPointerMove}
          onPointerLeave={leave}
          onBlur={leave}
          onFocus={(e) => e.currentTarget.matches(":focus-visible") && moveTo(lastStop.current)}
          onKeyDown={onKeyDown}
        >
          {projector && <rect x={X(0) - 5} y={m.top} width={10} height={bottom - m.top} fill={BEAM} />}
          {yTicks.map((t) => (
            <g key={t}>
              <line x1={m.left} x2={right} y1={Y(t)} y2={Y(t)} stroke={t === 0 && !log ? BASE : HAIR} strokeWidth={t === 0 ? 1.5 : 1} />
              <text x={m.left - 9} y={Y(t) + 4.5} textAnchor="end">
                {yFormat(t)}
              </text>
            </g>
          ))}
          {xTicks.map(([v, text], i) => (
            <text key={text} x={X(v)} y={height - 6} textAnchor={centerTicks || (i > 0 && i < xTicks.length - 1) ? "middle" : i === 0 ? "start" : "end"}>
              {text}
            </text>
          ))}
          {dashedAt != null && <line x1={X(dashedAt)} x2={X(dashedAt)} y1={m.top} y2={bottom} stroke={INK} strokeWidth={1.5} strokeDasharray="4 4" />}
          {markAt != null && <line x1={X(markAt)} x2={X(markAt)} y1={m.top} y2={bottom} stroke={INK} strokeWidth={1.5} />}
          {drawn.map((s) => {
            const last = s.x.length - 1;
            return (
              <g key={s.name}>
                {s.highlighted && s.lo && <path d={band(s)} fill={s.color} opacity={0.17} />}
                <path d={line(s.x.map((v, i) => point(v, s.y[i])))} fill="none" stroke={s.highlighted ? s.color : GHOST} strokeWidth={s.highlighted ? 2.5 : 1.5} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={s.dash} />
                {s.highlighted && (dots ? s.x.map((v, i) => <circle key={v} cx={X(v)} cy={Y(s.y[i])} r={4.5} fill={s.color} stroke="#fff" strokeWidth={2} />) : <circle cx={X(s.x[last])} cy={Y(s.y[last])} r={5} fill={s.color} stroke="#fff" strokeWidth={2} />)}
              </g>
            );
          })}
          {endLabel &&
            spread(series.map((s) => ({ s, y: Y(s.y[s.y.length - 1]) + 5 })), 16, bottom + 2).map(({ s, y }) => (
              <text key={s.name} x={right + 12} y={y} className={s.highlighted ? "strong" : undefined}>
                {endLabel(s)}
              </text>
            ))}
          {children?.(X, Y)}
          {cursor != null && (
            <g>
              <line x1={X(stops[cursor])} x2={X(stops[cursor])} y1={m.top} y2={bottom} stroke={MUTE} strokeWidth={1} />
              {highlighted.map((s) => (
                <circle key={s.name} cx={X(s.x[cursor])} cy={Y(s.y[cursor])} r={4.5} fill={s.color} stroke="#fff" strokeWidth={2} />
              ))}
            </g>
          )}
        </svg>
      )}
    </div>
  );
}
