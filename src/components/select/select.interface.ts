import type { CSSProperties } from "react";

// ── Option types ──────────────────────────────────────────────────────────────

export interface SelectOption {
  value: string;
  label: string;
}

// ── Component props ───────────────────────────────────────────────────────────

export interface SelectProps {
  options: SelectOption[];
  value: string | string[];
  onChange: (v: string | string[]) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  searchable?: boolean;
  multi?: boolean;
  disabled?: boolean;
  style?: CSSProperties;
}

// ── Service types ─────────────────────────────────────────────────────────────

export interface SelectState {
  open: boolean;
  query: string;
  highlight: number;
}
