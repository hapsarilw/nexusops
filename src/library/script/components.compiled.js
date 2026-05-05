function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// NexusOps atomic UI components — React + inline styles
// (mocking Tailwind classes via inline styles since we're not running PostCSS)

const {
  useState,
  useRef,
  useEffect,
  forwardRef,
  useCallback
} = React;

// ─────────────────────────────────────────────────────────────
// Tokens
// ─────────────────────────────────────────────────────────────
const NX = {
  // Slate
  slate950: '#020617',
  slate900: '#0f172a',
  slate800: '#1e293b',
  slate700: '#334155',
  slate600: '#475569',
  slate500: '#64748b',
  slate400: '#94a3b8',
  slate300: '#cbd5e1',
  slate200: '#e2e8f0',
  slate100: '#f1f5f9',
  // Emerald
  emerald600: '#059669',
  emerald500: '#10b981',
  emerald400: '#34d399',
  emerald300: '#6ee7b7',
  // Cyan
  cyan500: '#06b6d4',
  cyan400: '#22d3ee',
  // Coral / red
  red500: '#ef4444',
  red400: '#f87171',
  // Amber
  amber500: '#f59e0b',
  amber400: '#fbbf24',
  // Glass
  glassBg: 'rgba(255,255,255,0.05)',
  glassBgHover: 'rgba(255,255,255,0.08)',
  glassBorder: 'rgba(255,255,255,0.1)',
  glassBorderHover: 'rgba(255,255,255,0.18)',
  // Font
  font: '"Inter Tight", "Inter", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  mono: '"JetBrains Mono", "SF Mono", ui-monospace, monospace'
};

// ─────────────────────────────────────────────────────────────
// Inline icons (replacement for lucide-react)
// ─────────────────────────────────────────────────────────────
const Icon = ({
  d,
  size = 16,
  strokeWidth = 2,
  style
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: strokeWidth,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  style: style
}, Array.isArray(d) ? d.map((p, i) => /*#__PURE__*/React.createElement("path", {
  key: i,
  d: p
})) : /*#__PURE__*/React.createElement("path", {
  d: d
}));
const ICONS = {
  loader: 'M21 12a9 9 0 1 1-6.219-8.56',
  check: 'M20 6L9 17l-5-5',
  x: ['M18 6L6 18', 'M6 6l12 12'],
  chevronDown: 'M6 9l6 6 6-6',
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'M21 21l-4.35-4.35'],
  mail: ['M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z', 'M22 6l-10 7L2 6'],
  alert: ['M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z', 'M12 9v4', 'M12 17h.01'],
  info: ['M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10z', 'M12 16v-4', 'M12 8h.01'],
  checkCircle: ['M22 11.08V12a10 10 0 1 1-5.93-9.14', 'M22 4L12 14.01l-3-3'],
  arrowRight: ['M5 12h14', 'M12 5l7 7-7 7'],
  trash: ['M3 6h18', 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6', 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'],
  plus: ['M12 5v14', 'M5 12h14'],
  download: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M7 10l5 5 5-5', 'M12 15V3'],
  user: ['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],
  lock: ['M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z', 'M7 11V7a5 5 0 0 1 10 0v4']
};

// ─────────────────────────────────────────────────────────────
// cn helper
// ─────────────────────────────────────────────────────────────
const cn = (...parts) => parts.filter(Boolean).join(' ');

// ─────────────────────────────────────────────────────────────
// Spin keyframes injection
// ─────────────────────────────────────────────────────────────
if (typeof document !== 'undefined' && !document.getElementById('nx-anim')) {
  const s = document.createElement('style');
  s.id = 'nx-anim';
  s.textContent = `
    @keyframes nx-spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }
    @keyframes nx-pulse-dot { 0%,100%{opacity:1} 50%{opacity:.4} }
    @keyframes nx-progress { from{transform:scaleX(1)} to{transform:scaleX(0)} }
    @keyframes nx-fade-in { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
    @keyframes nx-scale-in { from{opacity:0;transform:scale(.95)} to{opacity:1;transform:scale(1)} }
    @keyframes nx-slide-right { from{opacity:0;transform:translateX(120%)} to{opacity:1;transform:translateX(0)} }
    .nx-input::placeholder { color: ${NX.slate500}; }
    .nx-scroll::-webkit-scrollbar { width: 6px; }
    .nx-scroll::-webkit-scrollbar-track { background: transparent; }
    .nx-scroll::-webkit-scrollbar-thumb { background: ${NX.slate700}; border-radius: 3px; }
  `;
  document.head.appendChild(s);
}

// ─────────────────────────────────────────────────────────────
// Button
// ─────────────────────────────────────────────────────────────
const BTN_VARIANTS = {
  primary: {
    bg: NX.emerald600,
    bgHover: NX.emerald500,
    color: '#fff',
    border: 'transparent',
    shadow: '0 4px 14px -2px rgba(16,185,129,.35), inset 0 1px 0 rgba(255,255,255,.15)'
  },
  secondary: {
    bg: NX.slate700,
    bgHover: NX.slate600,
    color: NX.slate100,
    border: 'rgba(255,255,255,.06)',
    shadow: 'inset 0 1px 0 rgba(255,255,255,.06)'
  },
  ghost: {
    bg: 'transparent',
    bgHover: 'rgba(255,255,255,.06)',
    color: NX.slate200,
    border: 'transparent',
    shadow: 'none'
  },
  danger: {
    bg: '#dc2626',
    bgHover: NX.red500,
    color: '#fff',
    border: 'transparent',
    shadow: '0 4px 14px -2px rgba(239,68,68,.4), inset 0 1px 0 rgba(255,255,255,.15)'
  }
};
const BTN_SIZES = {
  sm: {
    h: 32,
    px: 12,
    fs: 13,
    gap: 6,
    iconSize: 14,
    radius: 8
  },
  md: {
    h: 40,
    px: 16,
    fs: 14,
    gap: 8,
    iconSize: 16,
    radius: 10
  },
  lg: {
    h: 48,
    px: 20,
    fs: 15,
    gap: 10,
    iconSize: 18,
    radius: 12
  }
};
const Button = forwardRef(({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled = false,
  children,
  onClick,
  style,
  ...rest
}, ref) => {
  const v = BTN_VARIANTS[variant];
  const s = BTN_SIZES[size];
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const isDisabled = disabled || isLoading;
  return /*#__PURE__*/React.createElement("button", _extends({
    ref: ref,
    disabled: isDisabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: {
      height: s.h,
      padding: `0 ${s.px}px`,
      fontSize: s.fs,
      fontWeight: 500,
      fontFamily: NX.font,
      letterSpacing: '-0.005em',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: s.gap,
      background: hover && !isDisabled ? v.bgHover : v.bg,
      color: v.color,
      border: `1px solid ${v.border}`,
      borderRadius: s.radius,
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      opacity: isDisabled ? 0.55 : 1,
      boxShadow: v.shadow,
      transition: 'background-color 200ms ease, transform 120ms ease, box-shadow 200ms ease',
      transform: active && !isDisabled ? 'scale(0.98)' : 'scale(1)',
      whiteSpace: 'nowrap',
      userSelect: 'none',
      ...style
    }
  }, rest), isLoading ? /*#__PURE__*/React.createElement(Icon, {
    d: ICONS.loader,
    size: s.iconSize,
    style: {
      animation: 'nx-spin 1s linear infinite'
    }
  }) : leftIcon ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex'
    }
  }, leftIcon) : null, children, !isLoading && rightIcon ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex'
    }
  }, rightIcon) : null);
});
Button.displayName = 'Button';

// ─────────────────────────────────────────────────────────────
// Input
// ─────────────────────────────────────────────────────────────
const Input = forwardRef(({
  label,
  error,
  helperText,
  leftIcon,
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled,
  style,
  ...rest
}, ref) => {
  const [focus, setFocus] = useState(false);
  const id = useRef(`nx-input-${Math.random().toString(36).slice(2, 8)}`).current;
  const ringColor = error ? 'rgba(248,113,113,.5)' : 'rgba(16,185,129,.5)';
  const borderColor = error ? 'rgba(248,113,113,.5)' : focus ? 'rgba(16,185,129,.5)' : NX.glassBorder;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: NX.font,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: id,
    style: {
      fontSize: 13,
      fontWeight: 500,
      color: NX.slate300,
      letterSpacing: '-0.005em'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, leftIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 12,
      top: '50%',
      transform: 'translateY(-50%)',
      color: focus ? NX.emerald400 : NX.slate400,
      transition: 'color 200ms',
      pointerEvents: 'none',
      display: 'inline-flex'
    }
  }, leftIcon), /*#__PURE__*/React.createElement("input", _extends({
    ref: ref,
    id: id,
    type: type,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    className: "nx-input",
    style: {
      width: '100%',
      height: 40,
      padding: leftIcon ? '0 14px 0 38px' : '0 14px',
      background: NX.glassBg,
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
      border: `1px solid ${borderColor}`,
      borderRadius: 10,
      color: NX.slate100,
      fontSize: 14,
      fontFamily: NX.font,
      outline: 'none',
      transition: 'border-color 180ms, box-shadow 180ms',
      boxShadow: focus || error ? `0 0 0 3px ${ringColor}` : 'none',
      opacity: disabled ? 0.5 : 1,
      cursor: disabled ? 'not-allowed' : 'text',
      boxSizing: 'border-box'
    }
  }, rest))), error ? /*#__PURE__*/React.createElement("div", {
    style: {
      animation: 'nx-fade-in 200ms ease-out',
      fontSize: 12,
      color: NX.red400,
      display: 'flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    d: ICONS.alert,
    size: 12
  }), " ", error) : helperText ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NX.slate500
    }
  }, helperText) : null);
});
Input.displayName = 'Input';

// ─────────────────────────────────────────────────────────────
// Badge
// ─────────────────────────────────────────────────────────────
const BADGE_VARIANTS = {
  success: {
    fg: NX.emerald400,
    dot: NX.emerald500,
    bg: 'rgba(16,185,129,.15)'
  },
  warning: {
    fg: NX.amber400,
    dot: NX.amber500,
    bg: 'rgba(245,158,11,.15)'
  },
  danger: {
    fg: NX.red400,
    dot: NX.red500,
    bg: 'rgba(239,68,68,.15)'
  },
  info: {
    fg: NX.cyan400,
    dot: NX.cyan500,
    bg: 'rgba(6,182,212,.15)'
  },
  neutral: {
    fg: NX.slate300,
    dot: NX.slate400,
    bg: 'rgba(148,163,184,.15)'
  }
};
const BADGE_SIZES = {
  sm: {
    fs: 11,
    h: 20,
    px: 8,
    dot: 5,
    gap: 5,
    radius: 5
  },
  md: {
    fs: 12,
    h: 24,
    px: 10,
    dot: 6,
    gap: 6,
    radius: 6
  }
};
const Badge = forwardRef(({
  variant = 'neutral',
  size = 'md',
  pulse = false,
  children,
  style,
  ...rest
}, ref) => {
  const v = BADGE_VARIANTS[variant];
  const s = BADGE_SIZES[size];
  return /*#__PURE__*/React.createElement("span", _extends({
    ref: ref,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: s.gap,
      height: s.h,
      padding: `0 ${s.px}px`,
      fontSize: s.fs,
      fontWeight: 500,
      fontFamily: NX.font,
      letterSpacing: '0.01em',
      color: v.fg,
      background: v.bg,
      border: `1px solid ${v.bg}`,
      borderRadius: s.radius,
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), pulse && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: s.dot,
      height: s.dot
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: '50%',
      background: v.dot,
      animation: 'nx-pulse-dot 1.6s ease-in-out infinite'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: '50%',
      background: v.dot,
      opacity: .4,
      animation: 'nx-pulse-dot 1.6s ease-in-out infinite',
      transform: 'scale(1.6)'
    }
  })), children);
});
Badge.displayName = 'Badge';

// ─────────────────────────────────────────────────────────────
// Select (custom dropdown — single + multi + searchable)
// ─────────────────────────────────────────────────────────────
const Select = forwardRef(({
  options = [],
  value,
  onChange,
  placeholder = 'Select…',
  label,
  error,
  searchable = false,
  multi = false,
  disabled = false,
  style
}, ref) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlight, setHighlight] = useState(0);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const isSelected = v => multi ? Array.isArray(value) && value.includes(v) : value === v;
  const filtered = searchable && query ? options.filter(o => o.label.toLowerCase().includes(query.toLowerCase())) : options;
  useEffect(() => {
    if (!open) return;
    const onDown = e => {
      if (triggerRef.current?.contains(e.target)) return;
      if (panelRef.current?.contains(e.target)) return;
      setOpen(false);
    };
    const onKey = e => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlight(h => Math.min(filtered.length - 1, h + 1));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlight(h => Math.max(0, h - 1));
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const opt = filtered[highlight];
        if (opt) pick(opt.value);
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, filtered, highlight]);
  const pick = v => {
    if (multi) {
      const arr = Array.isArray(value) ? value : [];
      onChange?.(arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]);
    } else {
      onChange?.(v);
      setOpen(false);
      setQuery('');
    }
  };
  const removeChip = (e, v) => {
    e.stopPropagation();
    onChange?.((Array.isArray(value) ? value : []).filter(x => x !== v));
  };
  const triggerLabel = () => {
    if (multi) {
      const arr = Array.isArray(value) ? value : [];
      if (!arr.length) return /*#__PURE__*/React.createElement("span", {
        style: {
          color: NX.slate500
        }
      }, placeholder);
      return /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          flexWrap: 'wrap',
          gap: 4,
          flex: 1
        }
      }, arr.map(v => {
        const opt = options.find(o => o.value === v);
        return /*#__PURE__*/React.createElement("span", {
          key: v,
          style: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            background: 'rgba(16,185,129,.18)',
            color: NX.emerald300,
            fontSize: 12,
            padding: '2px 4px 2px 8px',
            borderRadius: 4,
            border: '1px solid rgba(16,185,129,.25)',
            height: 22
          }
        }, opt?.label ?? v, /*#__PURE__*/React.createElement("button", {
          onClick: e => removeChip(e, v),
          style: {
            background: 'transparent',
            border: 'none',
            color: NX.emerald300,
            cursor: 'pointer',
            padding: 2,
            display: 'inline-flex',
            borderRadius: 3
          }
        }, /*#__PURE__*/React.createElement(Icon, {
          d: ICONS.x,
          size: 11
        })));
      }));
    }
    const opt = options.find(o => o.value === value);
    return opt ? /*#__PURE__*/React.createElement("span", {
      style: {
        color: NX.slate100
      }
    }, opt.label) : /*#__PURE__*/React.createElement("span", {
      style: {
        color: NX.slate500
      }
    }, placeholder);
  };
  const borderColor = error ? 'rgba(248,113,113,.5)' : open ? 'rgba(16,185,129,.5)' : NX.glassBorder;
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: NX.font,
      position: 'relative',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      fontSize: 13,
      fontWeight: 500,
      color: NX.slate300
    }
  }, label), /*#__PURE__*/React.createElement("button", {
    ref: triggerRef,
    type: "button",
    onClick: () => !disabled && setOpen(o => !o),
    disabled: disabled,
    style: {
      minHeight: 40,
      padding: '4px 12px',
      background: NX.glassBg,
      backdropFilter: 'blur(8px)',
      border: `1px solid ${borderColor}`,
      borderRadius: 10,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      textAlign: 'left',
      color: NX.slate100,
      fontFamily: NX.font,
      fontSize: 14,
      cursor: disabled ? 'not-allowed' : 'pointer',
      outline: 'none',
      boxShadow: open || error ? `0 0 0 3px ${error ? 'rgba(248,113,113,.5)' : 'rgba(16,185,129,.5)'}` : 'none',
      transition: 'border-color 180ms, box-shadow 180ms',
      width: '100%',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, triggerLabel()), /*#__PURE__*/React.createElement(Icon, {
    d: ICONS.chevronDown,
    size: 16,
    style: {
      color: NX.slate400,
      transition: 'transform 180ms',
      transform: open ? 'rotate(180deg)' : 'none'
    }
  })), open && /*#__PURE__*/React.createElement("div", {
    ref: panelRef,
    style: {
      position: 'absolute',
      top: '100%',
      left: 0,
      right: 0,
      marginTop: 6,
      zIndex: 50,
      background: NX.slate900,
      border: `1px solid ${NX.slate700}`,
      borderRadius: 10,
      boxShadow: '0 20px 40px -12px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.04)',
      animation: 'nx-scale-in 140ms ease-out',
      transformOrigin: 'top center',
      overflow: 'hidden'
    }
  }, searchable && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 8,
      borderBottom: `1px solid ${NX.slate800}`,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    d: ICONS.search,
    size: 14,
    style: {
      position: 'absolute',
      left: 18,
      top: '50%',
      transform: 'translateY(-50%)',
      color: NX.slate500
    }
  }), /*#__PURE__*/React.createElement("input", {
    autoFocus: true,
    value: query,
    onChange: e => {
      setQuery(e.target.value);
      setHighlight(0);
    },
    placeholder: "Search\u2026",
    className: "nx-input",
    style: {
      width: '100%',
      height: 32,
      padding: '0 10px 0 32px',
      background: NX.slate800,
      border: `1px solid ${NX.slate700}`,
      borderRadius: 6,
      color: NX.slate100,
      fontSize: 13,
      fontFamily: NX.font,
      outline: 'none',
      boxSizing: 'border-box'
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "nx-scroll",
    style: {
      maxHeight: 240,
      overflowY: 'auto',
      padding: 4
    }
  }, filtered.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 12px',
      fontSize: 13,
      color: NX.slate500,
      textAlign: 'center'
    }
  }, "No results") : filtered.map((opt, i) => {
    const sel = isSelected(opt.value);
    const hl = i === highlight;
    return /*#__PURE__*/React.createElement("button", {
      key: opt.value,
      type: "button",
      onMouseEnter: () => setHighlight(i),
      onClick: () => pick(opt.value),
      style: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 10px',
        background: hl ? NX.slate800 : 'transparent',
        border: 'none',
        borderRadius: 6,
        cursor: 'pointer',
        color: NX.slate100,
        fontSize: 13,
        fontFamily: NX.font,
        textAlign: 'left',
        transition: 'background 100ms'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1
      }
    }, opt.label), sel && /*#__PURE__*/React.createElement(Icon, {
      d: ICONS.check,
      size: 14,
      style: {
        color: NX.emerald400
      }
    }));
  }))), error && /*#__PURE__*/React.createElement("div", {
    style: {
      animation: 'nx-fade-in 200ms ease-out',
      fontSize: 12,
      color: NX.red400,
      display: 'flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    d: ICONS.alert,
    size: 12
  }), " ", error));
});
Select.displayName = 'Select';

// ─────────────────────────────────────────────────────────────
// Toast system
// ─────────────────────────────────────────────────────────────
const TOAST_VARIANTS = {
  success: {
    icon: ICONS.checkCircle,
    color: NX.emerald400,
    bar: NX.emerald500,
    ring: 'rgba(16,185,129,.2)'
  },
  error: {
    icon: ICONS.alert,
    color: NX.red400,
    bar: NX.red500,
    ring: 'rgba(239,68,68,.2)'
  },
  warning: {
    icon: ICONS.alert,
    color: NX.amber400,
    bar: NX.amber500,
    ring: 'rgba(245,158,11,.2)'
  },
  info: {
    icon: ICONS.info,
    color: NX.cyan400,
    bar: NX.cyan500,
    ring: 'rgba(6,182,212,.2)'
  }
};

// Singleton store (zustand-flavored)
const toastStore = (() => {
  let toasts = [];
  const listeners = new Set();
  let idc = 0;
  const emit = () => listeners.forEach(l => l(toasts));
  return {
    subscribe(fn) {
      listeners.add(fn);
      fn(toasts);
      return () => listeners.delete(fn);
    },
    addToast(t) {
      const id = ++idc;
      const toast = {
        id,
        duration: 4500,
        ...t
      };
      toasts = [...toasts, toast].slice(-5);
      emit();
      if (toast.duration > 0) {
        setTimeout(() => this.removeToast(id), toast.duration);
      }
      return id;
    },
    removeToast(id) {
      toasts = toasts.filter(t => t.id !== id);
      emit();
    },
    clearAll() {
      toasts = [];
      emit();
    }
  };
})();
const toast = {
  success: (msg, opts = {}) => toastStore.addToast({
    variant: 'success',
    message: msg,
    ...opts
  }),
  error: (msg, opts = {}) => toastStore.addToast({
    variant: 'error',
    message: msg,
    ...opts
  }),
  warning: (msg, opts = {}) => toastStore.addToast({
    variant: 'warning',
    message: msg,
    ...opts
  }),
  info: (msg, opts = {}) => toastStore.addToast({
    variant: 'info',
    message: msg,
    ...opts
  })
};
function Toast({
  toast: t,
  onDismiss
}) {
  const v = TOAST_VARIANTS[t.variant];
  const [leaving, setLeaving] = useState(false);
  const dismiss = () => {
    setLeaving(true);
    setTimeout(() => onDismiss(t.id), 200);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      animation: leaving ? 'nx-slide-right 200ms ease-in reverse' : 'nx-slide-right 280ms cubic-bezier(.2,.7,.3,1)',
      background: 'rgba(15,23,42,.85)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      border: `1px solid ${v.ring}`,
      borderRadius: 12,
      boxShadow: `0 12px 32px -8px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.04), inset 0 1px 0 rgba(255,255,255,.06)`,
      width: 360,
      padding: '12px 14px',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      fontFamily: NX.font,
      color: NX.slate100
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      borderRadius: 8,
      flexShrink: 0,
      background: v.ring,
      color: v.color,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    d: v.icon,
    size: 16
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      paddingTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 500,
      lineHeight: 1.4,
      color: NX.slate100
    }
  }, t.message), t.action && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      t.action.onClick?.();
      dismiss();
    },
    style: {
      marginTop: 8,
      background: 'transparent',
      border: 'none',
      padding: 0,
      color: v.color,
      fontSize: 12.5,
      fontWeight: 600,
      cursor: 'pointer',
      fontFamily: NX.font,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, t.action.label, " ", /*#__PURE__*/React.createElement(Icon, {
    d: ICONS.arrowRight,
    size: 12
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: dismiss,
    style: {
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      color: NX.slate500,
      padding: 2,
      marginTop: 4,
      display: 'inline-flex',
      borderRadius: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    d: ICONS.x,
    size: 14
  })), t.duration > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 2,
      background: v.bar,
      transformOrigin: 'left',
      animation: `nx-progress ${t.duration}ms linear forwards`
    }
  }));
}
function ToastContainer() {
  const [list, setList] = useState([]);
  useEffect(() => toastStore.subscribe(setList), []);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      bottom: 20,
      right: 20,
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      alignItems: 'flex-end',
      pointerEvents: 'none'
    }
  }, list.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.id,
    style: {
      pointerEvents: 'auto'
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    toast: t,
    onDismiss: id => toastStore.removeToast(id)
  }))));
}
Object.assign(window, {
  NX,
  Icon,
  ICONS,
  cn,
  Button,
  Input,
  Badge,
  Select,
  Toast,
  ToastContainer,
  toast,
  toastStore
});