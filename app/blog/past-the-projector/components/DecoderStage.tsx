"use client";

import { useEffect, useRef, useState } from "react";
import { DATA, MODELS, signed, type DepthCurve } from "../data";
import { useModel } from "./ModelContext";

const LAST = 8;
const STEPS = Array.from({ length: LAST + 1 }, (_, i) => i);
const plateX = (step: number) => 262 + step * 56;
const plateHalfHeight = (step: number) => (step ? 62 + step * 10 : 36);
const percentOfStage = (x: number) => (x / 740) * 100;
const blur = (px: number, max: number) => ({ filter: `blur(${Math.max(0, Math.min(max, px)).toFixed(2)}px)` });

function Gauge({ name, note, curve, step, where }: { name: string; note: string; curve: DepthCurve; step: number; where?: boolean }) {
  return (
    <div className={where ? "gauge b" : "gauge"}>
      <div className="row">
        <span className="name">{name}</span>
        <b>{curve.y[step].toFixed(1)}%</b>
        <span className="d">{step ? `${signed(curve.d[step])} points since the projector` : "at the projector"}</span>
      </div>
      <div className="gb">
        <div className="fill" style={{ width: `${curve.y[step]}%` }} />
        <div className="from" style={{ left: `${curve.y[0]}%` }} />
      </div>
      <small>{note}</small>
    </div>
  );
}

export default function DecoderStage() {
  const { model } = useModel();
  const [step, setStep] = useState(LAST);
  const [playing, setPlaying] = useState(false);
  const paused = useRef(false);

  const stopAt = (next: number) => {
    setPlaying(false);
    paused.current = false;
    setStep(next);
  };
  const toggle = () => {
    if (!playing && !paused.current) setStep(0);
    paused.current = playing;
    setPlaying(!playing);
  };

  useEffect(() => {
    setPlaying(false);
    paused.current = false;
  }, [model]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStep(0);
    setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setStep(step + 1);
      if (step + 1 >= LAST) setPlaying(false);
    }, 420);
    return () => clearTimeout(timer);
  }, [playing, step]);

  const naming = DATA.e1.name1[model];
  const depth = DATA.e1.diode[model];
  const { l: layers, layers: layerCount } = MODELS[model];
  const beam = plateHalfHeight(step) * 0.8;
  const position = step === 0 ? "Projector" : step === LAST ? "Last layer" : `${Math.round(naming.x[step] * 100)}% of the way through`;

  return (
    <div className="stage">
      <div className="bench">
        <svg viewBox="0 0 740 300" role="img" aria-label="An image passes through the vision tower and the projector, then through the decoder layers">
          <rect x="4" y="98" width="104" height="104" rx="7" fill="#f3f7f8" />
          <use href="#photo" x="18" y="112" width="76" height="76" />
          <path d="M108 128L166 118V182L108 172Z" fill="#ffe3a6" opacity="0.3" />
          <ellipse cx="172" cy="150" rx="17" ry="50" fill="#7fb3c6" />
          <ellipse cx="167" cy="140" rx="6" ry="26" fill="#d7ecf3" opacity="0.7" />
          <path d={`M182 112L${plateX(0)} 128V172L182 188Z`} fill="#ffe3a6" opacity="0.3" />
          {step > 0 && <path d={`M${plateX(0)} 128L${plateX(step)} ${150 - beam}V${150 + beam}L${plateX(0)} 172Z`} fill="#ffe3a6" opacity="0.42" />}
          <text x="56" y="228" textAnchor="middle">
            Photo
          </text>
          <text x="172" y="228" textAnchor="middle">
            Tower
          </text>
          <text x={plateX(0)} y="228" textAnchor="middle">
            Projector
          </text>
          <text x={plateX(4.6)} y="16" textAnchor="middle">
            Decoder layers
          </text>
          {STEPS.map((i) => {
            const x = plateX(i);
            const h = plateHalfHeight(i);
            const w = i ? 9 : 15;
            return <path key={i} className={i === step ? "plate on" : i < step ? "plate past" : "plate"} d={`M${x - w} ${157 - h}L${x + w} ${143 - h}V${143 + h}L${x - w} ${157 + h}Z`} strokeLinejoin="round" onClick={() => stopAt(i)} />;
          })}
        </svg>
        <div className="stops" />
        <span className="ends" style={{ left: `${percentOfStage(plateX(step))}%`, transform: `translateX(${step === LAST ? -82 : -50}%)` }}>
          {step === 0 ? "At the projector" : step === LAST ? "Last layer" : `Layer ${layers[step]} of ${layerCount}`}
        </span>
        <button type="button" className="play" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} the layer-by-layer animation`}>
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d={playing ? "M3 2H6.5V14H3ZM9.5 2H13V14H9.5Z" : "M3 1.5L14 8L3 14.5Z"} />
          </svg>
          <span>{playing ? "Pause" : "Play"}</span>
        </button>
        <input
          className="scrub"
          type="range"
          min={0}
          max={LAST}
          step={1}
          value={step}
          onChange={(e) => stopAt(Number(e.target.value))}
          aria-label="Decoder depth"
          aria-valuetext={`${position}. Naming ${naming.y[step].toFixed(1)}%, depth ${depth.y[step].toFixed(1)}%`}
          style={{ left: `calc(${percentOfStage(plateX(0))}% - 12px)`, width: `calc(${percentOfStage(plateX(LAST) - plateX(0))}% + 24px)` }}
        />
      </div>
      <div className="projection" aria-hidden="true">
        <svg viewBox="0 0 320 220">
          <g className="scene" style={blur(1 - depth.d[step] * 0.42, 12)}>
            <use href="#photo" x="-12" y="-62" width="344" height="344" />
          </g>
        </svg>
        <div className="word" style={blur(6 - naming.d[step] * 0.28, 13)}>
          a teapot
        </div>
      </div>
      <div className="gauges">
        <Gauge name="Naming objects" note="Probe accuracy, 1 photo per class" curve={naming} step={step} />
        <Gauge name="Judging depth" note="Pixels within 25% of their true distance" curve={depth} step={step} where />
      </div>
      <p className="cap">Drag through the layers. The teapot is an illustration; its blur follows the two measured scores. White ticks mark the projector.</p>
    </div>
  );
}
