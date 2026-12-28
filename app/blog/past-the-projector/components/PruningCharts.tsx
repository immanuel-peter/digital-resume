"use client";

import { useState } from "react";
import { DATA, INK, KEEP, MODELS, WHAT, type ModelId, type PruneRule } from "../data";
import LineChart, { type Series } from "./LineChart";
import { useModel } from "./ModelContext";
import Segmented from "./Segmented";
import { useWidth } from "./useWidth";

const RULES: { value: PruneRule; label: string }[] = [
  { value: "uniform", label: "Even grid" },
  { value: "random", label: "Random" },
  { value: "edges_first", label: "Edges first" },
];
const PRUNED = Object.keys(DATA.e4) as ModelId[];
const SHORT_NAME: Partial<Record<ModelId, string>> = { nemotron3_omni: "Omni", muse_glimmer: "Muse", inkling2_mini: "Inkling", gemma4_31b: "Gemma 4", qwen3_8: "Qwen3.8" };

const X_KEEP = KEEP.map((v) => -v);
const X_TICKS = KEEP.map((v): [number, string] => [-v, `${v}%`]);

const evenly = (size: number, count: number) => (count === 1 ? [0] : Array.from({ length: count }, (_, i) => Math.round((i * (size - 1)) / (count - 1))));

/** Which cells of a `side` × `side` token grid survive when a rule keeps `count` of them. */
function keptTokens(rule: PruneRule, side: number, count: number) {
  const total = side * side;
  const all = Array.from({ length: total }, (_, i) => i);
  if (count === total) return new Set(all);

  if (rule === "random") {
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = total - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    return new Set(all.slice(0, count));
  }

  if (rule === "uniform") {
    const clamp = (v: number) => Math.max(1, Math.min(side, v));
    let rows = clamp(Math.round(Math.sqrt(count)));
    let cols = clamp(Math.ceil(count / rows));
    while (rows * cols < count) {
      if (rows < side && (rows <= cols || cols === side)) rows++;
      else cols++;
    }
    const grid = evenly(side, rows).flatMap((r) => evenly(side, cols).map((c) => r * side + c));
    return new Set(grid.length === count ? grid : evenly(grid.length, count).map((i) => grid[i]));
  }

  const center = (side - 1) / 2;
  const fromCenter = (i: number) => {
    const y = Math.abs(Math.floor(i / side) - center);
    const x = Math.abs((i % side) - center);
    return { ring: Math.max(x, y), distance: x * x + y * y };
  };
  return new Set(
    all
      .map((i) => ({ i, ...fromCenter(i) }))
      .sort((a, b) => a.ring - b.ring || a.distance - b.distance || a.i - b.i)
      .slice(0, count)
      .map(({ i }) => i),
  );
}

export default function PruningCharts() {
  const [ref, width] = useWidth();
  const { model } = useModel();
  const [rule, setRule] = useState<PruneRule>("uniform");
  const [step, setStep] = useState(3);

  const wasPruned = PRUNED.includes(model);
  const shown = wasPruned ? model : "nemotron3_omni";
  const { g: side, c: curves } = DATA.e4[shown]!;
  const curve = curves[rule];
  const total = side * side;
  const kept = keptTokens(rule, side, curve.n[step]);
  const cell = 320 / side;

  const narrow = width < 480;
  const ruleName = RULES.find((r) => r.value === rule)!.label.toLowerCase();
  const margin = { left: 46, right: narrow ? 104 : 142 };
  const shortNames = new Map(PRUNED.map((m) => [MODELS[m].n, SHORT_NAME[m]!]));
  const endLabel = (s: Series) => (narrow ? shortNames.get(s.name)! : s.name);

  return (
    <div className="two">
      <div className="side tile">
        <svg viewBox="0 0 320 320" aria-hidden="true">
          <use href="#photo" width="320" height="320" />
          {Array.from({ length: total }, (_, i) => (
            <rect
              key={i}
              x={(i % side) * cell + 0.75}
              y={Math.floor(i / side) * cell + 0.75}
              width={cell - 1.5}
              height={cell - 1.5}
              fill={kept.has(i) ? "none" : INK}
              fillOpacity={0.9}
              stroke="#fff"
              strokeOpacity={kept.has(i) ? 0.75 : 0}
            />
          ))}
        </svg>
        <div className="keepc">
          <label htmlFor="keep">Image tokens kept</label>
          <input id="keep" className="keep" type="range" min={0} max={4} step={1} value={step} onChange={(e) => setStep(Number(e.target.value))} aria-valuetext={`${KEEP[step]}%, ${curve.n[step]} of ${total} tokens`} />
          <div className="keepl" aria-hidden="true">
            {KEEP.map((v) => (
              <span key={v}>{v}%</span>
            ))}
          </div>
        </div>
        <div className="readout">
          <div>
            <b>{curve.t[step].toFixed(0)}%</b>
            <span>same next word</span>
          </div>
          <div>
            <b>{curve.a[step].toFixed(1)}%</b>
            <span>right class out of 100</span>
          </div>
        </div>
        <p className="note">
          {!wasPruned && `I did not prune ${MODELS[model].n}. Showing Nemotron 3 Omni. `}
          {MODELS[shown].n} keeps {curve.n[step]} of {total} tokens.
        </p>
      </div>
      <div ref={ref}>
        <div className="ctl">
          <Segmented label="Which tokens to drop" options={RULES} value={rule} onChange={setRule} />
        </div>
        <div className="axis-t">Shift in the next-word prediction (KL in nats, log scale)</div>
        <LineChart
          label={`Shift in next-word prediction by share of tokens kept, ${ruleName}`}
          height={262}
          margin={margin}
          log
          dots
          centerTicks
          markAt={step ? X_KEEP[step] : undefined}
          xDomain={[-100, -8]}
          yDomain={[0.01, 14]}
          yTicks={[0.01, 0.1, 1, 10]}
          xTicks={X_TICKS.slice(1)}
          stops={X_KEEP.slice(1)}
          endLabel={endLabel}
          series={PRUNED.map((m) => {
            const { k, l, h } = DATA.e4[m]!.c[rule];
            return { name: MODELS[m].n, x: X_KEEP.slice(1), y: k.slice(1), lo: l.slice(1), hi: h.slice(1), color: INK, highlighted: m === shown };
          })}
          tipHead={(i) => `${KEEP[i + 1]}% of tokens kept`}
          tipValue={(s, i) => s.y[i].toFixed(3)}
        />
        <div className="axis-t second">First-token accuracy (%)</div>
        <LineChart
          label={`First-token accuracy by share of tokens kept, ${ruleName}`}
          height={230}
          margin={margin}
          dots
          centerTicks
          markAt={X_KEEP[step]}
          xDomain={[-100, -8]}
          yDomain={[0, 60]}
          yTicks={[0, 20, 40, 60]}
          xTicks={X_TICKS}
          stops={X_KEEP}
          endLabel={endLabel}
          series={PRUNED.map((m) => ({ name: MODELS[m].n, x: X_KEEP, y: DATA.e4[m]!.c[rule].a, color: WHAT, highlighted: m === shown }))}
          tipHead={(i) => `${KEEP[i]}% of tokens kept`}
          tipValue={(s, i) => `${s.y[i].toFixed(1)}%`}
        />
      </div>
    </div>
  );
}
