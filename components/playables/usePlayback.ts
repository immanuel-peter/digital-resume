import { useEffect, useRef, useState } from "react";

/** Steps from 0 to `last` whenever the element scrolls into view, until the visitor takes over. Starts at `last`, which is also what reduced-motion visitors see. */
export function usePlayback<T extends HTMLElement>(last: number, interval: number) {
  const ref = useRef<T>(null);
  const touched = useRef(false);
  const [step, setStep] = useState(last);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStep(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return setPlaying(false);
        if (touched.current) return;
        setStep(0);
        setPlaying(true);
      },
      { threshold: 0.6 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => (step < last ? setStep(step + 1) : setPlaying(false)), interval);
    return () => clearTimeout(timer);
  }, [playing, step, last, interval]);

  const seek = (next: number) => {
    touched.current = true;
    setPlaying(false);
    setStep(next);
  };
  const toggle = () => {
    touched.current = true;
    if (!playing && step === last) setStep(0);
    setPlaying(!playing);
  };

  return { ref, step, playing, seek, toggle };
}
