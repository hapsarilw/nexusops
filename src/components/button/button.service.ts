import type { ButtonVariant, ButtonSize, ButtonVariantConfig, ButtonSizeConfig } from "./button.interface";

export const BUTTON_VARIANTS: Record<ButtonVariant, ButtonVariantConfig> = {
  primary: {
    bg: "#047857", bgHover: "#059669", color: "#fff", border: "transparent",
    shadow: "0 4px 14px -2px rgba(16,185,129,.35), inset 0 1px 0 rgba(255,255,255,.15)",
  },
  secondary: {
    bg: "#e2e8f0", bgHover: "#94a3b8", color: "#0f172a", border: "rgba(255,255,255,.06)",
    shadow: "inset 0 1px 0 rgba(255,255,255,.06)",
  },
  ghost: {
    bg: "transparent", bgHover: "rgba(0,0,0,.06)", color: "#1e293b", border: "transparent",
    shadow: "none",
  },
  danger: {
    bg: "#dc2626", bgHover: "#ef4444", color: "#fff", border: "transparent",
    shadow: "0 4px 14px -2px rgba(239,68,68,.4), inset 0 1px 0 rgba(255,255,255,.15)",
  },
};

export const BUTTON_SIZES: Record<ButtonSize, ButtonSizeConfig> = {
  sm: { h: 32, px: 12, fs: 13, gap: 6,  iconSize: 14, radius: 8  },
  md: { h: 40, px: 16, fs: 14, gap: 8,  iconSize: 16, radius: 10 },
  lg: { h: 48, px: 20, fs: 15, gap: 10, iconSize: 18, radius: 12 },
};

export const FONT = '"Inter Tight", -apple-system, system-ui, sans-serif';
export const MONO = '"JetBrains Mono", ui-monospace, monospace';
