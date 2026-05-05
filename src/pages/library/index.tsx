import Link from 'next/link';

const PAGE_BG = `
  radial-gradient(ellipse at 0% 0%, rgba(5,150,105,.05), transparent 50%),
  radial-gradient(ellipse at 100% 100%, rgba(8,145,178,.04), transparent 50%),
  #f8fafc
`;

const NAV_LINK: React.CSSProperties = {
  padding: '8px 14px', borderRadius: 7, fontSize: 13, fontWeight: 500,
  color: '#64748b', textDecoration: 'none', display: 'block',
};
const NAV_ACTIVE: React.CSSProperties = {
  ...NAV_LINK,
  background: 'rgba(5,150,105,0.1)', color: '#059669',
};

export default function LibraryIndex() {
  return (
    <div style={{
      minHeight: '100vh', background: PAGE_BG, backgroundAttachment: 'fixed',
      fontFamily: '"Inter Tight", -apple-system, system-ui, sans-serif', color: '#1e293b',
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
              <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', color: '#0f172a' }}>NexusOps</span>
            </div>

            <div style={{
              fontFamily: '"JetBrains Mono", monospace', fontSize: 11, fontWeight: 600,
              letterSpacing: '0.18em', color: '#059669', textTransform: 'uppercase', marginBottom: 14,
            }}>Library</div>

            <h1 style={{
              fontSize: 42, fontWeight: 600, letterSpacing: '-0.025em',
              lineHeight: 1.05, color: '#0f172a', margin: '0 0 6px',
            }}>
              NexusOps library.{' '}
              <span style={{ fontWeight: 300, color: '#64748b' }}>Atomic components.</span>
            </h1>

            <p style={{ fontSize: 16, color: '#64748b', maxWidth: 640, lineHeight: 1.55, margin: 0 }}>
              A single library page for NexusOps UI examples. Open the component demo to explore the atomic building blocks.
            </p>
          </div>

          <nav style={{
            display: 'flex', gap: 4, padding: 4,
            background: 'rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.06)',
            borderRadius: 10,
          }}>
            <Link href="/library" style={NAV_ACTIVE}>Library</Link>
            <Link href="/library/components" style={NAV_LINK}>Components</Link>
          </nav>
        </header>

        <div style={{
          fontSize: 13, fontWeight: 600, letterSpacing: '0.14em',
          textTransform: 'uppercase', color: '#94a3b8',
          fontFamily: '"JetBrains Mono", monospace',
          margin: '0 0 20px', paddingBottom: 12, borderBottom: '1px solid rgba(0,0,0,0.06)',
        }}>Browse the library</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
          <div style={{
            background: '#ffffff', border: '1px solid rgba(0,0,0,0.06)',
            borderRadius: 18, padding: 28, minHeight: 220,
            boxShadow: '0 4px 24px -8px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.06)',
          }}>
            <h2 style={{ margin: '0 0 12px', fontSize: 20, color: '#0f172a' }}>Atomic components</h2>
            <p style={{ margin: 0, color: '#64748b', lineHeight: 1.7 }}>
              Inspect NexusOps core primitives like Button, Input, Badge, Select, Toast, and glass-inspired surfaces. This page shows the base component library.
            </p>
            <Link href="/library/components" style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              marginTop: 24, padding: '12px 18px', borderRadius: 999,
              background: 'rgba(5,150,105,.1)', color: '#059669', fontWeight: 600, textDecoration: 'none',
            }}>Open components</Link>
          </div>

        </div>

      </div>
    </div>
  );
}
