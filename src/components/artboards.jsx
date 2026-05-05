// Artboards — showcase each component in context

const ARTBOARD_BG = NX.slate950;
const HEADER_BG = `radial-gradient(ellipse at 20% 0%, rgba(16,185,129,.12), transparent 50%),
                   radial-gradient(ellipse at 80% 100%, rgba(6,182,212,.08), transparent 50%),
                   ${NX.slate950}`;

// Common artboard chrome — adds slate background + safe padding
function Frame({ children, padding = 32, bg = ARTBOARD_BG }) {
  return (
    <div style={{
      width: '100%', height: '100%', background: bg, padding,
      boxSizing: 'border-box', fontFamily: NX.font, color: NX.slate200,
      overflow: 'hidden', position: 'relative',
    }}>{children}</div>
  );
}

function SectionLabel({ children, sub }) {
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

function Row({ children, gap = 12, wrap = true, align = 'center' }) {
  return (
    <div style={{
      display: 'flex', flexWrap: wrap ? 'wrap' : 'nowrap',
      gap, alignItems: align,
    }}>{children}</div>
  );
}

function Stack({ children, gap = 16 }) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap }}>{children}</div>;
}

// ─────────────────────────────────────────────────────────────
// Hero artboard — title + brand
// ─────────────────────────────────────────────────────────────
function HeroArtboard() {
  return (
    <Frame padding={0} bg={HEADER_BG}>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 40 }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 32 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 8,
              background: `linear-gradient(135deg, ${NX.emerald400}, ${NX.cyan500})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 14px -2px rgba(16,185,129,.5)',
            }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7L7 2L12 7L7 12L2 7Z" fill="#020617" />
                <circle cx="7" cy="7" r="1.5" fill="#020617" />
              </svg>
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: '-0.01em', color: NX.slate100 }}>NexusOps</span>
            <Badge variant="success" size="sm" pulse>Live</Badge>
          </div>
          <div style={{
            fontSize: 11, fontWeight: 600, letterSpacing: '0.18em',
            color: NX.emerald400, fontFamily: NX.mono, marginBottom: 12,
          }}>UI · ATOMIC COMPONENTS</div>
          <div style={{ fontSize: 38, fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1.05, color: NX.slate100 }}>
            The base layer.
          </div>
          <div style={{ fontSize: 38, fontWeight: 300, letterSpacing: '-0.025em', lineHeight: 1.05, color: NX.slate400 }}>
            Glass, emerald, motion.
          </div>
        </div>
        <div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <div style={{ width: 32, height: 4, borderRadius: 2, background: NX.emerald500 }} />
            <div style={{ width: 12, height: 4, borderRadius: 2, background: NX.cyan500 }} />
            <div style={{ width: 6, height: 4, borderRadius: 2, background: NX.red400 }} />
            <div style={{ width: 6, height: 4, borderRadius: 2, background: NX.amber500 }} />
          </div>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, lineHeight: 1.6 }}>
            6 components · 24 variants · React 19 / TS / Tailwind / Framer
          </div>
        </div>
      </div>
    </Frame>
  );
}

// ─────────────────────────────────────────────────────────────
// Button artboard
// ─────────────────────────────────────────────────────────────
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

// ─────────────────────────────────────────────────────────────
// Input artboard
// ─────────────────────────────────────────────────────────────
function InputArtboard() {
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('hunter2');
  const [bad, setBad] = useState('not-an-email');
  return (
    <Frame>
      <SectionLabel sub="Glass surface · forwardRef · validation">Input</SectionLabel>
      <Stack gap={20}>
        <Input label="Workspace name" placeholder="acme-prod"
          helperText="Lowercase letters, numbers, hyphens." />
        <Input label="Email" type="email" value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          leftIcon={<Icon d={ICONS.mail} size={16} />} />
        <Input label="Password" type="password" value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          leftIcon={<Icon d={ICONS.lock} size={16} />} />
        <Input label="Recovery email" value={bad}
          onChange={(e) => setBad(e.target.value)}
          error="Enter a valid email address."
          leftIcon={<Icon d={ICONS.mail} size={16} />} />
        <Input label="API key" placeholder="sk-…" disabled value="sk-locked" />
      </Stack>
    </Frame>
  );
}

// ─────────────────────────────────────────────────────────────
// Badge artboard
// ─────────────────────────────────────────────────────────────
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
          <div style={{
            background: NX.glassBg, backdropFilter: 'blur(8px)',
            border: `1px solid ${NX.glassBorder}`, borderRadius: 12,
            padding: 14, display: 'flex', flexDirection: 'column', gap: 10,
          }}>
            {[
              ['api.nexusops.io',     'success', 'Healthy', true],
              ['worker-eu-west-1',    'warning', 'High load', false],
              ['queue.nexusops.io',   'danger',  'Failing', true],
              ['analytics-pipeline',  'info',    'Indexing', true],
            ].map(([name, v, label, pulse]) => (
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

// ─────────────────────────────────────────────────────────────
// Select artboard
// ─────────────────────────────────────────────────────────────
function SelectArtboard() {
  const [region, setRegion] = useState('us-east-1');
  const [tags, setTags] = useState(['production', 'critical']);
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
    { value: 'next', label: 'Next.js' },
    { value: 'remix', label: 'Remix' },
    { value: 'astro', label: 'Astro' },
    { value: 'vite', label: 'Vite + React' },
    { value: 'svelte', label: 'SvelteKit' },
  ];
  return (
    <Frame>
      <SectionLabel sub="Glass trigger · slate-900 panel · search · multi">Select</SectionLabel>
      <Stack gap={20}>
        <Select label="Region" value={region} onChange={setRegion} options={regions} searchable />
        <Select label="Tags" value={tags} onChange={setTags} options={tagOpts} multi
          placeholder="Add tags…" />
        <Select label="Framework" value={framework} onChange={setFramework}
          options={frameworks} placeholder="Choose your stack…" />
        <Select label="Deploy target" value="" onChange={() => {}}
          options={frameworks}
          error="A target is required to deploy." />
      </Stack>
    </Frame>
  );
}

// ─────────────────────────────────────────────────────────────
// Toast artboard — interactive, fires real toasts
// ─────────────────────────────────────────────────────────────
function ToastArtboard() {
  return (
    <Frame>
      <SectionLabel sub="Click to fire — toasts dock at viewport bottom-right">Toast</SectionLabel>
      <Stack gap={18}>
        <div style={{ fontSize: 12.5, color: NX.slate400, lineHeight: 1.55, marginBottom: 4 }}>
          Trigger toasts from anywhere via <code style={{
            fontFamily: NX.mono, fontSize: 12, color: NX.emerald400,
            background: 'rgba(16,185,129,.1)', padding: '2px 6px', borderRadius: 4,
          }}>toast.success(msg)</code>. Auto-dismiss after 4.5s with progress bar.
        </div>
        <Row gap={10}>
          <Button variant="primary" size="sm"
            onClick={() => toast.success('Deployment shipped to production.')}>
            <Icon d={ICONS.checkCircle} size={14} /> Success
          </Button>
          <Button variant="danger" size="sm"
            onClick={() => toast.error('Build failed — type error in src/api.ts.')}>
            <Icon d={ICONS.alert} size={14} /> Error
          </Button>
          <Button variant="secondary" size="sm"
            onClick={() => toast.warning('Region eu-west-1 is degraded.')}
            style={{ background: 'rgba(245,158,11,.18)', color: NX.amber400, border: '1px solid rgba(245,158,11,.25)' }}>
            <Icon d={ICONS.alert} size={14} /> Warning
          </Button>
          <Button variant="secondary" size="sm"
            onClick={() => toast.info('Workspace synced.')}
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
        {/* Static preview of how a toast looks */}
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: 11, color: NX.slate500, fontFamily: NX.mono, marginBottom: 10 }}>PREVIEW</div>
          <ToastPreview />
        </div>
      </Stack>
    </Frame>
  );
}

function ToastPreview() {
  // A static, non-animated toast example
  const v = TOAST_VARIANTS.success;
  return (
    <div style={{
      background: 'rgba(15,23,42,.85)', backdropFilter: 'blur(16px)',
      border: `1px solid ${v.ring}`, borderRadius: 12,
      boxShadow: '0 12px 32px -8px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.06)',
      width: '100%', maxWidth: 360, padding: '12px 14px',
      position: 'relative', overflow: 'hidden',
      display: 'flex', gap: 12, alignItems: 'flex-start', color: NX.slate100,
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: 8, flexShrink: 0,
        background: v.ring, color: v.color,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}><Icon d={v.icon} size={16} /></div>
      <div style={{ flex: 1, paddingTop: 4 }}>
        <div style={{ fontSize: 13.5, fontWeight: 500 }}>Deployment shipped to production.</div>
        <button style={{
          marginTop: 8, background: 'transparent', border: 'none', padding: 0,
          color: v.color, fontSize: 12.5, fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4,
        }}>View build <Icon d={ICONS.arrowRight} size={12} /></button>
      </div>
      <Icon d={ICONS.x} size={14} style={{ color: NX.slate500, marginTop: 4 }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '40%', height: 2, background: v.bar }} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Composition artboard — the form, all components together
// ─────────────────────────────────────────────────────────────
function ComposedArtboard() {
  const [name, setName] = useState('');
  const [region, setRegion] = useState('');
  const [tags, setTags] = useState(['production']);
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
      <div style={{
        background: NX.glassBg, backdropFilter: 'blur(12px)',
        border: `1px solid ${NX.glassBorder}`, borderRadius: 16,
        padding: 24,
      }}>
        <div style={{ fontSize: 17, fontWeight: 600, color: NX.slate100, marginBottom: 4, letterSpacing: '-0.015em' }}>
          New project
        </div>
        <div style={{ fontSize: 13, color: NX.slate400, marginBottom: 20 }}>
          Spin up a fresh deployment target.
        </div>
        <Stack gap={16}>
          <Input label="Project name" placeholder="my-app" value={name}
            onChange={(e) => setName(e.target.value)}
            error={name === '' && submitting ? 'Required' : undefined} />
          <Select label="Region" value={region} onChange={setRegion} placeholder="Choose a region…"
            options={[
              { value: 'us-east-1', label: 'US East · Virginia' },
              { value: 'eu-west-1', label: 'Europe · Ireland' },
              { value: 'ap-south-1', label: 'Asia · Mumbai' },
            ]} />
          <Select label="Tags" value={tags} onChange={setTags} multi
            options={[
              { value: 'production', label: 'production' },
              { value: 'staging', label: 'staging' },
              { value: 'critical', label: 'critical' },
            ]} />
          <Row gap={10} align="center" wrap={false}>
            <div style={{ flex: 1, fontSize: 12, color: NX.slate500 }}>
              Free tier · 0 / 3 projects used
            </div>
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

Object.assign(window, {
  HeroArtboard, ButtonArtboard, InputArtboard, BadgeArtboard,
  SelectArtboard, ToastArtboard, ComposedArtboard,
});
