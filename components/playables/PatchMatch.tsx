"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { usePlayback } from "./usePlayback";

type Tower = { key: string; name: string; plateSrc: string; grid: number };
type Point = { x: number; y: number };

const EAGLE_HEAD: Point = { x: 0.27, y: 0.2 };
const MAX_COLOR_DISTANCE = 70;
const ARROWS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

const clamp = (v: number) => Math.max(0, Math.min(0.999, v));

async function readPatches({ plateSrc, grid }: Tower) {
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.src = plateSrc;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = grid;
  const context = canvas.getContext("2d")!;
  context.imageSmoothingEnabled = false;
  context.drawImage(image, 0, 0, grid, grid);
  return context.getImageData(0, 0, grid, grid).data;
}

function matchPatches(patches: Uint8ClampedArray, picked: number) {
  const channel = (patch: number, c: number) => patches[patch * 4 + c] - patches[picked * 4 + c];
  return Array.from({ length: patches.length / 4 }, (_, i) => Math.hypot(channel(i, 0), channel(i, 1), channel(i, 2)) <= MAX_COLOR_DISTANCE);
}

function Wash({ matches, grid }: { matches?: boolean[]; grid: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const context = ref.current!.getContext("2d")!;
    context.clearRect(0, 0, grid, grid);
    context.fillStyle = "rgba(255, 255, 255, 0.82)";
    matches?.forEach((match, i) => {
      if (!match) context.fillRect(i % grid, Math.floor(i / grid), 1, 1);
    });
  }, [matches, grid]);

  return <canvas ref={ref} width={grid} height={grid} className="absolute inset-0 size-full [image-rendering:pixelated]" />;
}

export default function PatchMatch({ photo, towers }: { photo: string; towers: Tower[] }) {
  const { ref, step, seek } = usePlayback<HTMLDivElement>(towers.length - 1, 1500);
  const [point, setPoint] = useState(EAGLE_HEAD);
  const [patches, setPatches] = useState<Record<string, Uint8ClampedArray>>({});

  useEffect(() => {
    towers.forEach((tower) => {
      readPatches(tower).then(
        (data) => setPatches((all) => ({ ...all, [tower.key]: data })),
        () => {},
      );
    });
  }, [towers]);

  const { key, name, plateSrc, grid } = towers[step];
  const column = Math.floor(point.x * grid);
  const row = Math.floor(point.y * grid);
  const matches = patches[key] && matchPatches(patches[key], row * grid + column);
  const share = matches && Math.round((matches.filter(Boolean).length / matches.length) * 100);

  const pick = (next: Point) => {
    seek(step);
    setPoint({ x: clamp(next.x), y: clamp(next.y) });
  };
  const pickAtPointer = (e: MouseEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    pick({ x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height });
  };
  const pickWithArrows = (e: KeyboardEvent) => {
    const move = ARROWS[e.key];
    if (!move) return;
    e.preventDefault();
    pick({ x: (column + move[0] + 0.5) / grid, y: (row + move[1] + 0.5) / grid });
  };

  const panes = [
    { src: photo, label: "Photo of a bald eagle" },
    { src: plateSrc, label: `${name} patch features as colors` },
  ];

  return (
    <div ref={ref}>
      <div className="grid grid-cols-2 gap-2">
        {panes.map(({ src, label }, i) => (
          <button
            key={label}
            type="button"
            aria-label={`${label}. Use the arrow keys to pick a patch.`}
            onPointerMove={(e) => e.pointerType === "mouse" && pickAtPointer(e)}
            onClick={(e) => e.detail > 0 && pickAtPointer(e)}
            onKeyDown={pickWithArrows}
            className="mn-shot relative aspect-square cursor-crosshair overflow-hidden rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"
          >
            <img src={src} alt="" crossOrigin="anonymous" className={`size-full ${i ? "[image-rendering:pixelated]" : ""}`} />
            <Wash matches={matches} grid={grid} />
            <span className="absolute border-2 border-white outline-2 outline-[#141414]" style={{ left: `${(column / grid) * 100}%`, top: `${(row / grid) * 100}%`, width: `${100 / grid}%`, height: `${100 / grid}%` }} />
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {towers.map((tower, i) => (
            <button
              key={tower.key}
              type="button"
              aria-pressed={i === step}
              onClick={() => seek(i)}
              className={`min-h-9 cursor-pointer rounded-full px-3 text-[13px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414] ${i === step ? "bg-[#141414] text-white" : "bg-[#ececea] hover:bg-[#e0e0dd]"}`}
            >
              {tower.name}
            </button>
          ))}
        </div>
        <span className="text-sm tabular-nums text-[#74746f]">{share === undefined ? "" : `${share}% of patches match`}</span>
      </div>
    </div>
  );
}
