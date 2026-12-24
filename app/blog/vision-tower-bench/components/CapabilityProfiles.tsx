"use client";

import { useState } from "react";
import {
  VTB_ROW_BADGES,
  VTB_STANDALONE_ENCODERS,
  type VTBCapability,
  type VTBTableBadge,
  type VTBTableRow,
  type VTBVersion,
} from "../versions";

const BADGES: Record<VTBTableBadge, { label: string; className: string }> = {
  new: { label: "New", className: "bg-vtb-poswash text-vtb-pos" },
  updated: { label: "Updated", className: "bg-vtb-updwash text-vtb-upd" },
};

// In the same order as VTBTableRow.cells.
const CAPABILITIES: { id: VTBCapability; name: string; unit: string; question: string; lowerIsBetter?: boolean }[] = [
  { id: "few", name: "Few-label", unit: "1% top-1 ↑", question: "Can a probe identify the object with almost no labels?" },
  { id: "full", name: "Full-label", unit: "100% top-1 ↑", question: "Can a probe identify the object with plenty of labels?" },
  { id: "depth", name: "Depth", unit: "d1 ↑", question: "Can it recover depth from a single image?" },
  { id: "normals", name: "Normals", unit: "deg ↓", question: "Can it recover surface orientation from a single image?", lowerIsBetter: true },
  { id: "view", name: "Cross-view", unit: "NAVI@2cm ↑", question: "Can it match points across views?" },
  { id: "occlusion", name: "Occlusion", unit: "50% kept ↑", question: "How much recognition survives when half the image is hidden?" },
];

const COLLAPSED_COUNT = 12;

function rankTowers(rows: VTBTableRow[], column: number) {
  const direction = CAPABILITIES[column].lowerIsBetter ? 1 : -1;
  const sorted = rows
    .map((row) => ({ tower: row.tower, label: row.cells[column], score: parseFloat(row.cells[column]) }))
    .filter((entry) => !Number.isNaN(entry.score))
    .sort((a, b) => direction * (a.score - b.score));
  return sorted.map((entry) => ({ ...entry, rank: 1 + sorted.findIndex((other) => other.score === entry.score) }));
}

export default function CapabilityProfiles({ version }: { version: VTBVersion }) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const rankings = CAPABILITIES.map((_, column) => rankTowers(version.rows, column));
  const capability = CAPABILITIES[active];
  const ranking = rankings[active];
  const longest = Math.max(...ranking.map((entry) => entry.score));
  const badges = VTB_ROW_BADGES[version.id];

  return (
    <>
      <h2
        id="table"
        className="m-0 mb-6 scroll-mt-6 text-[1.85rem] font-semibold tracking-[-0.015em]"
      >
        {version.tableHeading}
      </h2>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] border-b border-vtb-ink">
        {CAPABILITIES.map((c, i) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={`font-display flex cursor-pointer flex-col gap-[3px] px-3.5 pt-[13px] pb-3 text-left hover:bg-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-vtb-clay ${
              i === active ? "bg-white shadow-[inset_0_3px_0_var(--color-vtb-clay)]" : ""
            }`}
          >
            <span className="text-[16px] leading-[1.3] font-semibold">{c.name}</span>
            <span className="text-[12.5px] leading-[1.4] font-medium text-vtb-mute">
              {rankings[i].filter((entry) => entry.rank === 1).map((entry) => entry.tower).join(", ")}
            </span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-3 pt-5 pb-3.5">
        <p className="text-vtb-body">
          {capability.question}{" "}
          <span className="font-vtbmono text-[13px] whitespace-nowrap text-vtb-mute">{capability.unit}</span>
        </p>
        <div className="font-display flex flex-wrap gap-x-[18px] text-[13px] font-medium text-vtb-body">
          <span className="inline-flex items-center gap-[7px]">
            <span aria-hidden="true" className="size-3 rounded-[2px] bg-vtb-ink" />
            Standalone encoder
          </span>
          <span className="inline-flex items-center gap-[7px]">
            <span aria-hidden="true" className="size-3 rounded-[2px] bg-vtb-claybar" />
            Taken from a VLM
          </span>
        </div>
      </div>

      <ol>
        {ranking.slice(0, expanded ? undefined : COLLAPSED_COUNT).map(({ tower, label, score, rank }) => {
          const badge = badges?.[tower];
          return (
            <li
              key={tower}
              className="grid min-h-[34px] grid-cols-[24px_minmax(0,1fr)] items-center gap-x-3 py-[7px] hover:bg-vtb-unres sm:grid-cols-[28px_232px_minmax(0,1fr)] sm:py-0"
            >
              <span className="font-vtbmono text-right text-[13px] text-vtb-mute">{rank}</span>
              <span className="font-display flex items-center gap-2 text-[15px] leading-[1.3] font-semibold">
                {tower}
                {badge && (
                  <span className={`rounded-full px-[7px] py-0.5 text-[11px] font-bold ${BADGES[badge].className}`}>
                    {BADGES[badge].label}
                  </span>
                )}
              </span>
              <span className="col-start-2 flex min-w-0 items-center gap-[9px] pr-14 sm:col-start-3">
                <span
                  aria-hidden="true"
                  className={`h-4 flex-none rounded-r ${VTB_STANDALONE_ENCODERS.has(tower) ? "bg-vtb-ink" : "bg-vtb-claybar"}`}
                  style={{ width: `${(100 * score) / longest}%` }}
                />
                <span className={`font-vtbmono text-[14px] tabular-nums ${rank === 1 ? "font-medium" : ""}`}>{label}</span>
              </span>
            </li>
          );
        })}
      </ol>

      {ranking.length > COLLAPSED_COUNT && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="font-display mt-[18px] min-h-11 cursor-pointer rounded-full border border-vtb-line bg-white px-5 text-[14px] font-semibold hover:border-vtb-clay focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vtb-clay"
        >
          {expanded ? `Show the top ${COLLAPSED_COUNT}` : `Show all ${ranking.length}`}
        </button>
      )}

      <ul className="mt-6 mb-24 flex list-disc flex-col gap-1.5 border-t border-vtb-linesoft pt-4 pl-[18px] text-[0.88rem] text-vtb-mute">
        {version.tableFootnote
          .filter((note) => !note.on || note.on.includes(capability.id))
          .map((note) => (
            <li key={note.text}>{note.text}</li>
          ))}
      </ul>
    </>
  );
}
