"use client";

import { DATA, INK, MODELS, WHAT, depthName, type ModelId } from "../data";
import LineChart from "./LineChart";
import { ProjectorKey } from "./SpatialCharts";
import { useWidth } from "./useWidth";

const NEMOTRONS: { id: ModelId; size: string; color: string; dash?: string }[] = [
  { id: "nemotron3_omni", size: "31B", color: "#d9822b" },
  { id: "nemotron35_bolt", size: "74B", color: WHAT, dash: "7 5" },
  { id: "nemotron35_super", size: "120B", color: "#7a3800", dash: "2 4" },
];
const CURVES = DATA.e1.occ;

const range = (step: number) => {
  const scores = NEMOTRONS.map(({ id }) => CURVES[id].y[step]);
  return { lo: Math.min(...scores), hi: Math.max(...scores) };
};
const START = range(0);
const END = range(8);
const START_GAP = (START.hi - START.lo).toFixed(1);
const END_GAP = (END.hi - END.lo).toFixed(1);

function Bracket({ x, top, bottom, label, lift = 0 }: { x: number; top: number; bottom: number; label: string; lift?: number }) {
  return (
    <>
      <path d={`M${x - 6} ${top}H${x}V${bottom}H${x - 6}`} fill="none" stroke={INK} strokeWidth={1.5} />
      <text x={x + 7} y={(top + bottom) / 2 + 5 - lift} className="strong">
        {label}
      </text>
    </>
  );
}

export default function NemotronChart() {
  const [ref, width] = useWidth();
  const narrow = width < 560;

  return (
    <div ref={ref}>
      <div className="key">
        {NEMOTRONS.map(({ id, size, color, dash }) => (
          <span key={id}>
            <svg width={30} height={6} aria-hidden="true">
              <line x1={0} x2={30} y1={3} y2={3} stroke={color} strokeWidth={3} strokeDasharray={dash} />
            </svg>
            {MODELS[id].n}, {size}
          </span>
        ))}
        <ProjectorKey />
      </div>
      <div className="axis-t">Naming accuracy with half the photo hidden (%)</div>
      <LineChart
        label={`Naming accuracy with half the photo hidden. The three models span ${START_GAP} points at the projector and ${END_GAP} points at the last layer`}
        height={330}
        margin={{ left: 62, right: narrow ? 62 : 100 }}
        projector
        dots
        allHighlighted
        xDomain={[0, 1]}
        yDomain={[8, 40]}
        yTicks={[10, 20, 30, 40]}
        yFormat={(v) => `${v}%`}
        xTicks={narrow ? [[0, "Projector"], [1, "Last layer"]] : [[0, "Projector"], [0.5, "Halfway"], [1, "Last layer"]]}
        stops={CURVES.nemotron35_bolt.x}
        series={NEMOTRONS.map(({ id, color, dash }) => ({ name: MODELS[id].n, x: CURVES[id].x, y: CURVES[id].y, color, dash, highlighted: true }))}
        tipHead={depthName}
        tipValue={(s, i) => `${s.y[i].toFixed(1)}%`}
      >
        {(X, Y) => (
          <>
            <Bracket x={X(0) + 20} top={Y(START.hi)} bottom={Y(START.lo)} label={`${START_GAP} points`} lift={24} />
            <Bracket x={X(1) + 16} top={Y(END.hi)} bottom={Y(END.lo)} label={narrow ? END_GAP : `${END_GAP} points`} />
          </>
        )}
      </LineChart>
    </div>
  );
}
