import Link from 'next/link';

const PAGE_BG = `
  radial-gradient(ellipse at 0% 0%, rgba(16,185,129,.08), transparent 50%),
  radial-gradient(ellipse at 100% 100%, rgba(6,182,212,.06), transparent 50%),
  #0b1220
`;

const NAV_LINK: React.CSSProperties = {
  padding: '8px 14px', borderRadius: 7, fontSize: 13, fontWeight: 500,
  color: '#94a3b8', textDecoration: 'none', display: 'block',
};
const NAV_ACTIVE: React.CSSProperties = {
  ...NAV_LINK,
  background: 'rgba(16,185,129,0.15)', color: '#34d399',
};

export default function LibraryIndex() {
  return (
    <div style={{
      minHeight: '100vh', background: PAGE_BG, backgroundAttachment: 'fixed',
      fontFamily: '"Inter Tight", -apple-system, system-ui, sans-serif', color: '#e2e8f0',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '56px 32px 96px' }}>

        <header style={{
          marginBottom: 56, display: 'flex', alignItems: 'flex-start',
          justifyContent: 'space-between', gap: 32, flexWrap: 'wrap',
        }}>
          <div style={{ flex: 1, minWidth: 320 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 9,
                background: 'linear-gradient(135deg,#34d399,#06b6d4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 14px -2px rgba(16,185,129,.5)',
              }}>
                <svg viewBox="0 0 14 14" fill="none" width="16" height="16">
                  <path d="M2 7L7 2L12 7L7 12L2 7Z" fill="#020617" />
                  <circle cx="7" cy="7" r="1.6" fill="#020617" />
                </svg>
              </div>
              <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', color: '#f1f5f9' }}>NexusOps</span>
            </div>

            <div style={{
              fontFamily: '"JetBrains Mono", monospace', fontSize: 11, fontWeight: 600,
              letterSpacing: '0.18em', color: '#34d399', textTransform: 'uppercase', marginBottom: 14,
            }}>Library</div>

            <h1 style={{
              fontSize: 42, fontWeight: 600, letterSpacing: '-0.025em',
              lineHeight: 1.05, color: '#f1f5f9', margin: '0 0 6px',
            }}>
              NexusOps library.{' '}
              <span style={{ fontWeight: 300, color: '#94a3b8' }}>Atoms + molecules.</span>
            </h1>

            <p style={{ fontSize: 16, color: '#94a3b8', maxWidth: 640, lineHeight: 1.55, margin: 0 }}>
              A single library page for NexusOps UI examples. Open the component and molecule demos to explore the atomic building blocks and composed interface patterns.
            </p>
          </div>

          <nav style={{
            display: 'flex', gap: 4, padding: 4,
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 10,
          }}>
            <Link href="/library" style={NAV_ACTIVE}>Library</Link>
            <Link href="/library/components" style={NAV_LINK}>Components</Link>
            <Link href="/library/molecules" style={NAV_LINK}>Molecules</Link>
          </nav>
        </header>

        <div style={{
          fontSize: 13, fontWeight: 600, letterSpacing: '0.14em',
          textTransform: 'uppercase', color: '#64748b',
          fontFamily: '"JetBrains Mono", monospace',
          margin: '0 0 20px', paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>Browse the library</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
          <div style={{
            background: '#020617', border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 18, padding: 28, minHeight: 220,
            boxShadow: '0 16px 48px -24px rgba(0,0,0,0.8)',
          }}>
            <h2 style={{ margin: '0 0 12px', fontSize: 20, color: '#f8fafc' }}>Atomic components</h2>
            <p style={{ margin: 0, color: '#94a3b8', lineHeight: 1.7 }}>
              Inspect NexusOps core primitives like Button, Input, Badge, Select, Toast, and glass-inspired surfaces. This page shows the base component library.
            </p>
            <Link href="/library/components" style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              marginTop: 24, padding: '12px 18px', borderRadius: 999,
              background: 'rgba(52,211,153,.15)', color: '#34d399', fontWeight: 600, textDecoration: 'none',
            }}>Open components</Link>
          </div>

          <div style={{
            background: '#020617', border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 18, padding: 28, minHeight: 220,
            boxShadow: '0 16px 48px -24px rgba(0,0,0,0.8)',
          }}>
            <h2 style={{ margin: '0 0 12px', fontSize: 20, color: '#f8fafc' }}>Molecule compositions</h2>
            <p style={{ margin: 0, color: '#94a3b8', lineHeight: 1.7 }}>
              Explore composed UI patterns built from the atom layer: cards, steppers, status indicators, skeleton screens, and dashboard states.
            </p>
            <Link href="/library/molecules" style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              marginTop: 24, padding: '12px 18px', borderRadius: 999,
              background: 'rgba(52,211,153,.15)', color: '#34d399', fontWeight: 600, textDecoration: 'none',
            }}>Open molecules</Link>
          </div>
        </div>

      </div>
    </div>
  );
}
