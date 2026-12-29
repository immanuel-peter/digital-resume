type ScrubberProps = {
  label: string;
  valueText: string;
  step: number;
  last: number;
  playing: boolean;
  onSeek: (step: number) => void;
  onToggle: () => void;
};

export default function Scrubber({ label, valueText, step, last, playing, onSeek, onToggle }: ScrubberProps) {
  return (
    <>
      <button type="button" onClick={onToggle} aria-label={playing ? "Pause" : "Play"} className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-[#f1f1ef] hover:bg-[#e8e8e5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]">
        <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
          <path d={playing ? "M3 2H6.5V14H3ZM9.5 2H13V14H9.5Z" : "M3 1.5L14 8L3 14.5Z"} />
        </svg>
      </button>
      <input type="range" min={0} max={last} value={step} onChange={(e) => onSeek(Number(e.target.value))} aria-label={label} aria-valuetext={valueText} className="-mx-2 h-11 w-[calc(100%+16px)] min-w-0 cursor-ew-resize accent-[#141414]" />
    </>
  );
}
