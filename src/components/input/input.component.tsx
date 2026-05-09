'use client';

import { forwardRef, useId, useState } from "react";
import { GLASS_BG, FONT, resolveInputBorder } from "./input.service";
import { AlertIcon } from "./components/input.icons";
import type { InputProps } from "./input.interface";

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input(
    { label, error, helperText, leftIcon, type = "text", placeholder, value, onChange, disabled, style },
    ref,
  ) {
    const [focus, setFocus] = useState(false);
    const uid = useId();
    const id = `nx-input-${uid.replace(/:/g, "")}`;
    const { borderColor, ringColor } = resolveInputBorder(error, focus);

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: FONT, ...style }}>
        {label && (
          <label
            htmlFor={id}
            style={{ fontSize: 13, fontWeight: 500, color: "#334155", letterSpacing: "-0.005em" }}
          >
            {label}
          </label>
        )}
        <div style={{ position: "relative" }}>
          {leftIcon && (
            <span style={{
              position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)",
              color: focus ? "#10b981" : "#475569",
              transition: "color 200ms", pointerEvents: "none", display: "inline-flex",
            }}>
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={id}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            disabled={disabled}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            style={{
              width: "100%", height: 40,
              padding: leftIcon ? "0 14px 0 38px" : "0 14px",
              background: GLASS_BG, backdropFilter: "blur(8px)",
              border: `1px solid ${borderColor}`, borderRadius: 10,
              color: "#0f172a", fontSize: 14, fontFamily: FONT,
              outline: "none", transition: "border-color 180ms, box-shadow 180ms",
              boxShadow: focus || error ? `0 0 0 3px ${ringColor}` : "none",
              opacity: disabled ? 0.5 : 1,
              cursor: disabled ? "not-allowed" : "text",
              boxSizing: "border-box",
            }}
          />
        </div>
        {error ? (
          <div style={{
            animation: "nx-fade-in 200ms ease-out", fontSize: 12, color: "#dc2626",
            display: "flex", alignItems: "center", gap: 4,
          }}>
            <AlertIcon size={12} /> {error}
          </div>
        ) : helperText ? (
          <div style={{ fontSize: 12, color: "#64748b" }}>{helperText}</div>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
