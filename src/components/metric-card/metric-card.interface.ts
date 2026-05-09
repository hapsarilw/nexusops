// ── Component props ───────────────────────────────────────────────────────────

export interface MetricCardProps {
  label: string;
  value: number;
  previousValue: number;
  format: "number" | "hours" | "percent" | "currency";
  sparklineData: number[];
  isLoading?: boolean;
}

// ── Service types ─────────────────────────────────────────────────────────────

export interface TrendInfo {
  delta: number;
  changePct: number;
  isFlat: boolean;
  isUp: boolean;
  isGood: boolean;
  trendColor: string;
  sparkColor: string;
}
