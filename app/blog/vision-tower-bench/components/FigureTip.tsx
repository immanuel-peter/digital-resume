"use client";

import { useEffect, useRef } from "react";

export default function FigureTip() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tip = ref.current!;
    let active: SVGGElement | null = null;
    let raised: Node | null = null;

    const hide = () => {
      tip.hidden = true;
      active?.classList.remove("on");
      active?.ownerSVGElement?.classList.remove("hot");
      raised?.parentNode?.removeChild(raised);
      active = raised = null;
    };

    const show = (mark: SVGGElement) => {
      hide();
      active = mark;
      const svg = mark.ownerSVGElement!;
      mark.classList.add("on");
      svg.classList.add("hot");
      if (svg.classList.contains("spot")) {
        const copy = mark.cloneNode(true) as SVGGElement;
        copy.classList.add("top");
        raised = svg.appendChild(copy);
      }
      const [head, ...rest] = (mark.dataset.tip ?? "").split("|");
      tip.replaceChildren(
        Object.assign(document.createElement("b"), { textContent: head }),
        ...rest.map((textContent) => Object.assign(document.createElement("span"), { textContent })),
      );
      tip.hidden = false;
    };

    const onPointer = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      let mark = target?.closest<SVGGElement>(".vfig .s") ?? null;
      // Where wide hit areas overlap, prefer the tower whose visible mark is under the pointer.
      if (mark && target?.matches(".hit")) {
        const visible = document.elementsFromPoint(e.clientX, e.clientY).find((el) => el.closest(".vfig .s") && !el.matches(".hit"));
        mark = visible?.closest<SVGGElement>(".s") ?? mark;
      }
      if (!mark) {
        if (active) hide();
        return;
      }
      if (mark !== active) show(mark);
      const { offsetWidth: w, offsetHeight: h } = tip;
      tip.style.left = `${Math.max(8, Math.min(e.clientX + 14, window.innerWidth - w - 8))}px`;
      tip.style.top = `${e.clientY + 18 + h > window.innerHeight ? e.clientY - h - 12 : e.clientY + 18}px`;
    };

    document.addEventListener("pointermove", onPointer);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", hide);
    window.addEventListener("scroll", hide, { passive: true });
    return () => {
      hide();
      document.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", hide);
      window.removeEventListener("scroll", hide);
    };
  }, []);

  return <div ref={ref} className="vfig-tip" aria-hidden="true" hidden />;
}
