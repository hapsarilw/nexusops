// ── Component props ───────────────────────────────────────────────────────────

export interface SkeletonProps {
  variant?: "text" | "circle" | "rect" | "card";
  width?: string | number;
  height?: string | number;
  lines?: number;
  className?: string;
}
