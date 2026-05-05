import Link from 'next/link';
import type { CSSProperties } from 'react';

// ── Design tokens (light theme, mirrors components.tsx) ──────────
const C = {
  bg: '#f8fafc',
  text: '#1e293b',
  heading: '#0f172a',
  muted: '#64748b',
  subtle: '#94a3b8',
  border: 'rgba(0,0,0,0.06)',
  cardBg: '#ffffff',
  emerald: '#059669',
  emeraldLight: 'rgba(5,150,105,0.1)',
  emeraldDark: '#047857',
  cyan: '#0891b2',
  amber: '#d97706',
  red: '#dc2626',
  font: '"Inter Tight", -apple-system, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};

const PAGE_BG = `
  radial-gradient(ellipse at 0% 0%, rgba(5,150,105,.06), transparent 55%),
  radial-gradient(ellipse at 100% 60%, rgba(8,145,178,.04), transparent 50%),
  radial-gradient(ellipse at 40% 100%, rgba(5,150,105,.03), transparent 50%),
  ${C.bg}
`;

const card: CSSProperties = {
  background: C.cardBg,
  border: `1px solid ${C.border}`,
  borderRadius: 16,
  padding: 28,
  boxShadow: '0 4px 24px -8px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.05)',
};

const pill = (color: string, bg: string): CSSProperties => ({
  display: 'inline-flex', alignItems: 'center', gap: 6,
  padding: '4px 12px', borderRadius: 999,
  fontSize: 12, fontWeight: 600, letterSpacing: '0.01em',
  background: bg, color: color, fontFamily: C.font,
  border: `1px solid ${bg}`, whiteSpace: 'nowrap',
});

const divider: CSSProperties = {
  fontSize: 13, fontWeight: 600, letterSpacing: '0.14em',
  textTransform: 'uppercase', color: C.subtle,
  fontFamily: C.mono, margin: '72px 0 24px',
  paddingBottom: 14, borderBottom: `1px solid ${C.border}`,
};

// ── Inline SVG logo ──────────────────────────────────────────────
function NexusLogo({ size = 32 }: { size?: number }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: Math.round(size * 0.28),
      background: 'linear-gradient(135deg,#34d399,#06b6d4)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 4px 14px -2px rgba(16,185,129,.4)', flexShrink: 0,
    }}>
      <svg viewBox="0 0 14 14" fill="none" width={size * 0.5} height={size * 0.5}>
        <path d="M2 7L7 2L12 7L7 12L2 7Z" fill="#020617" />
        <circle cx="7" cy="7" r="1.6" fill="#020617" />
      </svg>
    </div>
  );
}

// ── KPI stat card ────────────────────────────────────────────────
function StatCard({ value, label, sub, color = C.emerald }: {
  value: string; label: string; sub?: string; color?: string;
}) {
  return (
    <div style={{ ...card, padding: 24 }}>
      <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.04em', color, fontFamily: C.font, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: 14, fontWeight: 600, color: C.heading, marginTop: 8, fontFamily: C.font }}>{label}</div>
      {sub && <div style={{ fontSize: 12, color: C.muted, marginTop: 4, fontFamily: C.font }}>{sub}</div>}
    </div>
  );
}

// ── Module feature card ──────────────────────────────────────────
function ModuleCard({ icon, label, title, description, tags, accent = C.emerald, accentBg = C.emeraldLight }: {
  icon: string; label: string; title: string; description: string;
  tags: string[]; accent?: string; accentBg?: string;
}) {
  return (
    <div style={{ ...card, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: accentBg, color: accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22, flexShrink: 0,
        }}>{icon}</div>
        <span style={{ ...pill(accent, accentBg), marginTop: 4 }}>{label}</span>
      </div>
      <div>
        <h3 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 600, color: C.heading, letterSpacing: '-0.015em', fontFamily: C.font }}>{title}</h3>
        <p style={{ margin: 0, fontSize: 14, color: C.muted, lineHeight: 1.65, fontFamily: C.font }}>{description}</p>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto', paddingTop: 4 }}>
        {tags.map(t => (
          <span key={t} style={{
            fontSize: 11, fontWeight: 500, padding: '3px 8px', borderRadius: 5,
            background: 'rgba(0,0,0,0.04)', color: C.muted, fontFamily: C.mono,
            border: `1px solid ${C.border}`,
          }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

// ── Tech stack chip ──────────────────────────────────────────────
function TechChip({ name, type }: { name: string; type: 'fe' | 'be' | 'test' | 'infra' }) {
  const colors = {
    fe:    { bg: 'rgba(5,150,105,.08)',   color: '#047857' },
    be:    { bg: 'rgba(8,145,178,.08)',   color: '#0369a1' },
    test:  { bg: 'rgba(124,58,237,.08)', color: '#6d28d9' },
    infra: { bg: 'rgba(180,83,9,.08)',   color: '#92400e' },
  };
  const c = colors[type];
  return (
    <span style={{
      fontSize: 12, fontWeight: 500, padding: '5px 11px', borderRadius: 7,
      background: c.bg, color: c.color, fontFamily: C.mono,
      border: `1px solid ${c.bg}`,
    }}>{name}</span>
  );
}

// ── Phase timeline card ──────────────────────────────────────────
function PhaseCard({ phase, title, description, status }: {
  phase: string; title: string; description: string; status: 'active' | 'upcoming';
}) {
  const isActive = status === 'active';
  return (
    <div style={{
      ...card, padding: 20,
      borderLeft: `3px solid ${isActive ? C.emerald : C.border}`,
      background: isActive ? 'rgba(5,150,105,0.02)' : C.cardBg,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <span style={{ ...pill(isActive ? C.emerald : C.subtle, isActive ? C.emeraldLight : 'rgba(0,0,0,0.04)') }}>
          {phase}
        </span>
        {isActive && (
          <span style={{ fontSize: 11, color: C.emerald, fontWeight: 600, fontFamily: C.mono }}>IN PROGRESS</span>
        )}
      </div>
      <div style={{ fontSize: 15, fontWeight: 600, color: C.heading, marginBottom: 4, fontFamily: C.font }}>{title}</div>
      <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, fontFamily: C.font }}>{description}</div>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div style={{
      minHeight: '100vh', background: PAGE_BG, backgroundAttachment: 'fixed',
      fontFamily: C.font, color: C.text,
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 32px 120px' }}>

        {/* ── Navigation ── */}
        <nav style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginBottom: 80, flexWrap: 'wrap', gap: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <NexusLogo size={32} />
            <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.02em', color: C.heading }}>NexusOps</span>
          </div>
          <div style={{ display: 'flex', gap: 4, padding: 4, background: 'rgba(0,0,0,0.03)', border: `1px solid ${C.border}`, borderRadius: 10 }}>
            <Link href="/" style={{ padding: '7px 14px', borderRadius: 7, fontSize: 13, fontWeight: 500, color: C.emerald, textDecoration: 'none', background: C.emeraldLight }}>Overview</Link>
            <Link href="/library" style={{ padding: '7px 14px', borderRadius: 7, fontSize: 13, fontWeight: 500, color: C.muted, textDecoration: 'none' }}>Library</Link>
            <Link href="/library/components" style={{ padding: '7px 14px', borderRadius: 7, fontSize: 13, fontWeight: 500, color: C.muted, textDecoration: 'none' }}>Atoms</Link>
          </div>
        </nav>

        {/* ── Hero ── */}
        <header style={{ marginBottom: 64, maxWidth: 800 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
            <span style={{ ...pill(C.emerald, C.emeraldLight) }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.emerald, display: 'inline-block' }} />
              Enterprise Logistics Platform
            </span>
            {/* <span style={{ ...pill('#0369a1', 'rgba(8,145,178,.08)') }}>PT. Maritime Nusantara Logistics</span> */}
            <span style={{ ...pill('#92400e', 'rgba(180,83,9,.08)') }}>Indonesian 3PL</span>
          </div>

          <h1 style={{
            fontSize: 56, fontWeight: 700, letterSpacing: '-0.035em',
            lineHeight: 1.02, color: C.heading, margin: '0 0 20px',
          }}>
            Logistics command,{' '}
            <span style={{ color: C.emerald }}>real-time.</span>
          </h1>

          <p style={{ fontSize: 18, color: C.muted, maxWidth: 620, lineHeight: 1.65, margin: '0 0 36px' }}>
            NexusOps is a full-stack enterprise logistics platform — vendor onboarding, live analytics, and virtualized data grids — built for 4,200 active vendors and 180,000 shipments per quarter.
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link href="/library/components" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '12px 22px', borderRadius: 10, fontSize: 14, fontWeight: 600,
              background: C.emerald, color: '#fff', textDecoration: 'none',
              boxShadow: '0 4px 14px -2px rgba(5,150,105,.35)',
            }}>
              Explore UI components
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
            </Link>
            <Link href="/library" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '12px 22px', borderRadius: 10, fontSize: 14, fontWeight: 600,
              background: C.cardBg, color: C.heading, textDecoration: 'none',
              border: `1px solid ${C.border}`,
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            }}>
              View library
            </Link>
          </div>
        </header>

        {/* ── KPI Stats ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 8 }}>
          <StatCard value="4,200" label="Active vendors" sub="Across Java & Sumatra" color={C.emerald} />
          <StatCard value="180K" label="Shipments / quarter" sub="12 warehouse locations" color="#0369a1" />
          <StatCard value="96.4%" label="SLA compliance" sub="Real-time monitoring" color={C.emerald} />
          <StatCard value="60 FPS" label="Grid scroll speed" sub="100K+ rows virtualized" color="#6d28d9" />
        </div>

        {/* ── Three Core Modules ── */}
        <div style={divider}>The three modules</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
          <ModuleCard
            icon="📋"
            label="Module 1"
            title="Vendor Onboarding"
            description="5-step compliance form with per-step Zod validation, optimistic sync that never blocks the user, localStorage persistence, and automatic rollback with toast notifications when the API fails."
            tags={['React Hook Form', 'Zod', 'TanStack Mutation', 'Optimistic sync']}
            accent={C.emerald}
            accentBg={C.emeraldLight}
          />
          <ModuleCard
            icon="📡"
            label="Module 2"
            title="Analytics Command Center"
            description="Live KPI cards driven by Socket.io WebSocket events. TanStack Query cache invalidates on vendor.created events. Activity feed with severity-coded alerts and a cache status widget showing Fresh → Stale → Fetching cycles."
            tags={['Socket.io', 'TanStack Query v5', 'Zustand', 'Recharts']}
            accent="#0369a1"
            accentBg="rgba(8,145,178,.1)"
          />
          <ModuleCard
            icon="🗄️"
            label="Module 3"
            title="Virtualized Data Grid"
            description="TanStack Virtual renders 100K+ rows at sustained 60 FPS with ~50 DOM nodes at any time. PostgreSQL cursor pagination, multi-field server-side filters, full-text search under 400ms, and URL-persisted filter state."
            tags={['TanStack Virtual', 'PostgreSQL cursors', 'URL state', 'CSV export']}
            accent="#6d28d9"
            accentBg="rgba(124,58,237,.08)"
          />
        </div>

        {/* ── Problem → Solution ── */}
        <div style={divider}>What this solves</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          {[
            {
              pain: 'Vendor onboarding takes 14 days with 23% rejection rate',
              fix: 'Multi-step form + Zod + optimistic sync — zero wait for the user',
              icon: '⚡',
            },
            {
              pain: 'Analytics dashboards refresh every 15 minutes — 3 SLA breaches per week',
              fix: 'Socket.io real-time events + TanStack Query cache — sub-1s data freshness',
              icon: '📊',
            },
            {
              pain: 'CSV export crashes Excel for 100K-row audit queries',
              fix: 'TanStack Virtual renders any dataset at 60 FPS without pagination wait',
              icon: '📁',
            },
            {
              pain: 'Alerts delivered only by email — missed SLA breach events',
              fix: 'WebSocket event stream with severity-coded activity feed, live in the browser',
              icon: '🔔',
            },
          ].map(({ pain, fix, icon }) => (
            <div key={pain} style={{ ...card, padding: 22 }}>
              <div style={{ fontSize: 20, marginBottom: 10 }}>{icon}</div>
              <div style={{ fontSize: 12, color: '#dc2626', fontWeight: 500, marginBottom: 8, fontFamily: C.font, lineHeight: 1.5 }}>
                ✗ &nbsp;{pain}
              </div>
              <div style={{ fontSize: 12, color: C.emeraldDark, fontWeight: 500, fontFamily: C.font, lineHeight: 1.5 }}>
                ✓ &nbsp;{fix}
              </div>
            </div>
          ))}
        </div>

        {/* ── Tech Stack ── */}
        <div style={divider}>Technology stack</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          {[
            {
              layer: 'Frontend',
              note: 'Next.js App Router · TypeScript strict',
              techs: [
                { name: 'Next.js 16', type: 'fe' as const },
                { name: 'TypeScript 5', type: 'fe' as const },
                { name: 'TanStack Query v5', type: 'fe' as const },
                { name: 'Zustand', type: 'fe' as const },
                { name: 'React Hook Form', type: 'fe' as const },
                { name: 'Zod', type: 'fe' as const },
                { name: 'TanStack Virtual', type: 'fe' as const },
                { name: 'Framer Motion', type: 'fe' as const },
              ],
            },
            {
              layer: 'Backend',
              note: 'Node.js 20 LTS · PostgreSQL 16',
              techs: [
                { name: 'Express.js', type: 'be' as const },
                { name: 'PostgreSQL 16', type: 'be' as const },
                { name: 'Prisma ORM', type: 'be' as const },
                { name: 'Socket.io', type: 'be' as const },
                { name: 'Docker Compose', type: 'be' as const },
                { name: 'JWT auth', type: 'be' as const },
              ],
            },
            {
              layer: 'Testing',
              note: 'Unit → Integration → E2E pyramid',
              techs: [
                { name: 'Vitest', type: 'test' as const },
                { name: 'React Testing Library', type: 'test' as const },
                { name: 'MSW', type: 'test' as const },
                { name: 'Supertest', type: 'test' as const },
                { name: 'Playwright', type: 'test' as const },
              ],
            },
            {
              layer: 'Infrastructure',
              note: 'CI/CD · Vercel · Railway',
              techs: [
                { name: 'GitHub Actions', type: 'infra' as const },
                { name: 'Vercel', type: 'infra' as const },
                { name: 'Railway', type: 'infra' as const },
                { name: 'Docker', type: 'infra' as const },
              ],
            },
          ].map(({ layer, note, techs }) => (
            <div key={layer} style={{ ...card, padding: 24 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: C.heading, marginBottom: 4, fontFamily: C.font }}>{layer}</div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 16, fontFamily: C.mono }}>{note}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {techs.map(({ name, type }) => <TechChip key={name} name={name} type={type} />)}
              </div>
            </div>
          ))}
        </div>

        {/* ── Build phases ── */}
        <div style={divider}>Build phases</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
          <PhaseCard phase="Phase A" title="Frontend with mock data" description="Design system, all UI components, real-time dashboard with mock Socket.io, 5-step onboarding, virtualized data grid. Deploys to Vercel." status="active" />
          <PhaseCard phase="Phase B" title="Real backend" description="Docker Compose, PostgreSQL 16, Prisma schema, 100K seed, Express REST API, Socket.io from real DB writes, auth and rate limiting." status="upcoming" />
          <PhaseCard phase="Phase C" title="Wire frontend to backend" description="Typed API client, replace mock data, real Socket.io client replaces setInterval, full-stack health check." status="upcoming" />
          <PhaseCard phase="Phase D" title="CI/CD + deployment" description="GitHub Actions pipeline, multi-stage Docker build, Railway (backend) + Vercel (frontend) production deploy, security checklist." status="upcoming" />
          <PhaseCard phase="Phase E" title="QA testing" description="Vitest unit + integration, MSW handlers, Playwright E2E for 3 critical user journeys, 70% coverage gates in CI." status="upcoming" />
        </div>

        {/* ── Footer ── */}
        <footer style={{
          marginTop: 96, paddingTop: 32, borderTop: `1px solid ${C.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <NexusLogo size={24} />
            <span style={{ fontSize: 14, fontWeight: 600, color: C.heading }}>NexusOps</span>
            <span style={{ fontSize: 13, color: C.muted }}>— Enterprise Logistics Command Platform</span>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <span style={{ ...pill('#047857', 'rgba(5,150,105,.08)'), fontSize: 11 }}>Phase A · Active</span>
            <span style={{ ...pill(C.muted, 'rgba(0,0,0,0.04)'), fontSize: 11 }}>v3.0 · May 2026</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
