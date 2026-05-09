// ── Option types ──────────────────────────────────────────────────────────────

export type StatusState =
  | "fresh"
  | "stale"
  | "fetching"
  | "inactive"
  | "error"
  | "connected"
  | "reconnecting"
  | "disconnected";

// ── Component props ───────────────────────────────────────────────────────────

export interface StatusIndicatorProps {
  state: StatusState;
  label?: string;
  showLabel?: boolean;
  size?: "sm" | "md";
}

// ── Service types ─────────────────────────────────────────────────────────────

export interface DotConfig {
  color: string;
  ping: boolean;
  pulse: boolean;
  label: string;
}
