"use client";

import { sceneBlur, wordBlur } from "@/app/blog/past-the-projector/blur";
import type { DepthCurve } from "@/app/blog/past-the-projector/data";
import Scrubber from "./Scrubber";
import { usePlayback } from "./usePlayback";

type Curve = Pick<DepthCurve, "y" | "d">;

function Gauge({ name, curve, step, color }: { name: string; curve: Curve; step: number; color: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="text-[#74746f]">{name}</span>
        <span className="font-semibold tabular-nums">{curve.y[step].toFixed(1)}%</span>
      </div>
      <div className="relative mt-1.5 h-1.5 rounded-full bg-[#ececea]">
        <div className="h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${curve.y[step]}%`, background: color }} />
        <div className="absolute -inset-y-1 w-0.5 bg-[#141414]" style={{ left: `${curve.y[0]}%` }} />
      </div>
    </div>
  );
}

export default function ProjectorScrub({ layers, layerCount, naming, depth }: { layers: number[]; layerCount: number; naming: Curve; depth: Curve }) {
  const last = layers.length - 1;
  const { ref, step, playing, seek, toggle } = usePlayback<HTMLDivElement>(last, 450);
  const position = step ? `Layer ${layers[step]} of ${layerCount}` : "Projector";

  return (
    <div ref={ref} className="mn-shot rounded-xl p-4 sm:p-5">
      <div className="grid items-center gap-x-7 gap-y-4 sm:grid-cols-[1.35fr_1fr]" aria-hidden="true">
        <svg viewBox="0 0 320 220" className="block w-full overflow-hidden rounded-md bg-[#cfe1e9]">
          <g className="transition-[filter] duration-300 motion-reduce:transition-none" style={sceneBlur(depth.d[step])}>
            <use href="#photo" x="-12" y="-62" width="344" height="344" />
          </g>
        </svg>
        <div>
          <div className="mb-4 text-center text-[44px] leading-[1.25] font-bold tracking-[-0.03em] text-[#b85c00] transition-[filter] duration-300 motion-reduce:transition-none sm:mb-7 sm:text-left" style={wordBlur(naming.d[step])}>
            a teapot
          </div>
          <div className="flex flex-col gap-4">
            <Gauge name="Naming objects" curve={naming} step={step} color="#b85c00" />
            <Gauge name="Judging depth" curve={depth} step={step} color="#0a78a8" />
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-[auto_1fr_104px] items-center gap-x-5">
        <Scrubber label="Decoder depth" valueText={`${position}. Naming ${naming.y[step].toFixed(1)}%, depth ${depth.y[step].toFixed(1)}%`} step={step} last={last} playing={playing} onSeek={seek} onToggle={toggle} />
        <span className="text-right text-sm tabular-nums text-[#74746f]">{position}</span>
      </div>
    </div>
  );
}
