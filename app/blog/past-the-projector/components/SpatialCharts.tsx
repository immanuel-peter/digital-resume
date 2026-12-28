"use client";

import { useState } from "react";
import { BASE, BEAM, DATA, GHOST, HAIR, INK, MODELS, MODEL_IDS, WALL, WHAT, WHERE, depthName, signed, type DepthCurve, type Test } from "../data";
import LineChart from "./LineChart";
import { SelectedModelName, useModel, useTip } from "./ModelContext";
import Segmented from "./Segmented";
import { useWidth } from "./useWidth";

type Kind = "what" | "where";
type View = "last" | "depth" | "agg";

const COLOR = { what: WHAT, where: WHERE };
const EIGHTHS = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1];
const ENDS: [number, string][] = [
  [0, "Projector"],
  [1, "Last layer"],
];

const VIEWS: { value: View; label: string }[] = [
  { value: "last", label: "Last layer, all models" },
  { value: "depth", label: "By depth" },
  { value: "agg", label: "Where the loss lands" },
];

const TESTS: { id: Test; title: string; kind: Kind }[] = [
  { id: "name1", title: "Naming, 1 photo per class", kind: "what" },
  { id: "name100", title: "Naming, 91 photos per class", kind: "what" },
  { id: "occ", title: "Naming, half the photo hidden", kind: "what" },
  { id: "diode", title: "Depth, rooms and outdoors", kind: "where" },
  { id: "kitti", title: "Depth, road scenes", kind: "where" },
  { id: "normal", title: "Surface angles", kind: "where" },
  { id: "navi", title: "Matching points on one object", kind: "where" },
  { id: "scannet", title: "Matching points in a room", kind: "where" },
  { id: "spair", title: "Matching parts across a category", kind: "where" },
];

const FAMILIES: { id: keyof typeof DATA.agg; title: string; kind: Kind }[] = [
  { id: "name1", title: "Naming, 1 photo per class", kind: "what" },
  { id: "name100", title: "Naming, 91 photos per class", kind: "what" },
  { id: "occ", title: "Naming, half the photo hidden", kind: "what" },
  { id: "depth", title: "Depth, 2 datasets", kind: "where" },
  { id: "normal", title: "Surface angles, in degrees", kind: "where" },
  { id: "match", title: "Matching, 3 datasets", kind: "where" },
];

/** Surface angles are an error in degrees, so their change is negated to keep "up" meaning better. */
export function improvement(curve: DepthCurve, test: Test) {
  if (test !== "normal") return { y: curve.d, lo: curve.lo, hi: curve.hi };
  const negate = (v: number | null) => (v == null ? null : -v);
  return { y: curve.d.map((v) => -v), lo: curve.lo.map(negate), hi: curve.hi.map(negate) };
}

const tick = (unit: string) => (v: number) => (v ? signed(v, 0) : "0") + unit;

function LastLayerChart({ id, title, kind }: (typeof TESTS)[number]) {
  const [ref, width] = useWidth();
  const { model, pick } = useModel();
  const { showTip, hideTip } = useTip();
  const degrees = id === "normal";
  const unit = degrees ? "°" : "";
  const scoreUnit = degrees ? "°" : "%";

  const left = 128;
  const right = width - 10;
  const top = 4;
  const row = 23;
  const height = top + row * MODEL_IDS.length + 24;
  const [min, max] = kind === "what" ? [-10, 30] : degrees ? [-7, 1] : [-26, 2];
  const ticks = kind === "what" ? (right - left < 170 ? [0, 10, 20, 30] : [-10, 0, 10, 20, 30]) : degrees ? [-6, -4, -2, 0] : [-20, -10, 0];
  const X = (v: number) => left + ((v - min) / (max - min)) * (right - left);
  const ends = MODEL_IDS.map((m) => {
    const { y, lo, hi } = improvement(DATA.e1[id][m], id);
    return { m, value: y[8], lo: lo[8]!, hi: hi[8]!, curve: DATA.e1[id][m] };
  });

  return (
    <div ref={ref} className="chart" style={{ minHeight: height }}>
      {width > 0 && (
        <svg viewBox={`0 0 ${width} ${height}`} height={height} role="img" aria-label={`${title}, change from projector to last layer for each model. ${ends.map((e) => `${MODELS[e.m].n} ${signed(e.value)}`).join(", ")}${degrees ? " degrees, sign flipped." : " points."}`}>
          {ticks.map((v) => (
            <g key={v}>
              <line x1={X(v)} x2={X(v)} y1={top} y2={height - 22} stroke={v ? HAIR : BASE} strokeWidth={v ? 1 : 1.5} />
              <text x={X(v)} y={height - 5} textAnchor="middle">
                {tick(unit)(v)}
              </text>
            </g>
          ))}
          {ends.map(({ m, value, lo, hi, curve }, i) => {
            const y = top + row * i + row / 2;
            return (
              <g
                key={m}
                className="pickable"
                onClick={() => pick(m)}
                onPointerLeave={hideTip}
                onPointerMove={(e) =>
                  showTip(e.clientX, e.clientY, MODELS[m].n, [
                    { value: curve.y[0].toFixed(1) + scoreUnit, name: "projector" },
                    { value: curve.y[8].toFixed(1) + scoreUnit, name: "last layer" },
                    { value: signed(curve.d[8]) + unit, name: `change (${signed(curve.lo[8]!)} to ${signed(curve.hi[8]!)})`, strong: true },
                  ])
                }
              >
                <rect x={0} y={top + row * i + 1} width={width} height={row - 2} rx={4} fill={WALL} fillOpacity={m === model ? 0.75 : 0} />
                <text x={4} y={y + 5} className={m === model ? "strong small" : "small"}>
                  {MODELS[m].n}
                </text>
                <line x1={X(lo)} x2={X(hi)} y1={y} y2={y} stroke={COLOR[kind]} strokeWidth={2.5} strokeLinecap="round" opacity={0.55} />
                <circle cx={X(value)} cy={y} r={4.2} fill={COLOR[kind]} stroke="#fff" strokeWidth={1.2} />
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}

function DepthChart({ id, title, kind }: (typeof TESTS)[number]) {
  const { model } = useModel();
  const degrees = id === "normal";
  const curves = DATA.e1[id];
  return (
    <LineChart
      label={`${title}, change since the projector`}
      height={196}
      margin={{ right: 8 }}
      projector
      xDomain={[0, 1]}
      yDomain={degrees ? [-8, 3] : [-40, 30]}
      yTicks={degrees ? [-8, -4, 0] : [-40, -20, 0, 20]}
      yFormat={tick(degrees ? "°" : "")}
      xTicks={ENDS}
      stops={curves[model].x}
      series={MODEL_IDS.map((m) => ({ name: MODELS[m].n, x: curves[m].x, ...improvement(curves[m], id), raw: curves[m].y, color: COLOR[kind], highlighted: m === model }))}
      tipHead={depthName}
      tipValue={(s, i) => s.raw![i].toFixed(1) + (degrees ? "°" : "%")}
    />
  );
}

function FamilyChart({ id, title, kind }: (typeof FAMILIES)[number]) {
  const { y, lo, hi, n } = DATA.agg[id];
  const degrees = id === "normal";
  return (
    <LineChart
      label={`${title}, median change from the projector across 8 models`}
      height={178}
      projector
      dots
      allHighlighted
      xDomain={[0, 1]}
      yDomain={degrees ? [-6, 2] : kind === "what" ? [-14, 22] : [-14, 4]}
      yTicks={degrees ? [-6, -4, -2, 0] : kind === "what" ? [-10, 0, 10, 20] : [-12, -8, -4, 0]}
      yFormat={tick(degrees ? "°" : "")}
      xTicks={ENDS}
      stops={EIGHTHS}
      series={[{ name: degrees ? "median, degrees" : "median, points", x: EIGHTHS, y, ...(n > 1 && { lo, hi }), color: COLOR[kind], highlighted: true }]}
      tipHead={depthName}
      tipValue={(s, i) => signed(s.y[i])}
    />
  );
}

export default function SpatialCharts() {
  const [view, setView] = useState<View>("last");
  return (
    <>
      <div className="ctl">
        <Segmented label="What Figure 1 shows" options={VIEWS} value={view} onChange={setView} />
      </div>
      <div className="key">
        <span className="what">
          <i />
          What is it
        </span>
        <span className="where">
          <i />
          Where is it
        </span>
        {view === "depth" && <ModelKey color={INK} />}
        {view !== "last" && <ProjectorKey />}
      </div>
      <div className="grid9">
        {(view === "agg" ? FAMILIES : TESTS).map((t) => (
          <div key={`${view}-${t.id}`} className={t.kind}>
            <h4>{t.title}</h4>
            {view === "agg" ? <FamilyChart {...(t as (typeof FAMILIES)[number])} /> : view === "last" ? <LastLayerChart {...(t as (typeof TESTS)[number])} /> : <DepthChart {...(t as (typeof TESTS)[number])} />}
          </div>
        ))}
      </div>
    </>
  );
}

export function ModelKey({ color }: { color: string }) {
  return (
    <>
      <span>
        <i className="ln" style={{ background: color }} />
        <SelectedModelName />
      </span>
      <span>
        <i className="ln" style={{ background: GHOST }} />
        Other models
      </span>
    </>
  );
}

export function ProjectorKey() {
  return (
    <span>
      <i style={{ background: BEAM, boxShadow: "0 0 0 1px var(--mute)" }} />
      Projector
    </span>
  );
}
