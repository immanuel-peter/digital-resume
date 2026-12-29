"use client";

import { useEffect, useRef, useState } from "react";
import { MODELS, MODEL_IDS } from "../data";
import { useModel } from "./ModelContext";
import Segmented from "./Segmented";

const OPTIONS = MODEL_IDS.map((value) => ({ value, label: MODELS[value].n }));

export default function ModelPicker() {
  const ref = useRef<HTMLElement>(null);
  const { model, pick } = useModel();
  const [titleGone, setTitleGone] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setTitleGone(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0));
    observer.observe(document.getElementById("intro")!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const list = ref.current!.querySelector<HTMLElement>(".models")!;
    const button = list.querySelector<HTMLElement>("[aria-checked=true]")!;
    list.scrollLeft = button.offsetLeft - list.offsetLeft - list.clientWidth / 2 + button.offsetWidth / 2;
  }, [model]);

  return (
    <nav ref={ref} className={titleGone ? "picker on" : "picker"} aria-label="Model shown in every chart">
      <div className="wrap">
        <a className="mark" href="#top">
          Past the <span>Projector</span>
        </a>
        <Segmented label="Model" className="models" options={OPTIONS} value={model} onChange={pick} />
      </div>
    </nav>
  );
}
