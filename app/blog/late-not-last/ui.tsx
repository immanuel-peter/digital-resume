import type { ReactNode } from "react";

export const BLUE = "#2563eb";
export const ORANGE = "#c2410c";

export const pct = (x: number) => `${x.toFixed(1)}%`;

export function P({ children }: { children: ReactNode }) {
  return <p className="mb-5 text-[17.5px] leading-[1.65] text-[#2b2b29]">{children}</p>;
}

export function Cap({ children, className = "mt-2.5" }: { children: ReactNode; className?: string }) {
  return <div className={`text-[13.5px] leading-normal font-medium text-[#74746f] ${className}`}>{children}</div>;
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="mn-link text-[#141414]">
      {children}
    </a>
  );
}

const CELL = "border-b border-[#ececea] px-2.5 py-[9px]";

export function Table({ minWidth, head, children }: { minWidth: number; head: { label: string; width: string; right?: boolean }[]; children: ReactNode }) {
  return (
    <table className="w-full border-separate border-spacing-0 text-[14.5px]" style={{ minWidth }}>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h.label} scope="col" className={`${CELL} text-[13px] font-medium text-[#74746f] ${h.right ? "text-right" : "text-left"}`} style={{ width: h.width }}>
              {h.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="[&_tr:last-child>*]:border-b-0">{children}</tbody>
    </table>
  );
}

export function RowHead({ children }: { children: ReactNode }) {
  return (
    <th scope="row" className={`${CELL} text-left font-medium`}>
      {children}
    </th>
  );
}

export function Td({ children, right, className = "" }: { children: ReactNode; right?: boolean; className?: string }) {
  return <td className={`${CELL} ${right ? "text-right" : "text-left"} ${className}`}>{children}</td>;
}

type BarProps = { label: string; value: string; width: string; color: string; labelWidth: number; valueWidth: number; bold?: boolean };

export function Bar({ label, value, width, color, labelWidth, valueWidth, bold }: BarProps) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex-none text-[#74746f]" style={{ width: labelWidth }}>
        {label}
      </span>
      <div className="h-3 flex-1 bg-[#f1f1ef]">
        <div className="h-full" style={{ width, background: color }} />
      </div>
      <span className={`flex-none text-right tabular-nums ${bold ? "font-semibold" : ""}`} style={{ width: valueWidth }}>
        {value}
      </span>
    </div>
  );
}
