'use client';

import { useEffect, useRef, useState } from "react";
import { GLASS_BG, FONT, filterOptions, toggleMultiValue, resolveTriggerBorder } from "./select.service";
import { ChevronIcon, XIcon, AlertIcon } from "./components/select.icons";
import { OptionList } from "./components/select.options";
import type { SelectProps } from "./select.interface";

export function Select({
  options = [],
  value,
  onChange,
  placeholder = "Select…",
  label,
  error,
  searchable = false,
  multi = false,
  disabled = false,
  style,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const isSelected = (v: string) =>
    multi ? Array.isArray(value) && value.includes(v) : value === v;

  const filtered = filterOptions(options, query, searchable);

  const pick = (v: string) => {
    if (multi) {
      const arr = Array.isArray(value) ? value : [];
      onChange(toggleMultiValue(arr, v));
    } else {
      onChange(v);
      setOpen(false);
      setQuery("");
    }
  };

  const removeChip = (e: React.MouseEvent, v: string) => {
    e.stopPropagation();
    onChange((Array.isArray(value) ? value : []).filter((x) => x !== v));
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (triggerRef.current?.contains(e.target as Node)) return;
      if (panelRef.current?.contains(e.target as Node)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); triggerRef.current?.focus(); }
      if (e.key === "ArrowDown") { e.preventDefault(); setHighlight((h) => Math.min(filtered.length - 1, h + 1)); }
      if (e.key === "ArrowUp")   { e.preventDefault(); setHighlight((h) => Math.max(0, h - 1)); }
      if (e.key === "Enter")     { e.preventDefault(); const opt = filtered[highlight]; if (opt) pick(opt.value); }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, filtered, highlight]);

  const borderColor = resolveTriggerBorder(error, open);

  const triggerContent = () => {
    if (multi) {
      const arr = Array.isArray(value) ? value : [];
      if (!arr.length) return <span style={{ color: "#64748b" }}>{placeholder}</span>;
      return (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4, flex: 1 }}>
          {arr.map((v) => {
            const opt = options.find((o) => o.value === v);
            return (
              <span key={v} style={{
                display: "inline-flex", alignItems: "center", gap: 4,
                background: "rgba(5,150,105,.1)", color: "#047857",
                fontSize: 12, padding: "2px 4px 2px 8px", borderRadius: 4,
                border: "1px solid rgba(5,150,105,.2)", height: 22,
              }}>
                {opt?.label ?? v}
                <span
                  role="button"
                  tabIndex={0}
                  onClick={(e) => removeChip(e, v)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ")
                      removeChip(e as unknown as React.MouseEvent, v);
                  }}
                  style={{ color: "#047857", cursor: "pointer", padding: 2, display: "inline-flex", borderRadius: 3 }}
                >
                  <XIcon size={11} />
                </span>
              </span>
            );
          })}
        </div>
      );
    }
    const opt = options.find((o) => o.value === value);
    return opt
      ? <span style={{ color: "#0f172a" }}>{opt.label}</span>
      : <span style={{ color: "#64748b" }}>{placeholder}</span>;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: FONT, position: "relative", ...style }}>
      {label && (
        <label style={{ fontSize: 13, fontWeight: 500, color: "#334155" }}>{label}</label>
      )}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => !disabled && setOpen((o) => !o)}
        disabled={disabled}
        style={{
          minHeight: 40, padding: "4px 12px",
          background: GLASS_BG, backdropFilter: "blur(8px)",
          border: `1px solid ${borderColor}`, borderRadius: 10,
          display: "flex", alignItems: "center", gap: 8, textAlign: "left",
          color: "#0f172a", fontFamily: FONT, fontSize: 14,
          cursor: disabled ? "not-allowed" : "pointer", outline: "none",
          boxShadow: open || error ? `0 0 0 3px ${error ? "rgba(248,113,113,.5)" : "rgba(16,185,129,.5)"}` : "none",
          transition: "border-color 180ms, box-shadow 180ms",
          width: "100%", boxSizing: "border-box",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>{triggerContent()}</div>
        <ChevronIcon open={open} />
      </button>

      {open && (
        <div ref={panelRef}>
          <OptionList
            options={filtered}
            highlight={highlight}
            query={query}
            searchable={searchable}
            isSelected={isSelected}
            onSearch={(q) => { setQuery(q); setHighlight(0); }}
            onHover={setHighlight}
            onPick={pick}
          />
        </div>
      )}

      {error && (
        <div style={{
          animation: "nx-fade-in 200ms ease-out", fontSize: 12, color: "#dc2626",
          display: "flex", alignItems: "center", gap: 4,
        }}>
          <AlertIcon size={12} /> {error}
        </div>
      )}
    </div>
  );
}

Select.displayName = "Select";
