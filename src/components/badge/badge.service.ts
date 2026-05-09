import type { BadgeVariant, BadgeSize, BadgeVariantConfig, BadgeSizeConfig } from "./badge.interface";

export const BADGE_VARIANTS: Record<BadgeVariant, BadgeVariantConfig> = {
  success: { fg: "#10b981", dot: "#059669", bg: "rgba(16,185,129,.15)"  },
  warning: { fg: "#d97706", dot: "#f59e0b", bg: "rgba(245,158,11,.15)"  },
  danger:  { fg: "#dc2626", dot: "#ef4444", bg: "rgba(239,68,68,.15)"   },
  info:    { fg: "#06b6d4", dot: "#0891b2", bg: "rgba(6,182,212,.15)"   },
  neutral: { fg: "#475569", dot: "#64748b", bg: "rgba(148,163,184,.15)" },
};

export const BADGE_SIZES: Record<BadgeSize, BadgeSizeConfig> = {
  sm: { fs: 11, h: 20, px: 8,  dot: 5, gap: 5, radius: 5 },
  md: { fs: 12, h: 24, px: 10, dot: 6, gap: 6, radius: 6 },
};

export const FONT = '"Inter Tight", -apple-system, system-ui, sans-serif';
