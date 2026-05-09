'use client';

import { forwardRef, useState } from "react";
import { BUTTON_VARIANTS, BUTTON_SIZES, FONT } from "./button.service";
import { Icon, LOADER_PATH } from "./components/button.icons";
import type { ButtonProps } from "./button.interface";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled = false,
      children,
      onClick,
      style,
    },
    ref,
  ) {
    const v = BUTTON_VARIANTS[variant];
    const s = BUTTON_SIZES[size];
    const [hover, setHover] = useState(false);
    const [active, setActive] = useState(false);
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        onClick={onClick}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => { setHover(false); setActive(false); }}
        onMouseDown={() => setActive(true)}
        onMouseUp={() => setActive(false)}
        style={{
          height: s.h,
          padding: `0 ${s.px}px`,
          fontSize: s.fs,
          fontWeight: 500,
          fontFamily: FONT,
          letterSpacing: "-0.005em",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: s.gap,
          background: hover && !isDisabled ? v.bgHover : v.bg,
          color: v.color,
          border: `1px solid ${v.border}`,
          borderRadius: s.radius,
          cursor: isDisabled ? "not-allowed" : "pointer",
          opacity: isDisabled ? 0.55 : 1,
          boxShadow: v.shadow,
          transition: "background-color 200ms ease, transform 120ms ease",
          transform: active && !isDisabled ? "scale(0.98)" : "scale(1)",
          whiteSpace: "nowrap",
          userSelect: "none",
          ...style,
        }}
      >
        {isLoading ? (
          <Icon
            d={LOADER_PATH}
            size={s.iconSize}
            style={{ animation: "nx-spin 1s linear infinite" }}
          />
        ) : leftIcon ? (
          <span style={{ display: "inline-flex" }}>{leftIcon}</span>
        ) : null}
        {children}
        {!isLoading && rightIcon ? (
          <span style={{ display: "inline-flex" }}>{rightIcon}</span>
        ) : null}
      </button>
    );
  },
);

Button.displayName = "Button";
