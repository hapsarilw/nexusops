'use client';

import type { SelectOption } from "../select.interface";
import { FONT } from "../select.service";
import { SearchIcon, CheckIcon } from "./select.icons";

interface OptionListProps {
  options: SelectOption[];
  highlight: number;
  query: string;
  searchable: boolean;
  isSelected: (v: string) => boolean;
  onSearch: (q: string) => void;
  onHover: (i: number) => void;
  onPick: (v: string) => void;
}

export function OptionList({
  options, highlight, query, searchable,
  isSelected, onSearch, onHover, onPick,
}: OptionListProps) {
  return (
    <div style={{
      position: "absolute", top: "100%", left: 0, right: 0, marginTop: 6, zIndex: 50,
      background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: 10,
      boxShadow: "0 20px 40px -12px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.04)",
      animation: "nx-scale-in 140ms ease-out", transformOrigin: "top center", overflow: "hidden",
    }}>
      {searchable && (
        <div style={{ padding: 8, borderBottom: "1px solid #e2e8f0", position: "relative" }}>
          <SearchIcon />
          <input
            autoFocus
            value={query}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search…"
            style={{
              width: "100%", height: 32, padding: "0 10px 0 32px",
              background: "#e2e8f0", border: "1px solid #e2e8f0", borderRadius: 6,
              color: "#0f172a", fontSize: 13, fontFamily: FONT,
              outline: "none", boxSizing: "border-box",
            }}
          />
        </div>
      )}
      <div style={{ maxHeight: 240, overflowY: "auto", padding: 4 }}>
        {options.length === 0 ? (
          <div style={{ padding: 12, fontSize: 13, color: "#64748b", textAlign: "center" }}>
            No results
          </div>
        ) : (
          options.map((opt, i) => {
            const sel = isSelected(opt.value);
            const hl = i === highlight;
            return (
              <button
                key={opt.value}
                type="button"
                onMouseEnter={() => onHover(i)}
                onClick={() => onPick(opt.value)}
                style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 8,
                  padding: "8px 10px", background: hl ? "#e2e8f0" : "transparent",
                  border: "none", borderRadius: 6, cursor: "pointer",
                  color: "#0f172a", fontSize: 13, fontFamily: FONT,
                  textAlign: "left", transition: "background 100ms",
                }}
              >
                <span style={{ flex: 1 }}>{opt.label}</span>
                {sel && <CheckIcon />}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
