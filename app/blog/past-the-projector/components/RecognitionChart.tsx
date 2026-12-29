"use client";

import { useState } from "react";
import { DATA, HAIR, MODELS, MODEL_IDS, WALL, WHAT, signed, type ModelId } from "../data";
import { useModel, useTip } from "./ModelContext";
import Segmented from "./Segmented";
import { useWidth } from "./useWidth";

const HIDDEN = [
  { value: 0, label: "Clear" },
  { value: 1, label: "25%", ariaLabel: "25% hidden" },
  { value: 2, label: "50%", ariaLabel: "50% hidden" },
];
const SHARE = [0, 0.25, 0.5];
const BY_GAP = [...MODEL_IDS].sort((a, b) => DATA.e3[b][0].g[0] - DATA.e3[a][0].g[0]);

const FULL = "#d9822b";
const PROBE = "#7a3800";
const BAR = 11;

export default function RecognitionChart() {
  const [ref, width] = useWidth();
  const { model, pick } = useModel();
  const { showTip, hideTip } = useTip();
  const [hidden, setHidden] = useState(0);

  const patch = 320 * Math.sqrt(SHARE[hidden]);
  const narrow = width < 470;
  const left = narrow ? 6 : 148;
  const top = 6;
  const row = narrow ? 64 : 48;
  const height = top + row * BY_GAP.length + 26;
  const X = (v: number) => left + (v / 100) * (width - left - 44);

  const describe = (m: ModelId, x: number, y: number) => {
    const d = DATA.e3[m][hidden];
    showTip(x, y, MODELS[m].n, [
      { value: `${d.last.toFixed(1)}%`, name: "probe, last layer" },
      { value: `${d.proj.toFixed(1)}%`, name: "probe, projector" },
      { value: `${d.full.toFixed(1)}%`, name: "says it, full name" },
      { value: `${d.first.toFixed(1)}%`, name: "says it, first token" },
      { value: signed(d.g[0]), name: `full name minus probe (${signed(d.g[1])} to ${signed(d.g[2])})`, strong: true },
    ]);
  };

  return (
    <div className="two">
      <div className="side tile">
        <svg viewBox="0 0 320 320" aria-hidden="true">
          <use href="#photo" width="320" height="320" />
          <rect x={hidden === 1 ? 118 : (320 - patch) * 0.62} y={(320 - patch) * 0.6} width={patch} height={patch} fill="#7f7f7f" />
        </svg>
        <p className="txt">
          This is a photo of a <span className="blank" />
        </p>
        <div className="ctl under">
          <Segmented label="How much of the photo is hidden" options={HIDDEN} value={hidden} onChange={setHidden} />
        </div>
      </div>
      <div>
        <div className="key">
          <span>
            <i style={{ background: "#fff", boxShadow: `inset 0 0 0 2px ${WHAT}` }} />
            Says it, first token
          </span>
          <span>
            <i style={{ background: FULL }} />
            Says it, full name
          </span>
          <span>
            <i style={{ background: PROBE }} />
            Probe, last layer
          </span>
        </div>
        <div ref={ref} className="chart" style={{ minHeight: height }}>
          {width > 0 && (
            <svg viewBox={`0 0 ${width} ${height}`} height={height} role="group" aria-label="Accuracy by model, three bars each">
              {[0, 25, 50, 75, 100].map((t) => (
                <g key={t}>
                  <line x1={X(t)} x2={X(t)} y1={top} y2={height - 24} stroke={HAIR} />
                  <text x={X(t)} y={height - 6} textAnchor="middle">
                    {t}%
                  </text>
                </g>
              ))}
              {BY_GAP.map((m, i) => {
                const d = DATA.e3[m][hidden];
                const y = top + row * i;
                const barsTop = y + (narrow ? 22 : 6);
                return (
                  <g
                    key={m}
                    className="pickable"
                    tabIndex={0}
                    role="button"
                    aria-pressed={m === model}
                    aria-label={`${MODELS[m].n}: first token ${d.first.toFixed(1)}%, full name ${d.full.toFixed(1)}%, probe ${d.last.toFixed(1)}%. Highlight this model.`}
                    onClick={() => pick(m)}
                    onKeyDown={(e) => {
                      if (e.key !== "Enter" && e.key !== " ") return;
                      e.preventDefault();
                      pick(m);
                    }}
                    onPointerMove={(e) => describe(m, e.clientX, e.clientY)}
                    onPointerLeave={hideTip}
                    onBlur={hideTip}
                    onFocus={(e) => {
                      if (!e.currentTarget.matches(":focus-visible")) return;
                      const box = e.currentTarget.getBoundingClientRect();
                      describe(m, box.left + box.width / 2, box.top);
                    }}
                  >
                    <rect x={0} y={y + 1} width={width} height={row - 2} rx={5} fill={WALL} fillOpacity={m === model ? 0.75 : 0} />
                    <text x={8} y={narrow ? y + 16 : y + row / 2 + 5} className={m === model ? "strong" : undefined}>
                      {MODELS[m].n}
                    </text>
                    {[
                      { id: "first", value: d.first, fill: "#fff", stroke: WHAT, inset: 1 },
                      { id: "full", value: d.full, fill: FULL, inset: 0 },
                      { id: "probe", value: d.last, fill: PROBE, inset: 0 },
                    ].map(({ id, value, fill, stroke, inset }, j) => {
                      const barY = barsTop + j * (BAR + 1.5);
                      return (
                        <g key={id}>
                          <rect x={X(0) + inset} y={barY + inset} width={Math.max(1, X(value) - X(0) - 2 * inset)} height={BAR - 2 * inset} rx={1.5} fill={fill} stroke={stroke} strokeWidth={2} />
                          <text x={X(value) + 6} y={barY + 10} className="tiny">
                            {value.toFixed(0)}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
