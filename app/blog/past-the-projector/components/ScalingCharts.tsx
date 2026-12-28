"use client";

import { useState } from "react";
import { DATA, HAIR, MODELS, MODEL_IDS, WHERE, WHERE_LIT, depthName, signed, type Channels, type SpatialTest } from "../data";
import LineChart from "./LineChart";
import { useModel } from "./ModelContext";
import Segmented from "./Segmented";
import { ModelKey, ProjectorKey, improvement } from "./SpatialCharts";
import { useWidth } from "./useWidth";

const OUTCOMES = [
  { id: "better", color: WHERE_LIT, className: "strong" },
  { id: "unclear", color: HAIR, className: undefined },
  { id: "worse", color: WHERE, className: "inv" },
] as const;

function CountChart({ channels, title }: { channels: Channels; title: string }) {
  const [ref, width] = useWidth();
  const counts = DATA.cnt[channels];
  const height = 132;
  const barWidth = Math.min(46, width / 8 - 5);

  return (
    <div>
      <h4>{title}</h4>
      <div ref={ref} className="chart" style={{ minHeight: height }}>
        {width > 0 && (
          <svg viewBox={`0 0 ${width} ${height}`} height={height} role="img" aria-label={`${title}, comparisons clearly worse at each depth: ${counts.worse.join(", ")}. Clearly better: ${counts.better.join(", ")}.`}>
            {counts.worse.map((_, depth) => {
              const x = ((depth + 0.5) / 8) * width;
              let top = 0;
              return (
                <g key={depth}>
                  {OUTCOMES.map(({ id, color, className }) => {
                    const count = counts[id][depth];
                    if (!count) return null;
                    const h = (count / 48) * 104;
                    const y = top;
                    top += h;
                    return (
                      <g key={id}>
                        <rect x={x - barWidth / 2} y={y + 0.75} width={barWidth} height={Math.max(1, h - 1.5)} fill={color} />
                        {h >= 14 && (
                          <text x={x} y={y + h / 2 + 5} textAnchor="middle" className={className}>
                            {count}
                          </text>
                        )}
                      </g>
                    );
                  })}
                  <text x={x} y={height - 8} textAnchor="middle">
                    {depth === 7 ? "Last" : `${depth + 1}/8`}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>
    </div>
  );
}

export function CountCharts() {
  return (
    <div className="pairp counts">
      <CountChart channels="raw" title="Raw features" />
      <CountChart channels="std" title="Standardized features" />
    </div>
  );
}

const TESTS: Record<SpatialTest, { label: string; yDomain: [number, number]; yTicks: number[] }> = {
  diode: { label: "Depth, DIODE", yDomain: [-27, 6], yTicks: [-20, -10, 0] },
  kitti: { label: "Depth, KITTI", yDomain: [-15, 3], yTicks: [-12, -8, -4, 0] },
  normal: { label: "Surface angles", yDomain: [-6.5, 1.5], yTicks: [-6, -4, -2, 0] },
  navi: { label: "NAVI", yDomain: [-21, 6], yTicks: [-20, -10, 0] },
  scannet: { label: "ScanNet", yDomain: [-8, 2], yTicks: [-6, -4, -2, 0] },
  spair: { label: "SPair-71k", yDomain: [-38, 12], yTicks: [-30, -20, -10, 0, 10] },
};
const TEST_OPTIONS = (Object.keys(TESTS) as SpatialTest[]).map((value) => ({ value, label: TESTS[value].label }));
const CHANNEL_OPTIONS: { value: Channels | "both"; label: string }[] = [
  { value: "raw", label: "Raw" },
  { value: "std", label: "Standardized" },
  { value: "both", label: "Both" },
];

export function ScalingCharts() {
  const { model } = useModel();
  const [channels, setChannels] = useState<Channels | "both">("both");
  const [test, setTest] = useState<SpatialTest>("diode");
  const { label, yDomain, yTicks } = TESTS[test];
  const unit = test === "normal" ? "°" : "";
  const shown: Channels[] = channels === "both" ? ["raw", "std"] : [channels];

  return (
    <>
      <div className="ctl">
        <Segmented label="Channel scaling" options={CHANNEL_OPTIONS} value={channels} onChange={setChannels} />
        <Segmented label="Spatial test" options={TEST_OPTIONS} value={test} onChange={setTest} />
      </div>
      <div className="key">
        <ModelKey color={WHERE} />
        <ProjectorKey />
      </div>
      <div className={shown.length === 1 ? "pairp one" : "pairp"}>
        {shown.map((c) => {
          const curves = (c === "raw" ? DATA.e1 : DATA.std)[test];
          return (
            <div key={c}>
              <h4>{c === "raw" ? "Raw" : "Standardized"}</h4>
              <div className="axis-t">{unit ? "Change since the projector, degrees, sign flipped" : "Change since the projector, points"}</div>
              <LineChart
                label={`${label}, ${c === "raw" ? "raw" : "standardized"} channels, change since the projector`}
                height={250}
                margin={{ left: 42, right: 22 }}
                projector
                centerTicks
                dashedAt={0.75}
                xDomain={[0, 1]}
                yDomain={yDomain}
                yTicks={yTicks}
                yFormat={(v) => (v ? signed(v, 0) : "0") + unit}
                xTicks={[
                  [0, "Projector"],
                  [0.75, "75%"],
                  [1, "Last"],
                ]}
                stops={curves[model].x}
                series={MODEL_IDS.map((m) => ({ name: MODELS[m].n, x: curves[m].x, ...improvement(curves[m], test), color: WHERE, highlighted: m === model }))}
                tipHead={depthName}
                tipValue={(s, i) => signed(s.y[i]) + unit}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}
