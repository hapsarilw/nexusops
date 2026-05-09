import { BADGE_VARIANTS, BADGE_SIZES, FONT } from "./badge.service";
import type { BadgeProps } from "./badge.interface";

export function Badge({ variant = "neutral", size = "md", pulse = false, children, style }: BadgeProps) {
  const v = BADGE_VARIANTS[variant];
  const s = BADGE_SIZES[size];

  return (
    <span
      style={{
        display: "inline-flex", alignItems: "center", gap: s.gap,
        height: s.h, padding: `0 ${s.px}px`,
        fontSize: s.fs, fontWeight: 500, fontFamily: FONT,
        letterSpacing: "0.01em", color: v.fg, background: v.bg,
        border: `1px solid ${v.bg}`, borderRadius: s.radius,
        whiteSpace: "nowrap", ...style,
      }}
    >
      {pulse && (
        <span style={{ position: "relative", width: s.dot, height: s.dot }}>
          <span style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            background: v.dot, animation: "nx-pulse-dot 1.6s ease-in-out infinite",
          }} />
          <span style={{
            position: "absolute", inset: 0, borderRadius: "50%",
            background: v.dot, opacity: 0.4,
            animation: "nx-pulse-dot 1.6s ease-in-out infinite",
            transform: "scale(1.6)",
          }} />
        </span>
      )}
      {children}
    </span>
  );
}

Badge.displayName = "Badge";
