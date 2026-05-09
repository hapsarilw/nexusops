import type { CSSProperties, ReactNode } from "react";

// ── Option types ──────────────────────────────────────────────────────────────

export type BadgeVariant = "success" | "warning" | "danger" | "info" | "neutral";
export type BadgeSize = "sm" | "md";

// ── Component props ───────────────────────────────────────────────────────────

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  pulse?: boolean;
  children?: ReactNode;
  style?: CSSProperties;
}

// ── Service types ─────────────────────────────────────────────────────────────

export interface BadgeVariantConfig {
  fg: string;
  dot: string;
  bg: string;
}

export interface BadgeSizeConfig {
  fs: number;
  h: number;
  px: number;
  dot: number;
  gap: number;
  radius: number;
}
