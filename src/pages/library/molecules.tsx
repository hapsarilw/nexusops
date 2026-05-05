import { useState, useEffect, type ReactNode, type CSSProperties } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Stepper } from '@/components/ui/Stepper';
import { MetricCard } from '@/components/ui/MetricCard';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { Skeleton } from '@/components/ui/Skeleton';

// ─── Design tokens ────────────────────────────────────────────
const NX = {
  slate950: '#f8fafc', slate900: '#f1f5f9', slate800: '#e2e8f0',
  slate700: '#e2e8f0', slate500: '#64748b', slate400: '#475569',
  slate300: '#334155', slate200: '#1e293b', slate100: '#0f172a',
  emerald500: '#059669', emerald400: '#10b981', emerald300: '#34d399',
  cyan500: '#0891b2',
  glassBg: 'rgba(255,255,255,0.85)', glassBorder: 'rgba(0,0,0,0.06)',
  font: '"Inter Tight", -apple-system, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};

// ─── Artboard atom helpers ────────────────────────────────────
function ArtboardBtn({
  children, onClick, variant = 'ghost', size = 'sm', disabled = false,
}: {
  children: ReactNode; onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost'; size?: 'sm' | 'md'; disabled?: boolean;
}) {
  const [hover, setHover] = useState(false);
  const h = size === 'sm' ? 32 : 40;
  const px = size === 'sm' ? 12 : 16;
  const fs = size === 'sm' ? 13 : 14;
  const radius = size === 'sm' ? 8 : 10;
  let bg = 'transparent', bgH = 'rgba(0,0,0,.06)', color = NX.slate200, border = 'transparent';
  if (variant === 'primary') {
    bg = NX.emerald500; bgH = NX.emerald400; color = '#fff'; border = 'transparent';
  } else if (variant === 'secondary') {
    bg = NX.slate700; bgH = NX.slate500; color = NX.slate100; border = 'rgba(255,255,255,.06)';
  }
  return (
    <button onClick={onClick} disabled={disabled}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        height: h, padding: `0 ${px}px`, fontSize: fs, fontWeight: 500,
        fontFamily: NX.font, display: 'inline-flex', alignItems: 'center', gap: 6,
        background: hover && !disabled ? bgH : bg, color, border: `1px solid ${border}`,
        borderRadius: radius, cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1, whiteSpace: 'nowrap' as const, userSelect: 'none' as const,
        transition: 'background-color 150ms',
      }}>
      {children}
    </button>
  );
}

function ArtboardBadge({ variant = 'neutral', pulse = false, children }: {
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral'; pulse?: boolean; children: ReactNode;
}) {
  const map = {
    success: { fg: '#047857',    dot: NX.emerald500, bg: 'rgba(5,150,105,.1)' },
    warning: { fg: '#d97706',    dot: '#f59e0b',     bg: 'rgba(245,158,11,.1)' },
    danger:  { fg: '#dc2626',    dot: '#ef4444',     bg: 'rgba(239,68,68,.1)' },
    info:    { fg: '#0891b2',    dot: NX.cyan500,    bg: 'rgba(8,145,178,.1)' },
    neutral: { fg: NX.slate300,  dot: NX.slate400,   bg: 'rgba(100,116,139,.1)' },
  };
  const v = map[variant];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6, height: 20, padding: '0 8px',
      fontSize: 11, fontWeight: 500, fontFamily: NX.font, color: v.fg,
      background: v.bg, border: `1px solid ${v.bg}`, borderRadius: 5, whiteSpace: 'nowrap' as const,
    }}>
      {pulse && (
        <span style={{ position: 'relative', width: 5, height: 5 }}>
          <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: v.dot, animation: 'nx-pulse-dot 1.6s ease-in-out infinite' }} />
        </span>
      )}
      {children}
    </span>
  );
}

// ─── Artboard frame ───────────────────────────────────────────
function MFrame({ children, padding = 28 }: { children: ReactNode; padding?: number }) {
  return (
    <div style={{
      width: '100%', height: '100%', background: NX.slate950, padding,
      boxSizing: 'border-box', fontFamily: NX.font, color: NX.slate200,
      overflow: 'hidden', position: 'relative',
    }}>{children}</div>
  );
}

function MLabel({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.12em', color: NX.slate500, textTransform: 'uppercase', fontFamily: NX.mono }}>{children}</div>
      {sub && <div style={{ fontSize: 12, color: NX.slate400, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function Stack({ children, gap = 16 }: { children: ReactNode; gap?: number }) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap }}>{children}</div>;
}

// ─── Artboards ────────────────────────────────────────────────
function CardArtboard() {
  return (
    <MFrame>
      <MLabel sub="Glass + solid · header / body / footer slots">Card</MLabel>
      <Stack gap={16}>
        <Card variant="glass" title="Glass surface" subtitle="bg-white/[0.03] · backdrop-blur-xl"
          headerAction={<ArtboardBadge variant="success" pulse>Live</ArtboardBadge>}
          footer={
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <ArtboardBtn variant="ghost" size="sm">Cancel</ArtboardBtn>
              <ArtboardBtn variant="primary" size="sm">Save</ArtboardBtn>
            </div>
          }>
          <div style={{ fontSize: 13, color: NX.slate400, lineHeight: 1.55 }}>
            Translucent surface for floating panels. Sits over the dark background and lets the radial gradients show through subtly.
          </div>
        </Card>
        
      </Stack>
    </MFrame>
  );
}

function StepperArtboard() {
  const [step, setStep] = useState(2);
  const [done, setDone] = useState([0, 1]);
  const steps = [
    { label: 'Connect',   description: 'GitHub repo' },
    { label: 'Configure', description: 'Build settings' },
    { label: 'Deploy',    description: 'Choose region' },
    { label: 'Verify',    description: 'Health checks' },
  ];
  const advance = () => {
    if (step >= steps.length - 1) return;
    setDone(d => Array.from(new Set([...d, step])));
    setStep(step + 1);
  };
  const reset = () => { setStep(0); setDone([]); };
  return (
    <MFrame>
      <MLabel sub="Pulsing active ring · animated connectors">Stepper</MLabel>
      <Card variant="glass" padding="lg">
        <div style={{ marginBottom: 28 }}>
          <Stepper steps={steps} currentStep={step} completedSteps={done}
            onStepClick={i => { if (i <= Math.max(...done, 0) + 1) setStep(i); }} />
        </div>
        <div style={{ padding: 16, background: 'rgba(0,0,0,0.03)', borderRadius: 10, border: `1px solid ${NX.glassBorder}`, fontSize: 13, color: NX.slate400, marginBottom: 16 }}>
          Currently on <strong style={{ color: NX.slate100 }}>{steps[step].label}</strong> — {steps[step].description}.
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <ArtboardBtn variant="ghost" size="sm" onClick={reset}>Reset</ArtboardBtn>
          <ArtboardBtn variant="primary" size="sm" onClick={advance} disabled={step >= steps.length - 1}>
            {step >= steps.length - 1 ? 'Complete' : 'Continue'}
          </ArtboardBtn>
        </div>
      </Card>
    </MFrame>
  );
}

function MetricCardArtboard() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick(x => x + 1), 3000);
    return () => clearInterval(t);
  }, []);
  const wobble = (n: number, amp: number) => Math.round(n + (Math.sin(tick * 0.7) * amp));
  const spark1 = [12, 18, 14, 22, 19, 28, 26, 32, 30, 38, 42];
  const spark2 = [4.8, 4.2, 4.6, 3.9, 3.5, 3.2, 2.9, 3.1, 2.8, 2.4, 2.1];
  const spark3 = [82, 84, 81, 86, 88, 85, 89, 91, 90, 93, 95];
  return (
    <MFrame>
      <MLabel sub="Animated count-up · sparklines · trend arrows">MetricCard</MLabel>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
        <MetricCard label="Deployments" value={wobble(1284, 4)} previousValue={1142} format="number" sparklineData={spark1} />
        <MetricCard label="Avg build time" value={2.1} previousValue={3.4} format="hours" sparklineData={spark2} />
        <MetricCard label="Uptime" value={99.5} previousValue={99.1} format="percent" sparklineData={spark3} />
        <MetricCard label="MRR" value={48720} previousValue={44200} format="currency" sparklineData={[40,42,41,44,43,46,45,48,47,49,48.7]} />
        <MetricCard label="Loading…" value={0} previousValue={0} format="number" sparklineData={[]} isLoading />
        <MetricCard label="Errors / day" value={3} previousValue={11} format="number" sparklineData={[14,12,11,9,7,8,5,4,5,3,3]} />
      </div>
    </MFrame>
  );
}

function StatusArtboard() {
  const states = ['fresh', 'connected', 'stale', 'fetching', 'reconnecting', 'inactive', 'error', 'disconnected'] as const;
  const services: [string, typeof states[number]][] = [
    ['api.nexusops.io',     'connected'],
    ['worker-eu-west-1',   'fetching'],
    ['queue.nexusops.io',  'stale'],
    ['analytics-pipeline', 'reconnecting'],
    ['edge-cache-asia',    'disconnected'],
    ['legacy-importer',    'inactive'],
  ];
  return (
    <MFrame>
      <MLabel sub="8 states · pulse for active states">StatusIndicator</MLabel>
      <Card variant="glass" padding="lg">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '12px 20px' }}>
          {states.map(s => <StatusIndicator key={s} state={s} />)}
        </div>
      </Card>
      <div style={{ height: 18 }} />
      <MLabel sub="In a service list">In context</MLabel>
      <Card variant="glass" padding="md">
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {services.map(([name, state], i) => (
            <div key={name} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '10px 4px',
              borderBottom: i < services.length - 1 ? `1px solid ${NX.slate800}` : 'none',
            }}>
              <span style={{ fontFamily: NX.mono, fontSize: 12.5, color: NX.slate300 }}>{name}</span>
              <StatusIndicator state={state} size="sm" />
            </div>
          ))}
        </div>
      </Card>
    </MFrame>
  );
}

function SkeletonArtboard() {
  return (
    <MFrame>
      <MLabel sub="Shimmering placeholders · 4 variants">Skeleton</MLabel>
      <Stack gap={20}>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>TEXT · 3 lines</div>
          <Card variant="glass" padding="md"><Skeleton variant="text" lines={3} /></Card>
        </div>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>CIRCLE + TEXT · user row</div>
          <Card variant="glass" padding="md">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <Skeleton variant="circle" width={44} />
              <div style={{ flex: 1 }}><Skeleton variant="text" lines={2} /></div>
            </div>
          </Card>
        </div>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>RECT · image placeholder</div>
          <Skeleton variant="rect" height={88} />
        </div>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>CARD · full skeleton card</div>
          <Skeleton variant="card" height={120} />
        </div>
      </Stack>
    </MFrame>
  );
}

function DashboardArtboard() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState([0]);
  const steps = [{ label: 'Setup' }, { label: 'Build' }, { label: 'Deploy' }, { label: 'Verify' }];
  return (
    <MFrame>
      <MLabel sub="Molecules composed into a dashboard view">Composition</MLabel>
      <Stack gap={14}>
        <Card variant="glass" title="Build pipeline" subtitle="acme-prod · main · #4821"
          headerAction={<StatusIndicator state="fetching" size="sm" />}
          padding="lg">
          <Stepper steps={steps} currentStep={step} completedSteps={done}
            onStepClick={i => { if (i <= Math.max(...done, -1) + 1) setStep(i); }} />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24, gap: 10 }}>
            <ArtboardBtn variant="ghost" size="sm" onClick={() => { setStep(0); setDone([]); }}>Reset</ArtboardBtn>
            <ArtboardBtn variant="primary" size="sm" onClick={() => {
              setDone(d => [...new Set([...d, step])]);
              setStep(Math.min(steps.length - 1, step + 1));
            }}>Advance</ArtboardBtn>
          </div>
        </Card>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
          <MetricCard label="Deployments today" value={42} previousValue={31} format="number" sparklineData={[18,22,19,28,26,32,38,36,40,42]} />
          <MetricCard label="P95 latency" value={1.2} previousValue={1.8} format="hours" sparklineData={[2.1,1.9,1.7,1.6,1.5,1.4,1.3,1.2,1.2,1.2]} />
        </div>
      </Stack>
    </MFrame>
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

const ARTBOARD_TALL: CSSProperties = { ...ARTBOARD, minHeight: 680 };

const NAV_LINK: CSSProperties = {
  padding: '8px 14px', borderRadius: 7, fontSize: 13, fontWeight: 500,
  color: '#64748b', textDecoration: 'none', display: 'block',
};
const NAV_ACTIVE: CSSProperties = { ...NAV_LINK, background: 'rgba(5,150,105,0.1)', color: '#059669' };

export default function MoleculesPage() {
  return (
    <>
      <style>{`
        .mol-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
          gap: 20px;
        }
        @media (max-width: 500px) {
          .mol-grid { grid-template-columns: 1fr; }
          .mol-outer { padding-left: 16px !important; padding-right: 16px !important; padding-top: 32px !important; }
          .mol-header { flex-direction: column !important; }
        }
        @media (max-width: 768px) {
          .mol-outer { padding-left: 20px !important; padding-right: 20px !important; }
        }
      `}</style>
      <div style={{
        minHeight: '100vh', background: PAGE_BG, backgroundAttachment: 'fixed',
        fontFamily: '"Inter Tight", -apple-system, system-ui, sans-serif', color: '#1e293b',
        overflowX: 'hidden',
      }}>
        <div className="mol-outer" style={{ maxWidth: 1280, margin: '0 auto', padding: '56px 32px 96px' }}>

          <header className="mol-header" style={{ marginBottom: 56, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 32, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 280 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg,#34d399,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px -2px rgba(16,185,129,.5)' }}>
                  <svg viewBox="0 0 14 14" fill="none" width="16" height="16">
                    <path d="M2 7L7 2L12 7L7 12L2 7Z" fill="#020617" />
                    <circle cx="7" cy="7" r="1.6" fill="#020617" />
                  </svg>
                </div>
                <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', color: '#0f172a' }}>NexusOps</span>
              </div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', color: '#059669', textTransform: 'uppercase', marginBottom: 14 }}>UI · Molecules</div>
              <h1 style={{ fontSize: 42, fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1.05, color: '#0f172a', margin: '0 0 6px' }}>
                Composed primitives. <span style={{ fontWeight: 300, color: '#64748b' }}>The next layer up.</span>
              </h1>
              <p style={{ fontSize: 16, color: '#64748b', maxWidth: 640, lineHeight: 1.55, margin: 0 }}>
                Five molecules built on the atom layer — Card, Stepper, MetricCard, StatusIndicator, Skeleton. Each one wraps multiple atoms with state, animation, and opinionated layout.
              </p>
            </div>
            <nav style={{ display: 'flex', gap: 4, padding: 4, background: 'rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 10, alignSelf: 'flex-start' }}>
              <Link href="/library/components" style={NAV_LINK}>Atoms</Link>
              <Link href="/library/molecules" style={NAV_ACTIVE}>Molecules</Link>
            </nav>
          </header>

          <div style={SECTION_TITLE}>Surfaces &amp; Status</div>
          <div className="mol-grid">
            <Card style={ARTBOARD_TALL}><CardArtboard /></Card>
            <div style={ARTBOARD_TALL}><StatusArtboard /></div>
          </div>

          <div style={SECTION_TITLE}>Flow &amp; Data</div>
          <div className="mol-grid">
            <div style={ARTBOARD}><StepperArtboard /></div>
            <div style={ARTBOARD_TALL}><MetricCardArtboard /></div>
          </div>

          <div style={SECTION_TITLE}>Loading states</div>
          <div className="mol-grid">
            <div style={ARTBOARD_TALL}><SkeletonArtboard /></div>
            <div style={ARTBOARD_TALL}><DashboardArtboard /></div>
          </div>

        </div>
      </div>
    </>
  );
}
