'use client';

import type { CSSProperties } from "react";

const PATHS = {
  chevronDown: "M6 9l6 6 6-6",
  check: "M20 6L9 17l-5-5",
  x: ["M18 6L6 18", "M6 6l12 12"] as string[],
  search: ["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", "M21 21l-4.35-4.35"] as string[],
  alert: [
    "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z",
    "M12 9v4",
    "M12 17h.01",
  ] as string[],
};

interface IconProps {
  d: string | string[];
  size?: number;
  style?: CSSProperties;
}

function Icon({ d, size = 16, style }: IconProps) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth={2}
      strokeLinecap="round" strokeLinejoin="round"
      style={style}
    >
      {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
    </svg>
  );
}

export function ChevronIcon({ open }: { open: boolean }) {
  return (
    <Icon
      d={PATHS.chevronDown}
      size={16}
      style={{ color: "#475569", transition: "transform 180ms", transform: open ? "rotate(180deg)" : "none" }}
    />
  );
}

export function CheckIcon() {
  return <Icon d={PATHS.check} size={14} style={{ color: "#10b981" }} />;
}

export function XIcon({ size = 11 }: { size?: number }) {
  return <Icon d={PATHS.x} size={size} />;
}

export function SearchIcon() {
  return (
    <Icon
      d={PATHS.search}
      size={14}
      style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#64748b" }}
    />
  );
}

export function AlertIcon({ size = 12 }: { size?: number }) {
  return <Icon d={PATHS.alert} size={size} />;
}
