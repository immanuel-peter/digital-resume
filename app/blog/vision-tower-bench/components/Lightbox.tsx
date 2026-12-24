"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import SvgFigure, { type SvgSize } from "./SvgFigure";

export interface LightboxImage {
  src: string;
  alt: string;
  svg?: SvgSize;
}

export default function Lightbox({
  image,
  onClose,
}: {
  image: LightboxImage;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => opener?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="font-display absolute top-4 right-4 z-10 rounded-full border border-white/30 px-4 py-2 text-sm text-white hover:bg-white/10"
      >
        ✕
      </button>
      {image.svg ? (
        <div className="contents" onClick={(e) => e.stopPropagation()} style={{ "--ratio": image.svg.width / image.svg.height } as CSSProperties}>
          <SvgFigure src={image.src} alt={image.alt} size={image.svg} className="vfig-stage" />
        </div>
      ) : (
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-[88vh] max-w-full object-contain"
          onClick={(e) => e.stopPropagation()}
        />
      )}
    </div>,
    document.body,
  );
}
