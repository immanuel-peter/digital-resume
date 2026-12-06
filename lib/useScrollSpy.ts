"use client";

import { useEffect, useRef, useState } from "react";
import { computeScrollSpyState } from "./scrollSpy";

export function useScrollSpy({
  sectionIds,
  topOffset,
  bottomTolerance = 4,
  resetKey,
}: {
  sectionIds: readonly string[];
  topOffset: number;
  bottomTolerance?: number;
  resetKey?: string;
}) {
  const barRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    let ticking = false;

    const paint = () => {
      ticking = false;
      const root = document.scrollingElement || document.documentElement;
      const sectionTops = sectionIds.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top : null;
      });
      const { progress, activeId: nextActiveId } = computeScrollSpyState({
        sectionIds,
        sectionTops,
        scrollTop: root.scrollTop,
        scrollHeight: root.scrollHeight,
        clientHeight: root.clientHeight,
        topOffset,
        bottomTolerance,
      });

      if (barRef.current) {
        barRef.current.style.width = `${(progress * 100).toFixed(2)}%`;
      }
      setActiveId(nextActiveId);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(paint);
      }
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [bottomTolerance, resetKey, sectionIds, topOffset]);

  return { barRef, activeId };
}
