import type { DotConfig, StatusIndicatorProps, StatusState } from "./status-indicator.interface";

export const STATE_CONFIG: Record<StatusState, DotConfig> = {
  fresh:        { color: "bg-emerald-500", ping: false, pulse: false, label: "Fresh" },
  connected:    { color: "bg-emerald-500", ping: false, pulse: false, label: "Connected" },
  stale:        { color: "bg-amber-400",   ping: false, pulse: false, label: "Stale" },
  fetching:     { color: "bg-cyan-400",    ping: true,  pulse: false, label: "Fetching" },
  reconnecting: { color: "bg-cyan-400",    ping: true,  pulse: false, label: "Reconnecting" },
  inactive:     { color: "bg-slate-500",   ping: false, pulse: false, label: "Inactive" },
  error:        { color: "bg-red-500",     ping: false, pulse: true,  label: "Error" },
  disconnected: { color: "bg-red-500",     ping: false, pulse: true,  label: "Disconnected" },
};

export const DOT_SIZE: Record<NonNullable<StatusIndicatorProps["size"]>, string> = {
  sm: "h-1.5 w-1.5",
  md: "h-2 w-2",
};

export const LABEL_SIZE: Record<NonNullable<StatusIndicatorProps["size"]>, string> = {
  sm: "text-[11px]",
  md: "text-xs",
};
