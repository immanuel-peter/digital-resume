"use client";

import { useState } from "react";
import { BLUE, Bar, Cap, ORANGE } from "./ui";

const WORSE_SKILL = 0.06;
const MODEL_LEAN = 46;

const biasFree = (skill: number) => 0.5 + skill / 2;
const width = (v: number) => `${Math.max(2, Math.min(100, ((v - 0.5) / 0.2) * 100)).toFixed(1)}%`;

function ScoreBars({ title, hi, lo, hiColor, loColor }: { title: string; hi: number; lo: number; hiColor: string; loColor: string }) {
  return (
    <div className="flex-[1_1_220px] text-[13px]">
      <div className="mb-2.5 text-[13.5px] font-semibold">{title}</div>
      <div className="mb-1.5">
        <Bar label="Better layer" value={hi.toFixed(3)} width={width(hi)} color={hiColor} labelWidth={74} valueWidth={40} />
      </div>
      <div className="mb-2">
        <Bar label="Worse layer" value={lo.toFixed(3)} width={width(lo)} color={loColor} labelWidth={74} valueWidth={40} />
      </div>
      <div className="text-[13.5px]">
        Gap: <strong>{((hi - lo) * 100).toFixed(1)}</strong> points
      </div>
    </div>
  );
}

export default function LeanDemo() {
  const [lean, setLean] = useState(20);
  const [edge, setEdge] = useState(12);

  const b = lean / 100;
  const hiSkill = WORSE_SKILL + edge / 50;
  const original = (skill: number) => b * 0.5 + (1 - b) * biasFree(skill);

  return (
    <div className="mt-2 mb-[30px] rounded-[14px] bg-white p-6 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]">
      <div className="mb-1 text-[15px] font-semibold">Why the lean hides real differences</div>
      <Cap className="mb-[18px]">Two layers, one truly better. Drag the lean and watch the gap close in the original score.</Cap>
      <div className="mb-5 flex flex-wrap gap-6">
        <div className="flex-[1_1_220px]">
          <label htmlFor="lean" className="flex justify-between gap-3 text-[13.5px] font-medium">
            <span>Lean toward “A”</span>
            <span className="text-[#74746f]">{Math.round((b + (1 - b) * 0.5) * 100)}% of answers are A</span>
          </label>
          <input id="lean" type="range" min={0} max={100} step={1} value={lean} onChange={(e) => setLean(Number(e.target.value))} className="h-7 w-full accent-[#141414]" />
        </div>
        <div className="flex-[1_1_220px]">
          <label htmlFor="edge" className="flex justify-between gap-3 text-[13.5px] font-medium">
            <span>Better layer’s real edge</span>
            <span className="text-[#74746f]">{edge} points</span>
          </label>
          <input id="edge" type="range" min={0} max={20} step={1} value={edge} onChange={(e) => setEdge(Number(e.target.value))} className="h-7 w-full accent-[#141414]" />
        </div>
      </div>
      <button type="button" onClick={() => setLean(MODEL_LEAN)} className="mb-[22px] min-h-11 cursor-pointer rounded-full border border-[#141414] bg-white px-4 text-[13.5px] font-semibold">
        Set to this model: 73% “A”
      </button>
      <div className="flex flex-wrap gap-7">
        <ScoreBars title="Original score" hi={original(hiSkill)} lo={original(WORSE_SKILL)} hiColor={ORANGE} loColor="#e9a27a" />
        <ScoreBars title="Bias-free score" hi={biasFree(hiSkill)} lo={biasFree(WORSE_SKILL)} hiColor={BLUE} loColor="#93b4f5" />
      </div>
      <Cap className="mt-4">Toy model with balanced A/B keys; blind “A” answers pull both layers toward 0.50.</Cap>
    </div>
  );
}
