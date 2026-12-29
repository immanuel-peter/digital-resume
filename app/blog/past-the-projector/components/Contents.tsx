"use client";

import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  { id: "setup", label: "Setup" },
  { id: "spatial", label: "What and where" },
  { id: "tower-design", label: "Same tower design" },
  { id: "two-photos", label: "Shared context" },
  { id: "says-knows", label: "Recognition" },
  { id: "pruning", label: "Token pruning" },
  { id: "discussion", label: "Conclusion" },
  { id: "reading", label: "Further reading" },
];

const WIDE = "(min-width: 1024px)";

function openReading(hash: string) {
  if (hash === "#reading") document.querySelector<HTMLDetailsElement>("#reading details")!.open = true;
}

export default function Contents() {
  const ref = useRef<HTMLDetailsElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const wide = window.matchMedia(WIDE);
    const sync = () => {
      ref.current!.open = wide.matches;
    };
    sync();
    openReading(window.location.hash);
    wide.addEventListener("change", sync);
    return () => wide.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    let frame = 0;
    const paint = () => {
      frame = 0;
      const root = document.documentElement;
      const passed = SECTIONS.filter(({ id }) => document.getElementById(id)!.getBoundingClientRect().top <= window.innerHeight * 0.35);
      const atEnd = root.scrollTop >= root.scrollHeight - root.clientHeight - 2;
      setActiveId((atEnd ? SECTIONS : passed).at(-1)?.id ?? null);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav className="toc" aria-label="Contents">
      <details ref={ref} open>
        <summary onClick={(e) => window.matchMedia(WIDE).matches && e.preventDefault()}>Contents</summary>
        <ol>
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={activeId === id ? "true" : undefined}
                onClick={() => {
                  openReading(`#${id}`);
                  if (!window.matchMedia(WIDE).matches) ref.current!.open = false;
                }}
              >
                {label}
              </a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
