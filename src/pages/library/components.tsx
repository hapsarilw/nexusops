import { useState, useRef, useEffect, useId, forwardRef, type ReactNode, type CSSProperties } from 'react';
import Link from 'next/link';

// ─── Design tokens (mirrors src/components/components.jsx NX) ─────────────
const NX = {
  slate950: '#f8fafc', slate900: '#f1f5f9', slate800: '#e2e8f0',
  slate700: '#e2e8f0', slate600: '#94a3b8', slate500: '#64748b',
  slate400: '#475569', slate300: '#334155', slate200: '#1e293b', slate100: '#0f172a',
  emerald600: '#047857', emerald500: '#059669', emerald400: '#10b981', emerald300: '#34d399',
  cyan500: '#0891b2', cyan400: '#06b6d4',
  red500: '#ef4444', red400: '#dc2626',
  amber500: '#f59e0b', amber400: '#d97706',
  glassBg: 'rgba(255,255,255,0.85)',
  glassBorder: 'rgba(0,0,0,0.06)',
  font: '"Inter Tight", -apple-system, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};

// ─── Inline icons ─────────────────────────────────────────────
const ICONS = {
  loader: 'M21 12a9 9 0 1 1-6.219-8.56',
  check: 'M20 6L9 17l-5-5',
  x: ['M18 6L6 18', 'M6 6l12 12'] as string[],
  chevronDown: 'M6 9l6 6 6-6',
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'M21 21l-4.35-4.35'] as string[],
  mail: ['M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z', 'M22 6l-10 7L2 6'] as string[],
  alert: ['M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z', 'M12 9v4', 'M12 17h.01'] as string[],
  info: ['M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10z', 'M12 16v-4', 'M12 8h.01'] as string[],
  checkCircle: ['M22 11.08V12a10 10 0 1 1-5.93-9.14', 'M22 4L12 14.01l-3-3'] as string[],
  arrowRight: ['M5 12h14', 'M12 5l7 7-7 7'] as string[],
  trash: ['M3 6h18', 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6', 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'] as string[],
  plus: ['M12 5v14', 'M5 12h14'] as string[],
  download: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M7 10l5 5 5-5', 'M12 15V3'] as string[],
  lock: ['M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z', 'M7 11V7a5 5 0 0 1 10 0v4'] as string[],
};

function Icon({ d, size = 16, strokeWidth = 2, style }: {
  d: string | string[]; size?: number; strokeWidth?: number; style?: CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" style={style}>
      {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
    </svg>
  );
}

// ─── Button ───────────────────────────────────────────────────
const BTN_VARIANTS = {
  primary:   { bg: NX.emerald600, bgHover: NX.emerald500, color: '#fff', border: 'transparent', shadow: '0 4px 14px -2px rgba(16,185,129,.35), inset 0 1px 0 rgba(255,255,255,.15)' },
  secondary: { bg: NX.slate700,   bgHover: NX.slate600,   color: NX.slate100, border: 'rgba(255,255,255,.06)', shadow: 'inset 0 1px 0 rgba(255,255,255,.06)' },
  ghost:     { bg: 'transparent', bgHover: 'rgba(0,0,0,.06)', color: NX.slate200, border: 'transparent', shadow: 'none' },
  danger:    { bg: '#dc2626',     bgHover: NX.red500,     color: '#fff', border: 'transparent', shadow: '0 4px 14px -2px rgba(239,68,68,.4), inset 0 1px 0 rgba(255,255,255,.15)' },
};
const BTN_SIZES = {
  sm: { h: 32, px: 12, fs: 13, gap: 6, iconSize: 14, radius: 8 },
  md: { h: 40, px: 16, fs: 14, gap: 8, iconSize: 16, radius: 10 },
  lg: { h: 48, px: 20, fs: 15, gap: 10, iconSize: 18, radius: 12 },
};

interface ButtonProps {
  variant?: keyof typeof BTN_VARIANTS;
  size?: keyof typeof BTN_SIZES;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  disabled?: boolean;
  children?: ReactNode;
  onClick?: () => void;
  style?: CSSProperties;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', isLoading = false, leftIcon, rightIcon, disabled = false, children, onClick, style },
  ref
) {
  const v = BTN_VARIANTS[variant];
  const s = BTN_SIZES[size];
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const isDisabled = disabled || isLoading;
  return (
    <button ref={ref} disabled={isDisabled} onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)} onMouseUp={() => setActive(false)}
      style={{
        height: s.h, padding: `0 ${s.px}px`, fontSize: s.fs, fontWeight: 500,
        fontFamily: NX.font, letterSpacing: '-0.005em',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: s.gap,
        background: hover && !isDisabled ? v.bgHover : v.bg,
        color: v.color, border: `1px solid ${v.border}`, borderRadius: s.radius,
        cursor: isDisabled ? 'not-allowed' : 'pointer', opacity: isDisabled ? 0.55 : 1,
        boxShadow: v.shadow,
        transition: 'background-color 200ms ease, transform 120ms ease',
        transform: active && !isDisabled ? 'scale(0.98)' : 'scale(1)',
        whiteSpace: 'nowrap', userSelect: 'none', ...style,
      }}>
      {isLoading
        ? <Icon d={ICONS.loader} size={s.iconSize} style={{ animation: 'nx-spin 1s linear infinite' }} />
        : leftIcon ? <span style={{ display: 'inline-flex' }}>{leftIcon}</span> : null}
      {children}
      {!isLoading && rightIcon ? <span style={{ display: 'inline-flex' }}>{rightIcon}</span> : null}
    </button>
  );
});

// ─── Input ────────────────────────────────────────────────────
interface InputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  style?: CSSProperties;
}

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, helperText, leftIcon, type = 'text', placeholder, value, onChange, disabled, style },
  ref
) {
  const [focus, setFocus] = useState(false);
  const uid = useId();
  const id = `nx-input-${uid.replace(/:/g, '')}`;
  const ringColor = error ? 'rgba(248,113,113,.5)' : 'rgba(16,185,129,.5)';
  const borderColor = error ? 'rgba(248,113,113,.5)' : focus ? 'rgba(16,185,129,.5)' : NX.glassBorder;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: NX.font, ...style }}>
      {label && (
        <label htmlFor={id} style={{ fontSize: 13, fontWeight: 500, color: NX.slate300, letterSpacing: '-0.005em' }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {leftIcon && (
          <span style={{
            position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
            color: focus ? NX.emerald400 : NX.slate400, transition: 'color 200ms',
            pointerEvents: 'none', display: 'inline-flex',
          }}>{leftIcon}</span>
        )}
        <input ref={ref} id={id} type={type} placeholder={placeholder}
          value={value} onChange={onChange} disabled={disabled}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{
            width: '100%', height: 40, padding: leftIcon ? '0 14px 0 38px' : '0 14px',
            background: NX.glassBg, backdropFilter: 'blur(8px)',
            border: `1px solid ${borderColor}`, borderRadius: 10,
            color: NX.slate100, fontSize: 14, fontFamily: NX.font,
            outline: 'none', transition: 'border-color 180ms, box-shadow 180ms',
            boxShadow: focus || error ? `0 0 0 3px ${ringColor}` : 'none',
            opacity: disabled ? 0.5 : 1, cursor: disabled ? 'not-allowed' : 'text',
            boxSizing: 'border-box',
          }} />
      </div>
      {error ? (
        <div style={{ animation: 'nx-fade-in 200ms ease-out', fontSize: 12, color: NX.red400, display: 'flex', alignItems: 'center', gap: 4 }}>
          <Icon d={ICONS.alert} size={12} /> {error}
        </div>
      ) : helperText ? (
        <div style={{ fontSize: 12, color: NX.slate500 }}>{helperText}</div>
      ) : null}
    </div>
  );
});

// ─── Badge ────────────────────────────────────────────────────
const BADGE_VARIANTS = {
  success: { fg: NX.emerald400, dot: NX.emerald500, bg: 'rgba(16,185,129,.15)' },
  warning: { fg: NX.amber400,   dot: NX.amber500,   bg: 'rgba(245,158,11,.15)' },
  danger:  { fg: NX.red400,     dot: NX.red500,     bg: 'rgba(239,68,68,.15)' },
  info:    { fg: NX.cyan400,    dot: NX.cyan500,    bg: 'rgba(6,182,212,.15)' },
  neutral: { fg: NX.slate300,   dot: NX.slate400,   bg: 'rgba(148,163,184,.15)' },
};
const BADGE_SIZES = {
  sm: { fs: 11, h: 20, px: 8, dot: 5, gap: 5, radius: 5 },
  md: { fs: 12, h: 24, px: 10, dot: 6, gap: 6, radius: 6 },
};

interface BadgeProps {
  variant?: keyof typeof BADGE_VARIANTS;
  size?: keyof typeof BADGE_SIZES;
  pulse?: boolean;
  children?: ReactNode;
  style?: CSSProperties;
}

function Badge({ variant = 'neutral', size = 'md', pulse = false, children, style }: BadgeProps) {
  const v = BADGE_VARIANTS[variant];
  const s = BADGE_SIZES[size];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: s.gap,
      height: s.h, padding: `0 ${s.px}px`,
      fontSize: s.fs, fontWeight: 500, fontFamily: NX.font,
      letterSpacing: '0.01em', color: v.fg, background: v.bg,
      border: `1px solid ${v.bg}`, borderRadius: s.radius,
      whiteSpace: 'nowrap', ...style,
    }}>
      {pulse && (
        <span style={{ position: 'relative', width: s.dot, height: s.dot }}>
          <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: v.dot, animation: 'nx-pulse-dot 1.6s ease-in-out infinite' }} />
          <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: v.dot, opacity: 0.4, animation: 'nx-pulse-dot 1.6s ease-in-out infinite', transform: 'scale(1.6)' }} />
        </span>
      )}
      {children}
    </span>
  );
}

// ─── Select ───────────────────────────────────────────────────
interface SelectOption { value: string; label: string; }

interface SelectProps {
  options: SelectOption[];
  value: string | string[];
  onChange: (v: string | string[]) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  searchable?: boolean;
  multi?: boolean;
  disabled?: boolean;
  style?: CSSProperties;
}

function Select({ options = [], value, onChange, placeholder = 'Select…', label, error, searchable = false, multi = false, disabled = false, style }: SelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlight, setHighlight] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const isSelected = (v: string) => multi ? Array.isArray(value) && value.includes(v) : value === v;
  const filtered = searchable && query
    ? options.filter(o => o.label.toLowerCase().includes(query.toLowerCase()))
    : options;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (triggerRef.current?.contains(e.target as Node)) return;
      if (panelRef.current?.contains(e.target as Node)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); triggerRef.current?.focus(); }
      if (e.key === 'ArrowDown') { e.preventDefault(); setHighlight(h => Math.min(filtered.length - 1, h + 1)); }
      if (e.key === 'ArrowUp') { e.preventDefault(); setHighlight(h => Math.max(0, h - 1)); }
      if (e.key === 'Enter') { e.preventDefault(); const opt = filtered[highlight]; if (opt) pick(opt.value); }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, filtered, highlight]);

  const pick = (v: string) => {
    if (multi) {
      const arr = Array.isArray(value) ? value : [];
      onChange(arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]);
    } else {
      onChange(v); setOpen(false); setQuery('');
    }
  };

  const removeChip = (e: React.MouseEvent, v: string) => {
    e.stopPropagation();
    onChange((Array.isArray(value) ? value : []).filter(x => x !== v));
  };

  const triggerLabel = () => {
    if (multi) {
      const arr = Array.isArray(value) ? value : [];
      if (!arr.length) return <span style={{ color: NX.slate500 }}>{placeholder}</span>;
      return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, flex: 1 }}>
          {arr.map(v => {
            const opt = options.find(o => o.value === v);
            return (
              <span key={v} style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                background: 'rgba(5,150,105,.1)', color: NX.emerald600,
                fontSize: 12, padding: '2px 4px 2px 8px', borderRadius: 4,
                border: '1px solid rgba(5,150,105,.2)', height: 22,
              }}>
                {opt?.label ?? v}
                <span role="button" tabIndex={0}
                  onClick={e => removeChip(e, v)}
                  onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') removeChip(e as unknown as React.MouseEvent, v); }}
                  style={{
                    color: NX.emerald600, cursor: 'pointer', padding: 2,
                    display: 'inline-flex', borderRadius: 3,
                  }}><Icon d={ICONS.x} size={11} /></span>
              </span>
            );
          })}
        </div>
      );
    }
    const opt = options.find(o => o.value === value);
    return opt
      ? <span style={{ color: NX.slate100 }}>{opt.label}</span>
      : <span style={{ color: NX.slate500 }}>{placeholder}</span>;
  };

  const borderColor = error ? 'rgba(248,113,113,.5)' : open ? 'rgba(16,185,129,.5)' : NX.glassBorder;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: NX.font, position: 'relative', ...style }}>
      {label && <label style={{ fontSize: 13, fontWeight: 500, color: NX.slate300 }}>{label}</label>}
      <button ref={triggerRef} type="button" onClick={() => !disabled && setOpen(o => !o)} disabled={disabled}
        style={{
          minHeight: 40, padding: '4px 12px',
          background: NX.glassBg, backdropFilter: 'blur(8px)',
          border: `1px solid ${borderColor}`, borderRadius: 10,
          display: 'flex', alignItems: 'center', gap: 8, textAlign: 'left',
          color: NX.slate100, fontFamily: NX.font, fontSize: 14,
          cursor: disabled ? 'not-allowed' : 'pointer', outline: 'none',
          boxShadow: open || error ? `0 0 0 3px ${error ? 'rgba(248,113,113,.5)' : 'rgba(16,185,129,.5)'}` : 'none',
          transition: 'border-color 180ms, box-shadow 180ms',
          width: '100%', boxSizing: 'border-box',
        }}>
        <div style={{ flex: 1, minWidth: 0 }}>{triggerLabel()}</div>
        <Icon d={ICONS.chevronDown} size={16} style={{ color: NX.slate400, transition: 'transform 180ms', transform: open ? 'rotate(180deg)' : 'none' }} />
      </button>
      {open && (
        <div ref={panelRef} style={{
          position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 6, zIndex: 50,
          background: NX.slate900, border: `1px solid ${NX.slate700}`, borderRadius: 10,
          boxShadow: '0 20px 40px -12px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.04)',
          animation: 'nx-scale-in 140ms ease-out', transformOrigin: 'top center', overflow: 'hidden',
        }}>
          {searchable && (
            <div style={{ padding: 8, borderBottom: `1px solid ${NX.slate800}`, position: 'relative' }}>
              <Icon d={ICONS.search} size={14} style={{ position: 'absolute', left: 18, top: '50%', transform: 'translateY(-50%)', color: NX.slate500 }} />
              <input autoFocus value={query} onChange={e => { setQuery(e.target.value); setHighlight(0); }}
                placeholder="Search…"
                style={{
                  width: '100%', height: 32, padding: '0 10px 0 32px',
                  background: NX.slate800, border: `1px solid ${NX.slate700}`, borderRadius: 6,
                  color: NX.slate100, fontSize: 13, fontFamily: NX.font, outline: 'none', boxSizing: 'border-box',
                }} />
            </div>
          )}
          <div style={{ maxHeight: 240, overflowY: 'auto', padding: 4 }}>
            {filtered.length === 0
              ? <div style={{ padding: '12px', fontSize: 13, color: NX.slate500, textAlign: 'center' }}>No results</div>
              : filtered.map((opt, i) => {
                const sel = isSelected(opt.value);
                const hl = i === highlight;
                return (
                  <button key={opt.value} type="button"
                    onMouseEnter={() => setHighlight(i)}
                    onClick={() => pick(opt.value)}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 8,
                      padding: '8px 10px', background: hl ? NX.slate800 : 'transparent',
                      border: 'none', borderRadius: 6, cursor: 'pointer',
                      color: NX.slate100, fontSize: 13, fontFamily: NX.font,
                      textAlign: 'left', transition: 'background 100ms',
                    }}>
                    <span style={{ flex: 1 }}>{opt.label}</span>
                    {sel && <Icon d={ICONS.check} size={14} style={{ color: NX.emerald400 }} />}
                  </button>
                );
              })}
          </div>
        </div>
      )}
      {error && (
        <div style={{ animation: 'nx-fade-in 200ms ease-out', fontSize: 12, color: NX.red400, display: 'flex', alignItems: 'center', gap: 4 }}>
          <Icon d={ICONS.alert} size={12} /> {error}
        </div>
      )}
    </div>
  );
}

// ─── Toast system ─────────────────────────────────────────────
const TOAST_VARIANTS = {
  success: { icon: ICONS.checkCircle, color: NX.emerald400, bar: NX.emerald500, ring: 'rgba(16,185,129,.2)' },
  error:   { icon: ICONS.alert,       color: NX.red400,     bar: NX.red500,     ring: 'rgba(239,68,68,.2)' },
  warning: { icon: ICONS.alert,       color: NX.amber400,   bar: NX.amber500,   ring: 'rgba(245,158,11,.2)' },
  info:    { icon: ICONS.info,        color: NX.cyan400,    bar: NX.cyan500,    ring: 'rgba(6,182,212,.2)' },
};

interface ToastItem {
  id: number;
  variant: keyof typeof TOAST_VARIANTS;
  message: string;
  action?: { label: string; onClick: () => void };
  duration: number;
}

const toastStore = (() => {
  let toasts: ToastItem[] = [];
  const listeners = new Set<(t: ToastItem[]) => void>();
  let idc = 0;
  const emit = () => listeners.forEach(l => l(toasts));
  return {
    subscribe(fn: (t: ToastItem[]) => void) { listeners.add(fn); fn(toasts); return () => { listeners.delete(fn); }; },
    addToast(t: Omit<ToastItem, 'id' | 'duration'> & { duration?: number }) {
      const id = ++idc;
      const item: ToastItem = { id, duration: 4500, ...t };
      toasts = [...toasts, item].slice(-5);
      emit();
      if (item.duration > 0) setTimeout(() => this.removeToast(id), item.duration);
      return id;
    },
    removeToast(id: number) { toasts = toasts.filter(t => t.id !== id); emit(); },
    clearAll() { toasts = []; emit(); },
  };
})();

const toast = {
  success: (msg: string, opts?: Partial<ToastItem>) => toastStore.addToast({ variant: 'success', message: msg, ...opts }),
  error:   (msg: string, opts?: Partial<ToastItem>) => toastStore.addToast({ variant: 'error',   message: msg, ...opts }),
  warning: (msg: string, opts?: Partial<ToastItem>) => toastStore.addToast({ variant: 'warning', message: msg, ...opts }),
  info:    (msg: string, opts?: Partial<ToastItem>) => toastStore.addToast({ variant: 'info',    message: msg, ...opts }),
};

function ToastItem({ item, onDismiss }: { item: ToastItem; onDismiss: (id: number) => void }) {
  const v = TOAST_VARIANTS[item.variant];
  const [leaving, setLeaving] = useState(false);
  const dismiss = () => { setLeaving(true); setTimeout(() => onDismiss(item.id), 200); };
  return (
    <div style={{
      animation: leaving ? 'nx-slide-right 200ms ease-in reverse' : 'nx-slide-right 280ms cubic-bezier(.2,.7,.3,1)',
      background: 'rgba(255,255,255,.92)', backdropFilter: 'blur(16px)',
      border: `1px solid ${v.ring}`, borderRadius: 12,
      boxShadow: '0 12px 32px -8px rgba(0,0,0,.15), inset 0 1px 0 rgba(255,255,255,.9)',
      width: 360, padding: '12px 14px', position: 'relative', overflow: 'hidden',
      display: 'flex', gap: 12, alignItems: 'flex-start',
      fontFamily: NX.font, color: NX.slate100,
    }}>
      <div style={{ width: 28, height: 28, borderRadius: 8, flexShrink: 0, background: v.ring, color: v.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon d={v.icon} size={16} />
      </div>
      <div style={{ flex: 1, minWidth: 0, paddingTop: 4 }}>
        <div style={{ fontSize: 13.5, fontWeight: 500, lineHeight: 1.4 }}>{item.message}</div>
        {item.action && (
          <button onClick={() => { item.action!.onClick(); dismiss(); }}
            style={{ marginTop: 8, background: 'transparent', border: 'none', padding: 0, color: v.color, fontSize: 12.5, fontWeight: 600, cursor: 'pointer', fontFamily: NX.font, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            {item.action.label} <Icon d={ICONS.arrowRight} size={12} />
          </button>
        )}
      </div>
      <button onClick={dismiss} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: NX.slate500, padding: 2, marginTop: 4, display: 'inline-flex', borderRadius: 4 }}>
        <Icon d={ICONS.x} size={14} />
      </button>
      {item.duration > 0 && (
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: v.bar, transformOrigin: 'left', animation: `nx-progress ${item.duration}ms linear forwards` }} />
      )}
    </div>
  );
}

function ToastContainer() {
  const [list, setList] = useState<ToastItem[]>([]);
  useEffect(() => toastStore.subscribe(setList), []);
  return (
    <div style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 1000, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-end', pointerEvents: 'none' }}>
      {list.map(t => (
        <div key={t.id} style={{ pointerEvents: 'auto' }}>
          <ToastItem item={t} onDismiss={id => toastStore.removeToast(id)} />
        </div>
      ))}
    </div>
  );
}

// ─── Artboard helpers ─────────────────────────────────────────
const ARTBOARD_BG = NX.slate950;

function Frame({ children, padding = 32, bg = ARTBOARD_BG }: { children: ReactNode; padding?: number; bg?: string }) {
  return (
    <div style={{ width: '100%', height: '100%', background: bg, padding, boxSizing: 'border-box', fontFamily: NX.font, color: NX.slate200, overflow: 'hidden', position: 'relative' }}>
      {children}
    </div>
  );
}

function SectionLabel({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.12em', color: NX.slate500, textTransform: 'uppercase', fontFamily: NX.mono }}>{children}</div>
      {sub && <div style={{ fontSize: 12, color: NX.slate400, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function Row({ children, gap = 12, wrap = true, align = 'center' }: { children: ReactNode; gap?: number; wrap?: boolean; align?: string }) {
  return <div style={{ display: 'flex', flexWrap: wrap ? 'wrap' : 'nowrap', gap, alignItems: align }}>{children}</div>;
}

function Stack({ children, gap = 16 }: { children: ReactNode; gap?: number }) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap }}>{children}</div>;
}

// ─── Artboards (from src/components/artboards.jsx) ────────────
function ButtonArtboard() {
  const [loading, setLoading] = useState(false);
  return (
    <Frame>
      <SectionLabel sub="Primary · Secondary · Ghost · Danger">Button</SectionLabel>
      <Stack gap={22}>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>VARIANTS / MD</div>
          <Row gap={10}>
            <Button variant="primary">Deploy</Button>
            <Button variant="secondary">Cancel</Button>
            <Button variant="ghost">Skip</Button>
            <Button variant="danger">Delete</Button>
          </Row>
        </div>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>SIZES</div>
          <Row gap={10} align="center">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </Row>
        </div>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>WITH ICONS</div>
          <Row gap={10}>
            <Button leftIcon={<Icon d={ICONS.plus} size={16} />}>New project</Button>
            <Button variant="secondary" rightIcon={<Icon d={ICONS.arrowRight} size={16} />}>Continue</Button>
            <Button variant="ghost" leftIcon={<Icon d={ICONS.download} size={16} />}>Export</Button>
            <Button variant="danger" leftIcon={<Icon d={ICONS.trash} size={16} />}>Remove</Button>
          </Row>
        </div>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>STATES</div>
          <Row gap={10}>
            <Button isLoading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1800); }}>
              {loading ? 'Deploying' : 'Click to load'}
            </Button>
            <Button disabled>Disabled</Button>
            <Button variant="secondary" disabled>Disabled</Button>
          </Row>
        </div>
      </Stack>
    </Frame>
  );
}

function InputArtboard() {
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('hunter2');
  const [bad, setBad] = useState('not-an-email');
  return (
    <Frame>
      <SectionLabel sub="Glass surface · forwardRef · validation">Input</SectionLabel>
      <Stack gap={20}>
        <Input label="Workspace name" placeholder="acme-prod" helperText="Lowercase letters, numbers, hyphens." />
        <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)}
          placeholder="you@company.com" leftIcon={<Icon d={ICONS.mail} size={16} />} />
        <Input label="Password" type="password" value={pwd} onChange={e => setPwd(e.target.value)}
          leftIcon={<Icon d={ICONS.lock} size={16} />} />
        <Input label="Recovery email" value={bad} onChange={e => setBad(e.target.value)}
          error="Enter a valid email address." leftIcon={<Icon d={ICONS.mail} size={16} />} />
        <Input label="API key" placeholder="sk-…" disabled value="sk-locked" />
      </Stack>
    </Frame>
  );
}

function BadgeArtboard() {
  return (
    <Frame>
      <SectionLabel sub="Status pills with optional pulse">Badge</SectionLabel>
      <Stack gap={22}>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>VARIANTS</div>
          <Row gap={8}>
            <Badge variant="success">Healthy</Badge>
            <Badge variant="warning">Degraded</Badge>
            <Badge variant="danger">Outage</Badge>
            <Badge variant="info">Syncing</Badge>
            <Badge variant="neutral">Idle</Badge>
          </Row>
        </div>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>WITH PULSE DOT</div>
          <Row gap={8}>
            <Badge variant="success" pulse>Live</Badge>
            <Badge variant="warning" pulse>Throttled</Badge>
            <Badge variant="danger" pulse>Failing</Badge>
            <Badge variant="info" pulse>Building</Badge>
          </Row>
        </div>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>SIZES</div>
          <Row gap={8} align="center">
            <Badge variant="success" size="sm" pulse>sm</Badge>
            <Badge variant="success" size="md" pulse>md</Badge>
          </Row>
        </div>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>IN CONTEXT</div>
          <div style={{ background: NX.glassBg, backdropFilter: 'blur(8px)', border: `1px solid ${NX.glassBorder}`, borderRadius: 12, padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {([
              ['api.nexusops.io',    'success', 'Healthy',  true],
              ['worker-eu-west-1',  'warning', 'High load', false],
              ['queue.nexusops.io', 'danger',  'Failing',   true],
              ['analytics-pipeline','info',    'Indexing',  true],
            ] as [string, keyof typeof BADGE_VARIANTS, string, boolean][]).map(([name, v, label, pulse]) => (
              <div key={name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13 }}>
                <span style={{ fontFamily: NX.mono, color: NX.slate300 }}>{name}</span>
                <Badge variant={v} size="sm" pulse={pulse}>{label}</Badge>
              </div>
            ))}
          </div>
        </div>
      </Stack>
    </Frame>
  );
}

function SelectArtboard() {
  const [region, setRegion] = useState('us-east-1');
  const [tags, setTags] = useState<string[]>(['production', 'critical']);
  const [framework, setFramework] = useState('');
  const regions = [
    { value: 'us-east-1', label: 'US East (N. Virginia)' },
    { value: 'us-west-2', label: 'US West (Oregon)' },
    { value: 'eu-west-1', label: 'Europe (Ireland)' },
    { value: 'eu-central-1', label: 'Europe (Frankfurt)' },
    { value: 'ap-south-1', label: 'Asia Pacific (Mumbai)' },
    { value: 'ap-northeast-1', label: 'Asia Pacific (Tokyo)' },
  ];
  const tagOpts = [
    { value: 'production', label: 'production' },
    { value: 'staging', label: 'staging' },
    { value: 'critical', label: 'critical' },
    { value: 'experimental', label: 'experimental' },
    { value: 'public', label: 'public' },
  ];
  const frameworks = [
    { value: 'next', label: 'Next.js' }, { value: 'remix', label: 'Remix' },
    { value: 'astro', label: 'Astro' }, { value: 'vite', label: 'Vite + React' },
    { value: 'svelte', label: 'SvelteKit' },
  ];
  return (
    <Frame>
      <SectionLabel sub="Glass trigger · slate-900 panel · search · multi">Select</SectionLabel>
      <Stack gap={20}>
        <Select label="Region" value={region} onChange={v => setRegion(v as string)} options={regions} searchable />
        <Select label="Tags" value={tags} onChange={v => setTags(v as string[])} options={tagOpts} multi placeholder="Add tags…" />
        <Select label="Framework" value={framework} onChange={v => setFramework(v as string)} options={frameworks} placeholder="Choose your stack…" />
        <Select label="Deploy target" value="" onChange={() => {}} options={frameworks} error="A target is required to deploy." />
      </Stack>
    </Frame>
  );
}

function ToastArtboard() {
  const v = TOAST_VARIANTS.success;
  return (
    <Frame>
      <SectionLabel sub="Click to fire — toasts dock at viewport bottom-right">Toast</SectionLabel>
      <Stack gap={18}>
        <div style={{ fontSize: 12.5, color: NX.slate400, lineHeight: 1.55, marginBottom: 4 }}>
          Trigger toasts via <code style={{ fontFamily: NX.mono, fontSize: 12, color: NX.emerald400, background: 'rgba(16,185,129,.1)', padding: '2px 6px', borderRadius: 4 }}>toast.success(msg)</code>. Auto-dismiss after 4.5s with progress bar.
        </div>
        <Row gap={10}>
          <Button variant="primary" size="sm" onClick={() => toast.success('Deployment shipped to production.')}>
            <Icon d={ICONS.checkCircle} size={14} /> Success
          </Button>
          <Button variant="danger" size="sm" onClick={() => toast.error('Build failed — type error in src/api.ts.')}>
            <Icon d={ICONS.alert} size={14} /> Error
          </Button>
          <Button variant="secondary" size="sm" onClick={() => toast.warning('Region eu-west-1 is degraded.')}
            style={{ background: 'rgba(245,158,11,.18)', color: NX.amber400, border: '1px solid rgba(245,158,11,.25)' }}>
            <Icon d={ICONS.alert} size={14} /> Warning
          </Button>
          <Button variant="secondary" size="sm" onClick={() => toast.info('Workspace synced.')}
            style={{ background: 'rgba(6,182,212,.18)', color: NX.cyan400, border: '1px solid rgba(6,182,212,.25)' }}>
            <Icon d={ICONS.info} size={14} /> Info
          </Button>
        </Row>
        <Row gap={10}>
          <Button variant="ghost" size="sm" onClick={() => {
            toast.info('You moved api-gateway to staging.', {
              action: { label: 'Undo', onClick: () => toast.success('Move reverted.') },
              duration: 8000,
            });
          }}>With action button</Button>
          <Button variant="ghost" size="sm" onClick={() => {
            toast.success('Saved draft #1');
            setTimeout(() => toast.info('Auto-formatted on save'), 250);
            setTimeout(() => toast.warning('2 unused imports'), 500);
            setTimeout(() => toast.error('Lint check failed'), 750);
          }}>Stack 4 toasts</Button>
          <Button variant="ghost" size="sm" onClick={() => toastStore.clearAll()}>Clear all</Button>
        </Row>
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>PREVIEW</div>
          <div style={{
            background: 'rgba(255,255,255,.92)', backdropFilter: 'blur(16px)',
            border: `1px solid ${v.ring}`, borderRadius: 12,
            boxShadow: '0 12px 32px -8px rgba(0,0,0,.15), inset 0 1px 0 rgba(255,255,255,.9)',
            width: '100%', maxWidth: 360, padding: '12px 14px',
            position: 'relative', overflow: 'hidden',
            display: 'flex', gap: 12, alignItems: 'flex-start', color: NX.slate100,
          }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, flexShrink: 0, background: v.ring, color: v.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon d={v.icon} size={16} />
            </div>
            <div style={{ flex: 1, paddingTop: 4 }}>
              <div style={{ fontSize: 13.5, fontWeight: 500 }}>Deployment shipped to production.</div>
              <button style={{ marginTop: 8, background: 'transparent', border: 'none', padding: 0, color: v.color, fontSize: 12.5, fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                View build <Icon d={ICONS.arrowRight} size={12} />
              </button>
            </div>
            <Icon d={ICONS.x} size={14} style={{ color: NX.slate500, marginTop: 4 }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, width: '40%', height: 2, background: v.bar }} />
          </div>
        </div>
      </Stack>
    </Frame>
  );
}

function ComposedArtboard() {
  const [name, setName] = useState('');
  const [region, setRegion] = useState('');
  const [tags, setTags] = useState<string[]>(['production']);
  const [submitting, setSubmitting] = useState(false);
  const submit = () => {
    if (!name) { toast.error('Project name is required.'); return; }
    if (!region) { toast.error('Pick a region.'); return; }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success(`Created "${name}" in ${region}.`, {
        action: { label: 'Open', onClick: () => toast.info('Opening dashboard…') },
      });
      setName('');
    }, 1400);
  };
  return (
    <Frame>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
        <SectionLabel sub="A real form using every component">Composition</SectionLabel>
        <Badge variant="info" size="sm" pulse>Draft</Badge>
      </div>
      <div style={{ background: NX.glassBg, backdropFilter: 'blur(12px)', border: `1px solid ${NX.glassBorder}`, borderRadius: 16, padding: 24 }}>
        <div style={{ fontSize: 17, fontWeight: 600, color: NX.slate100, marginBottom: 4, letterSpacing: '-0.015em' }}>New project</div>
        <div style={{ fontSize: 13, color: NX.slate400, marginBottom: 20 }}>Spin up a fresh deployment target.</div>
        <Stack gap={16}>
          <Input label="Project name" placeholder="my-app" value={name} onChange={e => setName(e.target.value)}
            error={name === '' && submitting ? 'Required' : undefined} />
          <Select label="Region" value={region} onChange={v => setRegion(v as string)} placeholder="Choose a region…"
            options={[
              { value: 'us-east-1', label: 'US East · Virginia' },
              { value: 'eu-west-1', label: 'Europe · Ireland' },
              { value: 'ap-south-1', label: 'Asia · Mumbai' },
            ]} />
          <Select label="Tags" value={tags} onChange={v => setTags(v as string[])} multi
            options={[
              { value: 'production', label: 'production' },
              { value: 'staging', label: 'staging' },
              { value: 'critical', label: 'critical' },
            ]} />
          <Row gap={10} align="center" wrap={false}>
            <div style={{ flex: 1, fontSize: 12, color: NX.slate500 }}>Free tier · 0 / 3 projects used</div>
            <Button variant="ghost" size="md">Cancel</Button>
            <Button variant="primary" size="md" isLoading={submitting} onClick={submit}
              rightIcon={!submitting ? <Icon d={ICONS.arrowRight} size={16} /> : null}>
              {submitting ? 'Creating' : 'Create project'}
            </Button>
          </Row>
        </Stack>
      </div>
    </Frame>
  );
}

// ─── Page ─────────────────────────────────────────────────────
const PAGE_BG = `
  radial-gradient(ellipse at 0% 0%, rgba(5,150,105,.05), transparent 50%),
  radial-gradient(ellipse at 100% 100%, rgba(8,145,178,.04), transparent 50%),
  #f8fafc
`;

const SECTION_TITLE: CSSProperties = {
  fontSize: 13, fontWeight: 600, letterSpacing: '0.14em',
  textTransform: 'uppercase', color: '#94a3b8',
  fontFamily: '"JetBrains Mono", monospace',
  margin: '64px 0 20px', paddingBottom: 12, borderBottom: '1px solid rgba(0,0,0,0.06)',
};

const ARTBOARD: CSSProperties = {
  background: '#ffffff', border: '1px solid rgba(0,0,0,0.06)',
  borderRadius: 14, overflow: 'hidden', minHeight: 560,
  boxShadow: '0 4px 24px -8px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.06)',
};

const ARTBOARD_TALL: CSSProperties = { ...ARTBOARD, minHeight: 620 };

const NAV_LINK: CSSProperties = {
  padding: '8px 14px', borderRadius: 7, fontSize: 13, fontWeight: 500,
  color: '#64748b', textDecoration: 'none', display: 'block',
};
const NAV_ACTIVE: CSSProperties = { ...NAV_LINK, background: 'rgba(5,150,105,0.1)', color: '#059669' };

export default function ComponentsPage() {
  return (
    <>
      <div style={{
        minHeight: '100vh', background: PAGE_BG, backgroundAttachment: 'fixed',
        fontFamily: '"Inter Tight", -apple-system, system-ui, sans-serif', color: '#1e293b',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '56px 32px 96px' }}>

          <header style={{ marginBottom: 56, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 32, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 320 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg,#34d399,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px -2px rgba(16,185,129,.5)' }}>
                  <svg viewBox="0 0 14 14" fill="none" width="16" height="16">
                    <path d="M2 7L7 2L12 7L7 12L2 7Z" fill="#020617" />
                    <circle cx="7" cy="7" r="1.6" fill="#020617" />
                  </svg>
                </div>
                <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', color: '#0f172a' }}>NexusOps</span>
                <Badge variant="success" size="sm" pulse>Live</Badge>
              </div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', color: '#059669', textTransform: 'uppercase', marginBottom: 14 }}>UI · Atomic Components</div>
              <h1 style={{ fontSize: 42, fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1.05, color: '#0f172a', margin: '0 0 6px' }}>
                The base layer. <span style={{ fontWeight: 300, color: '#64748b' }}>Glass, emerald, motion.</span>
              </h1>
              <p style={{ fontSize: 16, color: '#64748b', maxWidth: 640, lineHeight: 1.55, margin: 0 }}>
                Six load-bearing primitives — Button, Input, Badge, Select, Toast — and the composition that proves they earn their keep. Light glass surface, emerald accents, full keyboard support.
              </p>
            </div>
            <nav style={{ display: 'flex', gap: 4, padding: 4, background: 'rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 10 }}>
              <Link href="/library/components" style={NAV_ACTIVE}>Atoms</Link>
              <Link href="/library/molecules" style={NAV_LINK}>Molecules</Link>
            </nav>
          </header>

          <div style={SECTION_TITLE}>Primitives</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: 20 }}>
            <div style={ARTBOARD}><ButtonArtboard /></div>
            <div style={ARTBOARD}><InputArtboard /></div>
            <div style={ARTBOARD_TALL}><BadgeArtboard /></div>
          </div>

          <div style={SECTION_TITLE}>Advanced</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: 20 }}>
            <div style={ARTBOARD_TALL}><SelectArtboard /></div>
            <div style={ARTBOARD_TALL}><ToastArtboard /></div>
          </div>

          <div style={SECTION_TITLE}>In context</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(520px, 1fr))', gap: 20 }}>
            <div style={ARTBOARD_TALL}><ComposedArtboard /></div>
          </div>

        </div>
      </div>
      <ToastContainer />
    </>
  );
}
