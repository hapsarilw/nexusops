// Molecule artboards — showcase Card, Stepper, MetricCard, StatusIndicator, Skeleton

function MFrame({ children, padding = 28 }) {
  return (
    <div style={{
      width: '100%', height: '100%', background: NX.slate950, padding,
      boxSizing: 'border-box', fontFamily: NX.font, color: NX.slate200,
      overflow: 'auto', position: 'relative',
    }}>{children}</div>
  );
}

function MLabel({ children, sub }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{
        fontSize: 10.5, fontWeight: 600, letterSpacing: '0.12em',
        color: NX.slate500, textTransform: 'uppercase', fontFamily: NX.mono,
      }}>{children}</div>
      {sub && <div style={{ fontSize: 12, color: NX.slate400, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Card artboard
// ─────────────────────────────────────────────────────────────
function CardArtboard() {
  return (
    <MFrame>
      <MLabel sub="Glass + solid · header / body / footer slots">Card</MLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Card variant="glass" title="Glass surface" subtitle="bg-white/[0.03] · backdrop-blur-xl"
          headerAction={<Badge variant="success" size="sm" pulse>Live</Badge>}
          footer={<div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <Button variant="ghost" size="sm">Cancel</Button>
            <Button variant="primary" size="sm">Save</Button>
          </div>}>
          <div style={{ fontSize: 13, color: NX.slate400, lineHeight: 1.55 }}>
            Translucent surface for floating panels. Sits over the dark background and lets the radial gradients show through subtly.
          </div>
        </Card>
        <Card variant="solid" title="Solid surface" subtitle="bg-slate-900 · solid border">
          <div style={{ fontSize: 13, color: NX.slate400, lineHeight: 1.55 }}>
            Opaque variant for nested content where you don't want the blur stacking up.
          </div>
        </Card>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Card variant="glass" padding="sm">
            <div style={{ fontSize: 12, color: NX.slate500, marginBottom: 4 }}>padding="sm"</div>
            <div style={{ fontSize: 14, color: NX.slate200 }}>14px</div>
          </Card>
          <Card variant="glass" padding="lg">
            <div style={{ fontSize: 12, color: NX.slate500, marginBottom: 4 }}>padding="lg"</div>
            <div style={{ fontSize: 14, color: NX.slate200 }}>28px</div>
          </Card>
        </div>
      </div>
    </MFrame>
  );
}

// ─────────────────────────────────────────────────────────────
// Stepper artboard
// ─────────────────────────────────────────────────────────────
function StepperArtboard() {
  const [step, setStep] = useState(2);
  const [done, setDone] = useState([0, 1]);
  const steps = [
    { label: 'Connect', description: 'GitHub repo' },
    { label: 'Configure', description: 'Build settings' },
    { label: 'Deploy', description: 'Choose region' },
    { label: 'Verify', description: 'Health checks' },
  ];
  const advance = () => {
    if (step >= steps.length - 1) return;
    setDone((d) => Array.from(new Set([...d, step])));
    setStep(step + 1);
  };
  const reset = () => { setStep(0); setDone([]); };
  return (
    <MFrame>
      <MLabel sub="Pulsing active ring · animated connectors">Stepper</MLabel>
      <Card variant="glass" padding="lg">
        <div style={{ marginBottom: 28 }}>
          <Stepper steps={steps} currentStep={step} completedSteps={done}
            onStepClick={(i) => i <= Math.max(...done, 0) + 1 && setStep(i)} />
        </div>
        <div style={{
          padding: 16, background: 'rgba(255,255,255,0.02)',
          borderRadius: 10, border: `1px solid ${NX.glassBorder}`,
          fontSize: 13, color: NX.slate400, marginBottom: 16,
        }}>
          Currently on <strong style={{ color: NX.slate100 }}>{steps[step].label}</strong> — {steps[step].description}.
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <Button variant="ghost" size="sm" onClick={reset}>Reset</Button>
          <Button variant="primary" size="sm" onClick={advance}
            disabled={step >= steps.length - 1}
            rightIcon={<Icon d={ICONS.arrowRight} size={14} />}>
            {step >= steps.length - 1 ? 'Complete' : 'Continue'}
          </Button>
        </div>
      </Card>
    </MFrame>
  );
}

// ─────────────────────────────────────────────────────────────
// MetricCard artboard
// ─────────────────────────────────────────────────────────────
function MetricCardArtboard() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 3000);
    return () => clearInterval(t);
  }, []);
  // Simulate slight wobble
  const wobble = (n, amp) => n + (Math.sin(tick * 0.7) * amp);
  const spark1 = [12, 18, 14, 22, 19, 28, 26, 32, 30, 38, 42];
  const spark2 = [4.8, 4.2, 4.6, 3.9, 3.5, 3.2, 2.9, 3.1, 2.8, 2.4, 2.1];
  const spark3 = [82, 84, 81, 86, 88, 85, 89, 91, 90, 93, 95];
  return (
    <MFrame>
      <MLabel sub="Animated count-up · sparklines · trend arrows">MetricCard</MLabel>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <MetricCard label="Deployments" value={Math.round(wobble(1284, 4))} previousValue={1142}
          format="number" sparklineData={spark1} />
        <MetricCard label="Avg build time" value={2.1 + Math.sin(tick) * 0.05} previousValue={3.4}
          format="hours" sparklineData={spark2} />
        <MetricCard label="Uptime" value={99.5 + Math.sin(tick * 0.3) * 0.05} previousValue={99.1}
          format="percent" sparklineData={spark3} />
        <MetricCard label="MRR" value={48720} previousValue={44200}
          format="currency" sparklineData={[40,42,41,44,43,46,45,48,47,49,48.7]} />
        <MetricCard label="Loading…" isLoading />
        <MetricCard label="Errors / day" value={3} previousValue={11}
          format="number" sparklineData={[14,12,11,9,7,8,5,4,5,3,3]} />
      </div>
    </MFrame>
  );
}

// ─────────────────────────────────────────────────────────────
// StatusIndicator artboard
// ─────────────────────────────────────────────────────────────
function StatusArtboard() {
  return (
    <MFrame>
      <MLabel sub="8 states · pulse for active states">StatusIndicator</MLabel>
      <Card variant="glass" padding="lg">
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 24px',
        }}>
          {['fresh','connected','stale','fetching','reconnecting','inactive','error','disconnected'].map((s) => (
            <StatusIndicator key={s} state={s} />
          ))}
        </div>
      </Card>
      <div style={{ height: 18 }} />
      <MLabel sub="In a service list">In context</MLabel>
      <Card variant="glass" padding="md">
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {[
            ['api.nexusops.io',          'connected'],
            ['worker-eu-west-1',         'fetching'],
            ['queue.nexusops.io',        'stale'],
            ['analytics-pipeline',       'reconnecting'],
            ['edge-cache-asia',          'disconnected'],
            ['legacy-importer',          'inactive'],
          ].map(([name, state], i, arr) => (
            <div key={name} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '10px 4px',
              borderBottom: i < arr.length - 1 ? `1px solid ${NX.slate800}` : 'none',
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

// ─────────────────────────────────────────────────────────────
// Skeleton artboard
// ─────────────────────────────────────────────────────────────
function SkeletonArtboard() {
  return (
    <MFrame>
      <MLabel sub="Shimmering placeholders · 4 variants">Skeleton</MLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>TEXT · 3 lines</div>
          <Card variant="glass" padding="md">
            <Skeleton variant="text" lines={3} />
          </Card>
        </div>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>CIRCLE + TEXT · user row</div>
          <Card variant="glass" padding="md">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <Skeleton variant="circle" width={44} />
              <div style={{ flex: 1 }}>
                <Skeleton variant="text" lines={2} />
              </div>
            </div>
          </Card>
        </div>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>RECT · image placeholder</div>
          <Skeleton variant="rect" height={88} />
        </div>
        <div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>CARD · full skeleton card</div>
          <Skeleton variant="card" height={140} />
        </div>
      </div>
    </MFrame>
  );
}

// ─────────────────────────────────────────────────────────────
// Composed dashboard — molecules in a real layout
// ─────────────────────────────────────────────────────────────
function DashboardArtboard() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState([0]);
  const steps = [
    { label: 'Setup' }, { label: 'Build' }, { label: 'Deploy' }, { label: 'Verify' },
  ];
  return (
    <MFrame>
      <MLabel sub="Molecules composed into a dashboard view">Composition</MLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card variant="glass" title="Build pipeline" subtitle="acme-prod · main · #4821"
          headerAction={<StatusIndicator state="fetching" size="sm" />}
          padding="lg">
          <Stepper steps={steps} currentStep={step} completedSteps={done}
            onStepClick={(i) => { if (i <= Math.max(...done, -1) + 1) setStep(i); }} />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24, gap: 10 }}>
            <Button variant="ghost" size="sm" onClick={() => { setStep(0); setDone([]); }}>Reset</Button>
            <Button variant="primary" size="sm"
              onClick={() => { setDone((d) => [...new Set([...d, step])]); setStep(Math.min(steps.length - 1, step + 1)); }}>
              Advance
            </Button>
          </div>
        </Card>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <MetricCard label="Deployments today" value={42} previousValue={31}
            format="number" sparklineData={[18,22,19,28,26,32,38,36,40,42]} />
          <MetricCard label="P95 latency" value={1.2} previousValue={1.8}
            format="hours" sparklineData={[2.1,1.9,1.7,1.6,1.5,1.4,1.3,1.2,1.2,1.2]} />
        </div>
      </div>
    </MFrame>
  );
}

Object.assign(window, {
  CardArtboard, StepperArtboard, MetricCardArtboard,
  StatusArtboard, SkeletonArtboard, DashboardArtboard,
});
