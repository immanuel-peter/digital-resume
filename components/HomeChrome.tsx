"use client";

import { HOME_SECTIONS, HOME_SECTION_IDS } from "@/lib/sections";
import { useScrollSpy } from "@/lib/useScrollSpy";

export default function HomeChrome() {
  const { barRef, activeId } = useScrollSpy({
    sectionIds: HOME_SECTION_IDS,
    topOffset: 240,
    bottomTolerance: 4,
  });

  return (
    <>
      <div className="mn-pbar" aria-hidden="true">
        <div ref={barRef} className="mn-pfill" />
      </div>
      <nav className="mn-toc" aria-label="Sections">
        {HOME_SECTIONS.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className={activeId === id ? "is-active" : undefined}>
            <span className="dot" />
            <span className="label">{label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
