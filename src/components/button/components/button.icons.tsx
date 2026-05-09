'use client';

import type { CSSProperties } from "react";

export const LOADER_PATH = "M21 12a9 9 0 1 1-6.219-8.56";

interface IconProps {
  d: string | string[];
  size?: number;
  strokeWidth?: number;
  style?: CSSProperties;
}

export function Icon({ d, size = 16, strokeWidth = 2, style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      {Array.isArray(d)
        ? d.map((p, i) => <path key={i} d={p} />)
        : <path d={d} />}
    </svg>
  );
}
