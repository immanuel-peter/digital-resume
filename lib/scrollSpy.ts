export interface ScrollSpyInput {
  sectionIds: readonly string[];
  sectionTops: readonly (number | null)[];
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
  topOffset: number;
  bottomTolerance: number;
}

export interface ScrollSpyState {
  progress: number;
  activeId: string;
}

export function computeScrollSpyState({
  sectionIds,
  sectionTops,
  scrollTop,
  scrollHeight,
  clientHeight,
  topOffset,
  bottomTolerance,
}: ScrollSpyInput): ScrollSpyState {
  const travel = scrollHeight - clientHeight;
  const progress =
    travel > 0 ? Math.min(1, Math.max(0, scrollTop / travel)) : 0;

  let activeId = sectionIds[0] ?? "";
  for (let i = 0; i < sectionIds.length; i += 1) {
    const top = sectionTops[i];
    if (top !== null && top <= topOffset) {
      activeId = sectionIds[i];
    }
  }

  if (
    sectionIds.length > 0 &&
    travel > bottomTolerance &&
    scrollTop >= travel - bottomTolerance
  ) {
    activeId = sectionIds[sectionIds.length - 1];
  }

  return { progress, activeId };
}
