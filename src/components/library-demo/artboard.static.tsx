import { type ReactNode, type CSSProperties } from 'react';

export const FONT: CSSProperties['fontFamily'] = '"Inter Tight", -apple-system, system-ui, sans-serif';
export const MONO: CSSProperties['fontFamily'] = '"JetBrains Mono", ui-monospace, monospace';

export function Frame({ children, padding = 32 }: { children: ReactNode; padding?: number }) {
  return (
    <div style={{ width: '100%', height: '100%', background: '#f8fafc', padding, boxSizing: 'border-box', fontFamily: FONT, overflow: 'hidden', position: 'relative' }}>
      {children}
    </div>
  );
}

export function SectionLabel({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.12em', color: '#64748b', textTransform: 'uppercase', fontFamily: MONO }}>{children}</div>
      {sub && <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

export function Row({ children, gap = 12, wrap = true, align = 'center' }: { children: ReactNode; gap?: number; wrap?: boolean; align?: string }) {
  return <div style={{ display: 'flex', flexWrap: wrap ? 'wrap' : 'nowrap', gap, alignItems: align }}>{children}</div>;
}

export function Stack({ children, gap = 16 }: { children: ReactNode; gap?: number }) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap }}>{children}</div>;
}

export function SubLabel({ children }: { children: ReactNode }) {
  return <div style={{ fontSize: 11, color: '#94a3b8', fontFamily: MONO, marginBottom: 10 }}>{children}</div>;
}
