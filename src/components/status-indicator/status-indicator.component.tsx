import { cn } from "@/lib/utils";
import { STATE_CONFIG, DOT_SIZE, LABEL_SIZE } from "./status-indicator.service";
import type { StatusIndicatorProps } from "./status-indicator.interface";

export function StatusIndicator({
  state,
  label,
  showLabel = true,
  size = "md",
}: StatusIndicatorProps) {
  const cfg = STATE_CONFIG[state];
  const dotSz = DOT_SIZE[size];
  const labelText = label ?? cfg.label;

  return (
    <span className="inline-flex items-center gap-1.5">
      {cfg.ping ? (
        <span className={cn("relative flex shrink-0", dotSz)}>
          <span
            className={cn(
              "absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping",
              cfg.color,
            )}
          />
          <span
            className={cn("relative inline-flex rounded-full", dotSz, cfg.color)}
          />
        </span>
      ) : (
        <span
          className={cn(
            "inline-block shrink-0 rounded-full",
            dotSz,
            cfg.color,
            cfg.pulse && "animate-pulse",
          )}
        />
      )}

      {showLabel && (
        <span className={cn("font-medium text-slate-600", LABEL_SIZE[size])}>
          {labelText}
        </span>
      )}
    </span>
  );
}

StatusIndicator.displayName = "StatusIndicator";
