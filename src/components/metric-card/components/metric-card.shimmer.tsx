'use client';

import { cn } from "@/lib/utils";

interface ShimmerBarProps {
  className: string;
}

export function ShimmerBar({ className }: ShimmerBarProps) {
  return (
    <div
      className={cn("animate-shimmer rounded bg-slate-200", className)}
      style={{
        backgroundImage:
          "linear-gradient(90deg, transparent 25%, rgba(255,255,255,0.6) 50%, transparent 75%)",
        backgroundSize: "200% 100%",
      }}
    />
  );
}
