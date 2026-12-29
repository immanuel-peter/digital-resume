"use client";

import Scrubber from "./Scrubber";
import { usePlayback } from "./usePlayback";

type Layer = { layer: number; depth: number; gqa: number };

const COLUMNS = "grid grid-cols-[1fr_auto] gap-x-5 sm:grid-cols-[132px_1fr_44px]";

export default function LayerRace({ encoders }: { encoders: { name: string; layers: Layer[] }[] }) {
  const { ref, step, playing, seek, toggle } = usePlayback<HTMLDivElement>(100, 40);

  return (
    <div ref={ref} className="mn-shot rounded-xl p-4 sm:p-5">
      <div className={`${COLUMNS} pb-2 text-[13px] text-[#74746f]`}>
        <span className="flex items-center gap-2 sm:col-span-2">
          <span className="size-2.5 rounded-full bg-[#2563eb]" />
          Best layer so far
        </span>
        <span className="text-right">GQA</span>
      </div>
      {encoders.map(({ name, layers }) => {
        const reached = layers.filter((l) => l.depth * 100 <= step);
        const best = reached.length ? reached.reduce((a, b) => (b.gqa > a.gqa ? b : a)) : undefined;
        return (
          <div key={name} className={`${COLUMNS} items-center`}>
            <span className="text-sm font-medium">{name}</span>
            <div className="relative col-span-2 row-start-2 h-11 max-sm:mr-3 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:h-[50px]">
              <div className="absolute inset-x-0 top-4 h-px bg-[#dcdcd8]" />
              <div className="absolute inset-y-0 w-px bg-[#b5b5b0]" style={{ left: `${step}%` }} />
              {layers.map((l) => {
                const isBest = l === best;
                return (
                  <div key={l.layer} className="absolute top-4" style={{ left: `${l.depth * 100}%` }}>
                    <div className={`absolute size-3 -translate-1/2 rounded-full transition-[scale,background-color] duration-200 motion-reduce:transition-none ${isBest ? "scale-125 bg-[#2563eb]" : reached.includes(l) ? "bg-[#a8a8a3]" : "bg-[#dcdcd8]"}`} />
                    <div className={`absolute top-2.5 -translate-x-1/2 rounded-full px-1.5 text-[11px] leading-4 ${isBest ? "z-10 bg-[#2563eb] font-semibold text-white" : "bg-white text-[#74746f] max-sm:hidden"}`}>L{l.layer}</div>
                  </div>
                );
              })}
            </div>
            <span className="text-right text-sm font-semibold tabular-nums sm:col-start-3">{best ? (Math.round(best.gqa * 1000) / 1000).toFixed(3) : "–"}</span>
          </div>
        );
      })}
      <div className="mt-2 grid grid-cols-[auto_1fr_44px] items-center gap-x-5 sm:grid-cols-[132px_1fr_44px]">
        <Scrubber label="Depth through the encoder" valueText={`${step}% of the way through`} step={step} last={100} playing={playing} onSeek={seek} onToggle={toggle} />
        <span className="text-right text-sm tabular-nums text-[#74746f]">{step}%</span>
      </div>
    </div>
  );
}
