import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

const SHIMMER_STYLE: CSSProperties = {
  backgroundImage:
    "linear-gradient(90deg, transparent 25%, rgba(255,255,255,0.6) 50%, transparent 75%)",
  backgroundSize: "200% 100%",
};

interface SkeletonBaseProps {
  width?: string | number;
  height?: string | number;
  className?: string;
}

export function SkeletonBase({ width, height, className }: SkeletonBaseProps) {
  const style: CSSProperties = {
    ...SHIMMER_STYLE,
    width:
      width != null
        ? typeof width === "number"
          ? `${width}px`
          : width
        : undefined,
    height:
      height != null
        ? typeof height === "number"
          ? `${height}px`
          : height
        : undefined,
  };

  return (
    <div
      className={cn("animate-shimmer bg-slate-200", className)}
      style={style}
      aria-hidden="true"
    />
  );
}
