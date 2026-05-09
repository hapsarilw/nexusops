import { formatCurrency, formatNumber } from "@/lib/utils";
import type { MetricCardProps, TrendInfo } from "./metric-card.interface";

export function formatValue(v: number, format: MetricCardProps["format"]): string {
  switch (format) {
    case "number":
      return formatNumber(Math.round(v));
    case "hours":
      return `${v.toFixed(1)}h`;
    case "percent":
      return `${v.toFixed(1)}%`;
    case "currency":
      return formatCurrency(v);
  }
}

export function computeTrend(
  value: number,
  previousValue: number,
  format: MetricCardProps["format"],
): TrendInfo {
  const delta = value - previousValue;
  const changePct =
    previousValue !== 0 ? (delta / Math.abs(previousValue)) * 100 : 0;
  const isFlat = Math.abs(changePct) < 0.05;
  const isUp = delta > 0;
  // hours: lower is better; everything else: higher is better
  const isGood = isFlat ? true : format === "hours" ? !isUp : isUp;
  const trendColor = isFlat
    ? "text-slate-500"
    : isGood
      ? "text-emerald-400"
      : "text-red-400";
  const sparkColor = isFlat ? "#64748b" : isGood ? "#10b981" : "#f87171";

  return { delta, changePct, isFlat, isUp, isGood, trendColor, sparkColor };
}
