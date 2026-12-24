"use client";

import { useEffect, useState } from "react";

export interface SvgSize {
  width: number;
  height: number;
}

const cache = new Map<string, Promise<string>>();

function loadSvg(src: string) {
  let markup = cache.get(src);
  if (!markup) {
    markup = fetch(src).then((res) => {
      if (!res.ok) throw new Error(`Failed to load ${src}: ${res.status}`);
      return res.text();
    });
    markup.catch(() => cache.delete(src));
    cache.set(src, markup);
  }
  return markup;
}

export default function SvgFigure({
  src,
  alt,
  size,
  wide = false,
  className,
}: {
  src: string;
  alt: string;
  size: SvgSize;
  wide?: boolean;
  className: string;
}) {
  // React rewrites innerHTML whenever this object's identity changes, which would drop hover state on every parent render.
  const [html, setHtml] = useState<{ __html: string } | null>(null);

  useEffect(() => {
    let live = true;
    loadSvg(src).then(
      (text) => live && setHtml({ __html: text }),
      () => {},
    );
    return () => {
      live = false;
    };
  }, [src]);

  if (html) {
    return <div className={className} dangerouslySetInnerHTML={html} />;
  }
  return (
    <div className={className}>
      <img src={src} alt={alt} width={size.width} height={size.height} className={`vfig ${wide ? "wide" : ""}`} />
    </div>
  );
}
