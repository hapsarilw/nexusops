import type { CSSProperties, ReactNode } from "react";

// ── Component props ───────────────────────────────────────────────────────────

export interface InputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  style?: CSSProperties;
}

// ── Service types ─────────────────────────────────────────────────────────────

export interface InputBorderState {
  borderColor: string;
  ringColor: string;
}
