"use client";

import { useState } from "react";
import { DATA, MODELS, MODEL_IDS, WHERE, depthName, signed, type PairSet } from "../data";
import LineChart from "./LineChart";
import { useModel } from "./ModelContext";
import Segmented from "./Segmented";
import { ModelKey } from "./SpatialCharts";

type Order = "ab" | "ba";

const SETS: { value: PairSet; label: string }[] = [
  { value: "navi", label: "One object" },
  { value: "scannet", label: "One room" },
  { value: "spair", label: "Same category" },
];
const ORDERS: { value: Order; label: string }[] = [
  { value: "ab", label: "Original order" },
  { value: "ba", label: "Swapped" },
];

function Photo({ id }: { id: "photo" | "photo2" }) {
  return (
    <svg viewBox="0 0 320 320">
      <use href={`#${id}`} width="320" height="320" />
    </svg>
  );
}

export default function PairChart() {
  const { model } = useModel();
  const [set, setSet] = useState<PairSet>("navi");
  const [order, setOrder] = useState<Order>("ab");
  const curves = DATA.e2[set];
  const selected = curves[model];
  const verdicts = selected[`${order}c`];
  const scannet = set === "scannet";

  return (
    <div className="two">
      <div className="side pair" aria-hidden="true">
        <div className="lab">One shared context</div>
        <div className="ctx">
          <Photo id={order === "ab" ? "photo" : "photo2"} />
          <Photo id={order === "ab" ? "photo2" : "photo"} />
        </div>
        <div className="lab">Compared with two separate ones</div>
        <div className="apart">
          <div className="ctx">
            <Photo id="photo" />
          </div>
          <div className="ctx">
            <Photo id="photo2" />
          </div>
        </div>
      </div>
      <div>
        <div className="ctl">
          <Segmented label="Photo pairs" options={SETS} value={set} onChange={setSet} />
          <Segmented label="Photo order" options={ORDERS} value={order} onChange={setOrder} />
        </div>
        <div className="key">
          <ModelKey color={WHERE} />
        </div>
        <div className="axis-t">Points gained by sharing a context, by decoder depth</div>
        <LineChart
          label={`Points gained by sharing a context, ${SETS.find((s) => s.value === set)!.label}, ${order === "ab" ? "original" : "swapped"} order`}
          height={310}
          margin={{ right: 14 }}
          dots
          xDomain={[0.105, 1]}
          yDomain={scannet ? [-2.6, 1] : [-9, 4]}
          yTicks={scannet ? [-2, -1, 0, 1] : [-8, -4, 0, 4]}
          yFormat={(v) => (v ? signed(v, 0) : "0")}
          xTicks={[
            [0.115, "Early"],
            [0.5, "Halfway"],
            [1, "Last layer"],
          ]}
          stops={selected.x}
          series={MODEL_IDS.map((m) => ({ name: MODELS[m].n, x: curves[m].x, y: curves[m][order], lo: curves[m][`${order}l`], hi: curves[m][`${order}h`], color: WHERE, highlighted: m === model }))}
          tipHead={(i) => depthName(i + 1)}
          tipValue={(s, i) => signed(s.y[i], scannet ? 2 : 1)}
        />
        <p className="note">
          {MODELS[model].n}: clearly worse at {verdicts.filter((v) => v < 0).length} of 8 depths, clearly better at {verdicts.filter((v) => v > 0).length}.
        </p>
      </div>
    </div>
  );
}
