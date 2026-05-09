'use client';

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Card } from "../card";
import { Sparkline } from "./components/metric-card.sparkline";
import { ShimmerBar } from "./components/metric-card.shimmer";
import { formatValue, computeTrend } from "./metric-card.service";
import type { MetricCardProps } from "./metric-card.interface";

export function MetricCard({
  label,
  value,
  previousValue,
  format,
  sparklineData,
  isLoading = false,
}: MetricCardProps) {
  const [displayValue, setDisplayValue] = useState(previousValue);
  const rafRef = useRef<number>(0);
  const uid = useId();
  const gradientId = `spark-${uid.replace(/:/g, "")}`;

  useEffect(() => {
    const from = previousValue;
    const to = value;
    const DURATION = 600;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayValue(from + (to - from) * eased);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayValue(to);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value, previousValue]);

  const { isFlat, isUp, isGood, changePct, trendColor, sparkColor } =
    computeTrend(value, previousValue, format);

  if (isLoading) {
    return (
      <Card variant="glass" padding="md">
        <div className="space-y-3">
          <ShimmerBar className="h-3.5 w-24" />
          <ShimmerBar className="h-9 w-32" />
          <ShimmerBar className="h-8 w-full" />
        </div>
      </Card>
    );
  }

  return (
    <Card variant="glass" padding="md">
      <div className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
          {label}
        </p>

        <div className="flex items-end justify-between gap-2">
          <span className="font-mono text-3xl font-semibold tracking-tight text-slate-900">
            {formatValue(displayValue, format)}
          </span>

          {!isFlat && (
            <div
              className={cn(
                "mb-0.5 flex items-center gap-0.5 rounded-badge px-1.5 py-0.5 text-[11px] font-semibold",
                isGood
                  ? "bg-emerald-400/10 text-emerald-400"
                  : "bg-red-400/10 text-red-400",
              )}
            >
              <svg
                viewBox="0 0 10 10"
                className={cn("h-2.5 w-2.5", !isUp && "rotate-180")}
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M5 1L9 7H1L5 1Z" />
              </svg>
              {Math.abs(changePct).toFixed(1)}%
            </div>
          )}
        </div>

        <div className={cn("overflow-hidden rounded", trendColor)}>
          <Sparkline
            data={sparklineData}
            color={sparkColor}
            gradientId={gradientId}
          />
        </div>
      </div>
    </Card>
  );
}

MetricCard.displayName = "MetricCard";
