"use client";

import { useRef, type KeyboardEvent } from "react";

export type Option<T> = { value: T; label: string; ariaLabel?: string };

const STEP: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

export default function Segmented<T extends string | number>({ label, options, value, onChange, className = "seg" }: { label: string; options: Option<T>[]; value: T; onChange: (value: T) => void; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const onKeyDown = (e: KeyboardEvent) => {
    const step = STEP[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (options.findIndex((o) => o.value === value) + step + options.length) % options.length;
    onChange(options[next].value);
    ref.current!.querySelectorAll("button")[next].focus();
  };

  return (
    <div ref={ref} className={className} role="radiogroup" aria-label={label} onKeyDown={onKeyDown}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-label={o.ariaLabel} aria-checked={o.value === value} tabIndex={o.value === value ? 0 : -1} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
