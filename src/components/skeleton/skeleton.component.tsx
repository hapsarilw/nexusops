import { cn } from "@/lib/utils";
import { SkeletonBase } from "./components/skeleton.base";
import type { SkeletonProps } from "./skeleton.interface";

export function Skeleton({
  variant = "rect",
  width,
  height,
  lines = 3,
  className,
}: SkeletonProps) {
  if (variant === "text") {
    if (lines === 1) {
      return (
        <SkeletonBase
          width={width ?? "100%"}
          height={height ?? 14}
          className={cn("rounded", className)}
        />
      );
    }

    return (
      <div className={cn("space-y-2", className)} aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => (
          <SkeletonBase
            key={i}
            height={14}
            className="rounded"
            width={i === lines - 1 ? "66%" : i % 2 === 0 ? "100%" : "88%"}
          />
        ))}
      </div>
    );
  }

  if (variant === "circle") {
    const sz = width ?? height ?? 40;
    return (
      <SkeletonBase
        width={sz}
        height={sz}
        className={cn("rounded-full", className)}
      />
    );
  }

  if (variant === "card") {
    return (
      <div
        className={cn(
          "rounded-card border border-slate-200 bg-white p-5",
          className,
        )}
        aria-hidden="true"
      >
        <div className="flex items-center gap-3">
          <SkeletonBase width={40} height={40} className="rounded-full" />
          <div className="flex-1 space-y-2">
            <SkeletonBase height={14} width="55%" className="rounded" />
            <SkeletonBase height={12} width="35%" className="rounded" />
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <SkeletonBase height={14} className="rounded" />
          <SkeletonBase height={14} width="88%" className="rounded" />
          <SkeletonBase height={14} width="66%" className="rounded" />
        </div>
        <div className="mt-4 flex gap-2">
          <SkeletonBase height={28} width={72} className="rounded-badge" />
          <SkeletonBase height={28} width={72} className="rounded-badge" />
        </div>
      </div>
    );
  }

  return (
    <SkeletonBase
      width={width ?? "100%"}
      height={height ?? 80}
      className={cn("rounded-md", className)}
    />
  );
}

Skeleton.displayName = "Skeleton";
