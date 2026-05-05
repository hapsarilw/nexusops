function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// NexusOps molecule components — built on atoms

const {
  useState,
  useRef,
  useEffect,
  forwardRef,
  useMemo,
  useCallback
} = React;

// ─────────────────────────────────────────────────────────────
// Card
// ─────────────────────────────────────────────────────────────
const CARD_PADDING = {
  none: 0,
  sm: 14,
  md: 20,
  lg: 28
};
const Card = forwardRef(({
  variant = 'glass',
  title,
  subtitle,
  headerAction,
  footer,
  padding = 'md',
  children,
  style,
  ...rest
}, ref) => {
  const isGlass = variant === 'glass';
  const pad = CARD_PADDING[padding];
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    style: {
      background: isGlass ? 'rgba(255,255,255,0.03)' : NX.slate900,
      backdropFilter: isGlass ? 'blur(20px)' : 'none',
      WebkitBackdropFilter: isGlass ? 'blur(20px)' : 'none',
      border: `1px solid ${isGlass ? 'rgba(255,255,255,0.06)' : NX.slate800}`,
      borderRadius: 14,
      boxShadow: isGlass ? '0 8px 24px -8px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)' : '0 4px 16px -8px rgba(0,0,0,0.5)',
      fontFamily: NX.font,
      color: NX.slate100,
      overflow: 'hidden',
      ...style
    }
  }, rest), (title || subtitle || headerAction) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 12,
      padding: pad ? `${pad}px ${pad}px ${Math.max(pad - 4, 0)}px` : 0,
      borderBottom: pad === 0 ? 'none' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: NX.slate100,
      letterSpacing: '-0.01em',
      lineHeight: 1.3
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: NX.slate400,
      marginTop: 4,
      lineHeight: 1.45
    }
  }, subtitle)), headerAction && /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0
    }
  }, headerAction)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: pad ? `${title || subtitle ? Math.max(pad - 4, 0) : pad}px ${pad}px ${footer ? Math.max(pad - 4, 0) : pad}px` : 0
    }
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: pad ? `${Math.max(pad - 6, 0)}px ${pad}px ${pad}px` : 0,
      borderTop: `1px solid ${isGlass ? 'rgba(255,255,255,0.05)' : NX.slate800}`,
      marginTop: pad ? 0 : 0
    }
  }, footer));
});
Card.displayName = 'Card';

// ─────────────────────────────────────────────────────────────
// Stepper
// ─────────────────────────────────────────────────────────────
const Stepper = forwardRef(({
  steps = [],
  currentStep = 0,
  onStepClick,
  completedSteps = [],
  style
}, ref) => {
  const isCompleted = i => completedSteps.includes(i);
  const isActive = i => i === currentStep;
  const clickable = !!onStepClick;
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      width: '100%',
      fontFamily: NX.font,
      ...style
    }
  }, steps.map((step, i) => {
    const completed = isCompleted(i);
    const active = isActive(i);
    const last = i === steps.length - 1;
    const nextDone = isCompleted(i) && (isCompleted(i + 1) || isActive(i + 1));
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flex: '0 0 auto',
        maxWidth: 140
      }
    }, /*#__PURE__*/React.createElement("button", {
      disabled: !clickable,
      onClick: () => onStepClick && onStepClick(i),
      style: {
        position: 'relative',
        width: 32,
        height: 32,
        borderRadius: '50%',
        border: 'none',
        padding: 0,
        cursor: clickable ? 'pointer' : 'default',
        background: completed ? NX.emerald500 : active ? 'transparent' : NX.slate700,
        color: completed ? '#fff' : active ? NX.emerald400 : NX.slate500,
        fontSize: 13,
        fontWeight: 600,
        fontFamily: NX.font,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: active ? `0 0 0 2px ${NX.emerald500}, 0 0 0 6px rgba(16,185,129,.18), 0 0 24px rgba(16,185,129,.35)` : completed ? '0 4px 12px -2px rgba(16,185,129,.4)' : 'none',
        animation: completed ? 'nx-bounce-in 320ms cubic-bezier(.34,1.56,.64,1)' : active ? 'nx-pulse-ring 2.2s ease-in-out infinite' : 'none',
        transition: 'background-color 280ms ease, color 280ms ease, box-shadow 280ms ease'
      }
    }, completed ? /*#__PURE__*/React.createElement("svg", {
      width: "14",
      height: "14",
      viewBox: "0 0 14 14",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2.4",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M2.5 7.5l3 3 6-6"
    })) : i + 1), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 12,
        textAlign: 'center',
        minWidth: 80,
        padding: '0 8px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        fontWeight: active || completed ? 600 : 500,
        color: active ? NX.slate100 : completed ? NX.slate200 : NX.slate500,
        letterSpacing: '-0.005em',
        lineHeight: 1.3,
        transition: 'color 200ms'
      }
    }, step.label), step.description && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11.5,
        color: active ? NX.slate400 : NX.slate600,
        marginTop: 3,
        lineHeight: 1.35,
        fontFamily: NX.font
      }
    }, step.description))), !last && /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        height: 2,
        marginTop: 15,
        background: NX.slate800,
        borderRadius: 1,
        overflow: 'hidden',
        minWidth: 24
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: '100%',
        background: NX.emerald500,
        borderRadius: 1,
        width: nextDone ? '100%' : '0%',
        transition: 'width 480ms cubic-bezier(.4,0,.2,1)',
        boxShadow: nextDone ? '0 0 8px rgba(16,185,129,.4)' : 'none'
      }
    })));
  }));
});
Stepper.displayName = 'Stepper';

// Inject animation keyframes for stepper / metric / skeleton
if (typeof document !== 'undefined' && !document.getElementById('nx-mol-anim')) {
  const s = document.createElement('style');
  s.id = 'nx-mol-anim';
  s.textContent = `
    @keyframes nx-bounce-in { 0%{transform:scale(.4)} 60%{transform:scale(1.15)} 100%{transform:scale(1)} }
    @keyframes nx-pulse-ring {
      0%,100% { box-shadow: 0 0 0 2px ${NX.emerald500}, 0 0 0 6px rgba(16,185,129,.18), 0 0 24px rgba(16,185,129,.35); }
      50%     { box-shadow: 0 0 0 2px ${NX.emerald500}, 0 0 0 10px rgba(16,185,129,.06), 0 0 32px rgba(16,185,129,.55); }
    }
    @keyframes nx-shimmer { 0%{background-position:-400px 0} 100%{background-position:400px 0} }
    @keyframes nx-status-pulse { 0%,100%{opacity:1} 50%{opacity:.45} }
    .nx-skel {
      background: linear-gradient(90deg,
        ${NX.slate800} 0%, ${NX.slate800} 25%,
        rgba(71,85,105,.7) 50%,
        ${NX.slate800} 75%, ${NX.slate800} 100%);
      background-size: 800px 100%;
      animation: nx-shimmer 1.6s linear infinite;
    }
  `;
  document.head.appendChild(s);
}

// ─────────────────────────────────────────────────────────────
// MetricCard
// ─────────────────────────────────────────────────────────────
const fmt = (n, format) => {
  if (n == null || Number.isNaN(n)) return '—';
  if (format === 'currency') return '$' + Math.round(n).toLocaleString();
  if (format === 'percent') return n.toFixed(1) + '%';
  if (format === 'hours') return n.toFixed(1) + 'h';
  return Math.round(n).toLocaleString();
};
function useCountUp(target, duration = 600) {
  const [v, setV] = useState(target);
  const fromRef = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const from = fromRef.current;
    const to = target;
    let raf;
    const tick = t => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(from + (to - from) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);else fromRef.current = to;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return v;
}
function Sparkline({
  data = [],
  color = NX.emerald400,
  height = 32,
  width = 120
}) {
  if (!data.length) return null;
  const min = Math.min(...data),
    max = Math.max(...data);
  const range = max - min || 1;
  const stepX = width / Math.max(data.length - 1, 1);
  const pts = data.map((v, i) => {
    const x = i * stepX;
    const y = height - 2 - (v - min) / range * (height - 4);
    return [x, y];
  });
  const path = pts.map((p, i) => i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`).join(' ');
  const fill = `${path} L${pts[pts.length - 1][0]},${height} L0,${height} Z`;
  const gid = 'spark-' + useRef(Math.random().toString(36).slice(2, 8)).current;
  return /*#__PURE__*/React.createElement("svg", {
    width: width,
    height: height,
    viewBox: `0 0 ${width} ${height}`,
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: gid,
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: color,
    stopOpacity: "0.35"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: color,
    stopOpacity: "0"
  }))), /*#__PURE__*/React.createElement("path", {
    d: fill,
    fill: `url(#${gid})`
  }), /*#__PURE__*/React.createElement("path", {
    d: path,
    fill: "none",
    stroke: color,
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }));
}
const MetricCard = forwardRef(({
  label,
  value,
  previousValue,
  format = 'number',
  sparklineData = [],
  isLoading = false,
  style
}, ref) => {
  const animated = useCountUp(value ?? 0, 600);
  const delta = previousValue != null && value != null ? value - previousValue : null;
  const pct = delta != null && previousValue ? delta / previousValue * 100 : null;
  // For 'hours', down = good
  const good = delta == null ? null : format === 'hours' ? delta < 0 : delta > 0;
  const trendColor = good == null ? NX.slate400 : good ? NX.emerald400 : NX.red400;
  if (isLoading) {
    return /*#__PURE__*/React.createElement(Card, {
      ref: ref,
      variant: "glass",
      padding: "md",
      style: style
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement(Skeleton, {
      variant: "text",
      width: "50%"
    }), /*#__PURE__*/React.createElement(Skeleton, {
      variant: "text",
      width: "70%",
      height: 32
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement(Skeleton, {
      variant: "text",
      width: 60
    }), /*#__PURE__*/React.createElement(Skeleton, {
      variant: "rect",
      width: 120,
      height: 32
    }))));
  }
  return /*#__PURE__*/React.createElement(Card, {
    ref: ref,
    variant: "glass",
    padding: "md",
    style: style
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 500,
      color: NX.slate400,
      letterSpacing: '0.02em',
      textTransform: 'uppercase'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 30,
      fontWeight: 600,
      color: NX.slate100,
      letterSpacing: '-0.025em',
      lineHeight: 1.1,
      fontVariantNumeric: 'tabular-nums',
      fontFamily: NX.font
    }
  }, fmt(animated, format)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 12,
      marginTop: 6,
      minHeight: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      fontSize: 12.5,
      color: trendColor,
      fontWeight: 500
    }
  }, delta != null && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, good ? /*#__PURE__*/React.createElement("path", {
    d: "M3 9l3-3 3 3M6 6V2.5"
  }) : good === false ? /*#__PURE__*/React.createElement("path", {
    d: "M3 3l3 3 3-3M6 6v3.5"
  }) : /*#__PURE__*/React.createElement("path", {
    d: "M2 6h8"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontVariantNumeric: 'tabular-nums'
    }
  }, pct != null ? `${Math.abs(pct).toFixed(1)}%` : Math.abs(delta).toFixed(0)), /*#__PURE__*/React.createElement("span", {
    style: {
      color: NX.slate500,
      fontWeight: 400,
      marginLeft: 2
    }
  }, "vs prev"))), sparklineData.length > 1 && /*#__PURE__*/React.createElement(Sparkline, {
    data: sparklineData,
    color: good === false ? NX.red400 : NX.emerald400,
    width: 120,
    height: 32
  }))));
});
MetricCard.displayName = 'MetricCard';

// ─────────────────────────────────────────────────────────────
// StatusIndicator
// ─────────────────────────────────────────────────────────────
const STATUS = {
  fresh: {
    color: NX.emerald500,
    pulse: false,
    label: 'Fresh'
  },
  connected: {
    color: NX.emerald500,
    pulse: false,
    label: 'Connected'
  },
  stale: {
    color: NX.amber500,
    pulse: false,
    label: 'Stale'
  },
  fetching: {
    color: NX.cyan500,
    pulse: true,
    label: 'Fetching'
  },
  reconnecting: {
    color: NX.cyan500,
    pulse: true,
    label: 'Reconnecting'
  },
  inactive: {
    color: NX.slate500,
    pulse: false,
    label: 'Inactive'
  },
  error: {
    color: NX.red500,
    pulse: true,
    label: 'Error'
  },
  disconnected: {
    color: NX.red500,
    pulse: true,
    label: 'Disconnected'
  }
};
const StatusIndicator = forwardRef(({
  state = 'inactive',
  label,
  showLabel = true,
  size = 'md',
  style
}, ref) => {
  const cfg = STATUS[state] || STATUS.inactive;
  const dot = size === 'sm' ? 6 : 8;
  const fs = size === 'sm' ? 11.5 : 13;
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: size === 'sm' ? 6 : 8,
      fontFamily: NX.font,
      color: NX.slate200,
      fontSize: fs,
      fontWeight: 500,
      letterSpacing: '-0.005em',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: dot,
      height: dot,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: '50%',
      background: cfg.color,
      boxShadow: `0 0 6px ${cfg.color}`,
      animation: cfg.pulse ? 'nx-status-pulse 1.4s ease-in-out infinite' : 'none'
    }
  }), cfg.pulse && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: '50%',
      background: cfg.color,
      opacity: 0.35,
      transform: 'scale(1.8)',
      animation: 'nx-status-pulse 1.4s ease-in-out infinite'
    }
  })), showLabel && (label ?? cfg.label));
});
StatusIndicator.displayName = 'StatusIndicator';

// ─────────────────────────────────────────────────────────────
// Skeleton
// ─────────────────────────────────────────────────────────────
const Skeleton = forwardRef(({
  variant = 'text',
  width,
  height,
  lines = 1,
  className = '',
  style
}, ref) => {
  const baseStyle = {
    display: 'block',
    background: NX.slate800,
    borderRadius: variant === 'circle' ? '50%' : variant === 'card' ? 14 : 6
  };
  if (variant === 'text') {
    return /*#__PURE__*/React.createElement("div", {
      ref: ref,
      className: className,
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        ...style
      }
    }, Array.from({
      length: lines
    }).map((_, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "nx-skel",
      style: {
        ...baseStyle,
        borderRadius: 4,
        height: height ?? 12,
        width: width ?? (i === lines - 1 && lines > 1 ? '60%' : '100%')
      }
    })));
  }
  if (variant === 'circle') {
    const d = width ?? height ?? 40;
    return /*#__PURE__*/React.createElement("div", {
      ref: ref,
      className: `nx-skel ${className}`,
      style: {
        ...baseStyle,
        width: d,
        height: d,
        ...style
      }
    });
  }
  if (variant === 'card') {
    return /*#__PURE__*/React.createElement("div", {
      ref: ref,
      className: className,
      style: {
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(20px)',
        border: `1px solid rgba(255,255,255,0.06)`,
        borderRadius: 14,
        padding: 20,
        width: width ?? '100%',
        height: height ?? 140,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        ...style
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "nx-skel",
      style: {
        height: 12,
        width: '40%',
        borderRadius: 4,
        background: NX.slate800
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "nx-skel",
      style: {
        height: 28,
        width: '70%',
        borderRadius: 6,
        background: NX.slate800
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "nx-skel",
      style: {
        height: 10,
        width: '90%',
        borderRadius: 4,
        background: NX.slate800,
        marginTop: 'auto'
      }
    }));
  }
  // rect
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    className: `nx-skel ${className}`,
    style: {
      ...baseStyle,
      width: width ?? '100%',
      height: height ?? 60,
      ...style
    }
  });
});
Skeleton.displayName = 'Skeleton';
Object.assign(window, {
  Card,
  Stepper,
  MetricCard,
  Sparkline,
  StatusIndicator,
  Skeleton
});