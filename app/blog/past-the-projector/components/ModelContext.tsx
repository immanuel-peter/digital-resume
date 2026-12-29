"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { DEFAULT_MODEL, MODELS, type ModelId } from "../data";

export type TipRow = { value: string; name: string; strong?: boolean };
type Tip = { x: number; y: number; head: string; rows: TipRow[] };
type TipActions = { showTip: (x: number, y: number, head: string, rows: TipRow[]) => void; hideTip: () => void };

const ModelContext = createContext<{ model: ModelId; pick: (id: ModelId) => void } | null>(null);
const TipContext = createContext<TipActions | null>(null);

export const useModel = () => useContext(ModelContext)!;
export const useTip = () => useContext(TipContext)!;

export function SelectedModelName() {
  return MODELS[useModel().model].n;
}

function TipBox({ tip }: { tip: Tip }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current!;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const left = tip.x + 16 + w > window.innerWidth ? tip.x - w - 16 : tip.x + 16;
    el.style.left = `${Math.max(8, Math.min(window.innerWidth - w - 8, left))}px`;
    el.style.top = `${Math.max(8, Math.min(window.innerHeight - h - 8, tip.y - h / 2))}px`;
  }, [tip]);

  return (
    <div ref={ref} className="tip" aria-hidden="true">
      <div className="h">{tip.head}</div>
      {tip.rows.map((row) => (
        <div key={row.name} className={row.strong ? "r me" : "r"}>
          <b>{row.value}</b>
          <span>{row.name}</span>
        </div>
      ))}
    </div>
  );
}

export function PostProvider({ children }: { children: ReactNode }) {
  const [model, pick] = useState<ModelId>(DEFAULT_MODEL);
  const [tip, setTip] = useState<Tip | null>(null);
  const selection = useMemo(() => ({ model, pick }), [model]);
  const actions = useMemo<TipActions>(() => ({ showTip: (x, y, head, rows) => setTip({ x, y, head, rows }), hideTip: () => setTip(null) }), []);

  useEffect(() => {
    window.addEventListener("scroll", actions.hideTip, { passive: true });
    return () => window.removeEventListener("scroll", actions.hideTip);
  }, [actions]);

  return (
    <ModelContext.Provider value={selection}>
      <TipContext.Provider value={actions}>
        {children}
        {tip && <TipBox tip={tip} />}
      </TipContext.Provider>
    </ModelContext.Provider>
  );
}
