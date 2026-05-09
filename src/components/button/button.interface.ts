import type { CSSProperties, ReactNode } from "react";

// ── Option types ──────────────────────────────────────────────────────────────

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

// ── Component props ───────────────────────────────────────────────────────────

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  disabled?: boolean;
  children?: ReactNode;
  onClick?: () => void;
  style?: CSSProperties;
}

// ── Service types ─────────────────────────────────────────────────────────────

export interface ButtonVariantConfig {
  bg: string;
  bgHover: string;
  color: string;
  border: string;
  shadow: string;
}

export interface ButtonSizeConfig {
  h: number;
  px: number;
  fs: number;
  gap: number;
  iconSize: number;
  radius: number;
}
