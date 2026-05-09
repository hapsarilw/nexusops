'use client';

import { useState } from "react";
import { TOAST_VARIANTS, FONT } from "../toast.service";
import type { ToastItem as ToastItemType } from "../toast.interface";

const ARROW_RIGHT = ["M5 12h14", "M12 5l7 7-7 7"];
const X_ICON = ["M18 6L6 18", "M6 6l12 12"];

function Icon({ d, size = 16 }: { d: string | string[]; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
    </svg>
  );
}

interface ToastItemProps {
  item: ToastItemType;
  onDismiss: (id: number) => void;
}

export function ToastItem({ item, onDismiss }: ToastItemProps) {
  const v = TOAST_VARIANTS[item.variant];
  const [leaving, setLeaving] = useState(false);

  const dismiss = () => {
    setLeaving(true);
    setTimeout(() => onDismiss(item.id), 200);
  };

  return (
    <div style={{
      animation: leaving
        ? "nx-slide-right 200ms ease-in reverse"
        : "nx-slide-right 280ms cubic-bezier(.2,.7,.3,1)",
      background: "rgba(255,255,255,.92)", backdropFilter: "blur(16px)",
      border: `1px solid ${v.ring}`, borderRadius: 12,
      boxShadow: "0 12px 32px -8px rgba(0,0,0,.15), inset 0 1px 0 rgba(255,255,255,.9)",
      width: 360, padding: "12px 14px", position: "relative", overflow: "hidden",
      display: "flex", gap: 12, alignItems: "flex-start",
      fontFamily: FONT, color: "#1e293b",
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: 8, flexShrink: 0,
        background: v.ring, color: v.color,
        display: "inline-flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icon d={v.icon} size={16} />
      </div>
      <div style={{ flex: 1, minWidth: 0, paddingTop: 4 }}>
        <div style={{ fontSize: 13.5, fontWeight: 500, lineHeight: 1.4 }}>{item.message}</div>
        {item.action && (
          <button
            onClick={() => { item.action!.onClick(); dismiss(); }}
            style={{
              marginTop: 8, background: "transparent", border: "none", padding: 0,
              color: v.color, fontSize: 12.5, fontWeight: 600, cursor: "pointer",
              fontFamily: FONT, display: "inline-flex", alignItems: "center", gap: 4,
            }}
          >
            {item.action.label} <Icon d={ARROW_RIGHT} size={12} />
          </button>
        )}
      </div>
      <button
        onClick={dismiss}
        style={{
          background: "transparent", border: "none", cursor: "pointer",
          color: "#64748b", padding: 2, marginTop: 4, display: "inline-flex", borderRadius: 4,
        }}
      >
        <Icon d={X_ICON} size={14} />
      </button>
      {item.duration > 0 && (
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
          background: v.bar, transformOrigin: "left",
          animation: `nx-progress ${item.duration}ms linear forwards`,
        }} />
      )}
    </div>
  );
}
