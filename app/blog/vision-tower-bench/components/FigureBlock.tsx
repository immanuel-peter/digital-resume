import type { VTBFigure } from "../versions";
import type { LightboxImage } from "./Lightbox";
import SvgFigure from "./SvgFigure";

export default function FigureBlock({
  figure,
  framed = false,
  captionAs: Caption = "h3",
  className = "",
  onZoom,
}: {
  figure: VTBFigure;
  framed?: boolean;
  captionAs?: "h3" | "h4";
  className?: string;
  onZoom?: (image: LightboxImage) => void;
}) {
  const img = (
    <img
      src={figure.src}
      alt={figure.alt}
      className={`block h-auto w-full border border-vtb-linesoft ${
        framed ? "bg-white p-[18px]" : ""
      }`}
    />
  );
  return (
    <div
      className={`grid grid-cols-1 items-start gap-5 ${
        figure.wide ? "" : "min-[900px]:grid-cols-[minmax(0,1fr)_300px] min-[900px]:gap-11"
      } ${className}`}
    >
      {figure.svg ? (
        <div className="relative w-full border border-vtb-linesoft bg-white">
          <SvgFigure key={figure.src} src={figure.src} alt={figure.alt} size={figure.svg} wide={figure.wide} className="svgfig" />
          {onZoom && (
            <button
              type="button"
              onClick={() => onZoom({ src: figure.src, alt: figure.alt, svg: figure.svg })}
              aria-label={`Enlarge: ${figure.alt}`}
              className="vfig-expand"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M8.5 1.5h4v4M12.5 1.5l-4.2 4.2M5.5 12.5h-4v-4M1.5 12.5l4.2-4.2" />
              </svg>
            </button>
          )}
        </div>
      ) : onZoom ? (
        <button
          type="button"
          onClick={() => onZoom({ src: figure.src, alt: figure.alt })}
          aria-label={`Enlarge: ${figure.alt}`}
          className="block w-full cursor-zoom-in"
        >
          {img}
        </button>
      ) : (
        img
      )}
      <div className={`flex flex-col gap-[11px] ${figure.wide ? "max-w-[640px]" : ""}`}>
        <span className="font-display font-vtbmono text-[0.68rem] tracking-[0.12em] text-vtb-mute uppercase">
          {figure.label}
        </span>
        <Caption
          className={`font-display m-0 font-semibold ${
            Caption === "h4"
              ? "text-[1.05rem] tracking-[-0.005em]"
              : "text-[1.2rem] tracking-[-0.01em]"
          }`}
        >
          {figure.title}
        </Caption>
        {figure.caption && (
          <p className="text-[0.88rem] text-vtb-mute">{figure.caption}</p>
        )}
        {figure.notes && (
          <ul className="m-0 flex list-disc flex-col gap-1 pl-[18px] text-[0.82rem] text-vtb-mute">
            {figure.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
