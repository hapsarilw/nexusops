// Artboards — showcase each component in context

const ARTBOARD_BG = NX.slate950;
const HEADER_BG = `radial-gradient(ellipse at 20% 0%, rgba(16,185,129,.12), transparent 50%),
                   radial-gradient(ellipse at 80% 100%, rgba(6,182,212,.08), transparent 50%),
                   ${NX.slate950}`;

// Common artboard chrome — adds slate background + safe padding
function Frame({
  children,
  padding = 32,
  bg = ARTBOARD_BG
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      background: bg,
      padding,
      boxSizing: 'border-box',
      fontFamily: NX.font,
      color: NX.slate200,
      overflow: 'hidden',
      position: 'relative'
    }
  }, children);
}
function SectionLabel({
  children,
  sub
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      fontWeight: 600,
      letterSpacing: '0.12em',
      color: NX.slate500,
      textTransform: 'uppercase',
      fontFamily: NX.mono
    }
  }, children), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NX.slate400,
      marginTop: 4
    }
  }, sub));
}
function Row({
  children,
  gap = 12,
  wrap = true,
  align = 'center'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: wrap ? 'wrap' : 'nowrap',
      gap,
      alignItems: align
    }
  }, children);
}
function Stack({
  children,
  gap = 16
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap
    }
  }, children);
}

// ─────────────────────────────────────────────────────────────
// Hero artboard — title + brand
// ─────────────────────────────────────────────────────────────
function HeroArtboard() {
  return /*#__PURE__*/React.createElement(Frame, {
    padding: 0,
    bg: HEADER_BG
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      borderRadius: 8,
      background: `linear-gradient(135deg, ${NX.emerald400}, ${NX.cyan500})`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 14px -2px rgba(16,185,129,.5)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 7L7 2L12 7L7 12L2 7Z",
    fill: "#020617"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "7",
    r: "1.5",
    fill: "#020617"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      color: NX.slate100
    }
  }, "NexusOps"), /*#__PURE__*/React.createElement(Badge, {
    variant: "success",
    size: "sm",
    pulse: true
  }, "Live")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '0.18em',
      color: NX.emerald400,
      fontFamily: NX.mono,
      marginBottom: 12
    }
  }, "UI \xB7 ATOMIC COMPONENTS"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 38,
      fontWeight: 600,
      letterSpacing: '-0.025em',
      lineHeight: 1.05,
      color: NX.slate100
    }
  }, "The base layer."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 38,
      fontWeight: 300,
      letterSpacing: '-0.025em',
      lineHeight: 1.05,
      color: NX.slate400
    }
  }, "Glass, emerald, motion.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 4,
      borderRadius: 2,
      background: NX.emerald500
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 12,
      height: 4,
      borderRadius: 2,
      background: NX.cyan500
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 6,
      height: 4,
      borderRadius: 2,
      background: NX.red400
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 6,
      height: 4,
      borderRadius: 2,
      background: NX.amber500
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: NX.slate500,
      fontFamily: NX.mono,
      lineHeight: 1.6
    }
  }, "6 components \xB7 24 variants \xB7 React 19 / TS / Tailwind / Framer"))));
}

// ─────────────────────────────────────────────────────────────
// Button artboard
// ─────────────────────────────────────────────────────────────
function ButtonArtboard() {
  const [loading, setLoading] = useState(false);
  return /*#__PURE__*/React.createElement(Frame, null, /*#__PURE__*/React.createElement(SectionLabel, {
    sub: "Primary \xB7 Secondary \xB7 Ghost \xB7 Danger"
  }, "Button"), /*#__PURE__*/React.createElement(Stack, {
    gap: 22
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: NX.slate500,
      fontFamily: NX.mono,
      marginBottom: 10
    }
  }, "VARIANTS / MD"), /*#__PURE__*/React.createElement(Row, {
    gap: 10
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "Deploy"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary"
  }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost"
  }, "Skip"), /*#__PURE__*/React.createElement(Button, {
    variant: "danger"
  }, "Delete"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: NX.slate500,
      fontFamily: NX.mono,
      marginBottom: 10
    }
  }, "SIZES"), /*#__PURE__*/React.createElement(Row, {
    gap: 10,
    align: "center"
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm"
  }, "Small"), /*#__PURE__*/React.createElement(Button, {
    size: "md"
  }, "Medium"), /*#__PURE__*/React.createElement(Button, {
    size: "lg"
  }, "Large"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: NX.slate500,
      fontFamily: NX.mono,
      marginBottom: 10
    }
  }, "WITH ICONS"), /*#__PURE__*/React.createElement(Row, {
    gap: 10
  }, /*#__PURE__*/React.createElement(Button, {
    leftIcon: /*#__PURE__*/React.createElement(Icon, {
      d: ICONS.plus,
      size: 16
    })
  }, "New project"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    rightIcon: /*#__PURE__*/React.createElement(Icon, {
      d: ICONS.arrowRight,
      size: 16
    })
  }, "Continue"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    leftIcon: /*#__PURE__*/React.createElement(Icon, {
      d: ICONS.download,
      size: 16
    })
  }, "Export"), /*#__PURE__*/React.createElement(Button, {
    variant: "danger",
    leftIcon: /*#__PURE__*/React.createElement(Icon, {
      d: ICONS.trash,
      size: 16
    })
  }, "Remove"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: NX.slate500,
      fontFamily: NX.mono,
      marginBottom: 10
    }
  }, "STATES"), /*#__PURE__*/React.createElement(Row, {
    gap: 10
  }, /*#__PURE__*/React.createElement(Button, {
    isLoading: loading,
    onClick: () => {
      setLoading(true);
      setTimeout(() => setLoading(false), 1800);
    }
  }, loading ? 'Deploying' : 'Click to load'), /*#__PURE__*/React.createElement(Button, {
    disabled: true
  }, "Disabled"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    disabled: true
  }, "Disabled")))));
}

// ─────────────────────────────────────────────────────────────
// Input artboard
// ─────────────────────────────────────────────────────────────
function InputArtboard() {
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('hunter2');
  const [bad, setBad] = useState('not-an-email');
  return /*#__PURE__*/React.createElement(Frame, null, /*#__PURE__*/React.createElement(SectionLabel, {
    sub: "Glass surface \xB7 forwardRef \xB7 validation"
  }, "Input"), /*#__PURE__*/React.createElement(Stack, {
    gap: 20
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Workspace name",
    placeholder: "acme-prod",
    helperText: "Lowercase letters, numbers, hyphens."
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    type: "email",
    value: email,
    onChange: e => setEmail(e.target.value),
    placeholder: "you@company.com",
    leftIcon: /*#__PURE__*/React.createElement(Icon, {
      d: ICONS.mail,
      size: 16
    })
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Password",
    type: "password",
    value: pwd,
    onChange: e => setPwd(e.target.value),
    leftIcon: /*#__PURE__*/React.createElement(Icon, {
      d: ICONS.lock,
      size: 16
    })
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Recovery email",
    value: bad,
    onChange: e => setBad(e.target.value),
    error: "Enter a valid email address.",
    leftIcon: /*#__PURE__*/React.createElement(Icon, {
      d: ICONS.mail,
      size: 16
    })
  }), /*#__PURE__*/React.createElement(Input, {
    label: "API key",
    placeholder: "sk-\u2026",
    disabled: true,
    value: "sk-locked"
  })));
}

// ─────────────────────────────────────────────────────────────
// Badge artboard
// ─────────────────────────────────────────────────────────────
function BadgeArtboard() {
  return /*#__PURE__*/React.createElement(Frame, null, /*#__PURE__*/React.createElement(SectionLabel, {
    sub: "Status pills with optional pulse"
  }, "Badge"), /*#__PURE__*/React.createElement(Stack, {
    gap: 22
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: NX.slate500,
      fontFamily: NX.mono,
      marginBottom: 10
    }
  }, "VARIANTS"), /*#__PURE__*/React.createElement(Row, {
    gap: 8
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "success"
  }, "Healthy"), /*#__PURE__*/React.createElement(Badge, {
    variant: "warning"
  }, "Degraded"), /*#__PURE__*/React.createElement(Badge, {
    variant: "danger"
  }, "Outage"), /*#__PURE__*/React.createElement(Badge, {
    variant: "info"
  }, "Syncing"), /*#__PURE__*/React.createElement(Badge, {
    variant: "neutral"
  }, "Idle"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: NX.slate500,
      fontFamily: NX.mono,
      marginBottom: 10
    }
  }, "WITH PULSE DOT"), /*#__PURE__*/React.createElement(Row, {
    gap: 8
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "success",
    pulse: true
  }, "Live"), /*#__PURE__*/React.createElement(Badge, {
    variant: "warning",
    pulse: true
  }, "Throttled"), /*#__PURE__*/React.createElement(Badge, {
    variant: "danger",
    pulse: true
  }, "Failing"), /*#__PURE__*/React.createElement(Badge, {
    variant: "info",
    pulse: true
  }, "Building"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: NX.slate500,
      fontFamily: NX.mono,
      marginBottom: 10
    }
  }, "SIZES"), /*#__PURE__*/React.createElement(Row, {
    gap: 8,
    align: "center"
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "success",
    size: "sm",
    pulse: true
  }, "sm"), /*#__PURE__*/React.createElement(Badge, {
    variant: "success",
    size: "md",
    pulse: true
  }, "md"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: NX.slate500,
      fontFamily: NX.mono,
      marginBottom: 10
    }
  }, "IN CONTEXT"), /*#__PURE__*/React.createElement("div", {
    style: {
      background: NX.glassBg,
      backdropFilter: 'blur(8px)',
      border: `1px solid ${NX.glassBorder}`,
      borderRadius: 12,
      padding: 14,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, [['api.nexusops.io', 'success', 'Healthy', true], ['worker-eu-west-1', 'warning', 'High load', false], ['queue.nexusops.io', 'danger', 'Failing', true], ['analytics-pipeline', 'info', 'Indexing', true]].map(([name, v, label, pulse]) => /*#__PURE__*/React.createElement("div", {
    key: name,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: NX.mono,
      color: NX.slate300
    }
  }, name), /*#__PURE__*/React.createElement(Badge, {
    variant: v,
    size: "sm",
    pulse: pulse
  }, label)))))));
}

// ─────────────────────────────────────────────────────────────
// Select artboard
// ─────────────────────────────────────────────────────────────
function SelectArtboard() {
  const [region, setRegion] = useState('us-east-1');
  const [tags, setTags] = useState(['production', 'critical']);
  const [framework, setFramework] = useState('');
  const regions = [{
    value: 'us-east-1',
    label: 'US East (N. Virginia)'
  }, {
    value: 'us-west-2',
    label: 'US West (Oregon)'
  }, {
    value: 'eu-west-1',
    label: 'Europe (Ireland)'
  }, {
    value: 'eu-central-1',
    label: 'Europe (Frankfurt)'
  }, {
    value: 'ap-south-1',
    label: 'Asia Pacific (Mumbai)'
  }, {
    value: 'ap-northeast-1',
    label: 'Asia Pacific (Tokyo)'
  }];
  const tagOpts = [{
    value: 'production',
    label: 'production'
  }, {
    value: 'staging',
    label: 'staging'
  }, {
    value: 'critical',
    label: 'critical'
  }, {
    value: 'experimental',
    label: 'experimental'
  }, {
    value: 'public',
    label: 'public'
  }];
  const frameworks = [{
    value: 'next',
    label: 'Next.js'
  }, {
    value: 'remix',
    label: 'Remix'
  }, {
    value: 'astro',
    label: 'Astro'
  }, {
    value: 'vite',
    label: 'Vite + React'
  }, {
    value: 'svelte',
    label: 'SvelteKit'
  }];
  return /*#__PURE__*/React.createElement(Frame, null, /*#__PURE__*/React.createElement(SectionLabel, {
    sub: "Glass trigger \xB7 slate-900 panel \xB7 search \xB7 multi"
  }, "Select"), /*#__PURE__*/React.createElement(Stack, {
    gap: 20
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Region",
    value: region,
    onChange: setRegion,
    options: regions,
    searchable: true
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Tags",
    value: tags,
    onChange: setTags,
    options: tagOpts,
    multi: true,
    placeholder: "Add tags\u2026"
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Framework",
    value: framework,
    onChange: setFramework,
    options: frameworks,
    placeholder: "Choose your stack\u2026"
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Deploy target",
    value: "",
    onChange: () => {},
    options: frameworks,
    error: "A target is required to deploy."
  })));
}

// ─────────────────────────────────────────────────────────────
// Toast artboard — interactive, fires real toasts
// ─────────────────────────────────────────────────────────────
function ToastArtboard() {
  return /*#__PURE__*/React.createElement(Frame, null, /*#__PURE__*/React.createElement(SectionLabel, {
    sub: "Click to fire \u2014 toasts dock at viewport bottom-right"
  }, "Toast"), /*#__PURE__*/React.createElement(Stack, {
    gap: 18
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: NX.slate400,
      lineHeight: 1.55,
      marginBottom: 4
    }
  }, "Trigger toasts from anywhere via ", /*#__PURE__*/React.createElement("code", {
    style: {
      fontFamily: NX.mono,
      fontSize: 12,
      color: NX.emerald400,
      background: 'rgba(16,185,129,.1)',
      padding: '2px 6px',
      borderRadius: 4
    }
  }, "toast.success(msg)"), ". Auto-dismiss after 4.5s with progress bar."), /*#__PURE__*/React.createElement(Row, {
    gap: 10
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    onClick: () => toast.success('Deployment shipped to production.')
  }, /*#__PURE__*/React.createElement(Icon, {
    d: ICONS.checkCircle,
    size: 14
  }), " Success"), /*#__PURE__*/React.createElement(Button, {
    variant: "danger",
    size: "sm",
    onClick: () => toast.error('Build failed — type error in src/api.ts.')
  }, /*#__PURE__*/React.createElement(Icon, {
    d: ICONS.alert,
    size: 14
  }), " Error"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    onClick: () => toast.warning('Region eu-west-1 is degraded.'),
    style: {
      background: 'rgba(245,158,11,.18)',
      color: NX.amber400,
      border: '1px solid rgba(245,158,11,.25)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    d: ICONS.alert,
    size: 14
  }), " Warning"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    onClick: () => toast.info('Workspace synced.'),
    style: {
      background: 'rgba(6,182,212,.18)',
      color: NX.cyan400,
      border: '1px solid rgba(6,182,212,.25)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    d: ICONS.info,
    size: 14
  }), " Info")), /*#__PURE__*/React.createElement(Row, {
    gap: 10
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    onClick: () => {
      toast.info('You moved api-gateway to staging.', {
        action: {
          label: 'Undo',
          onClick: () => toast.success('Move reverted.')
        },
        duration: 8000
      });
    }
  }, "With action button"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    onClick: () => {
      toast.success('Saved draft #1');
      setTimeout(() => toast.info('Auto-formatted on save'), 250);
      setTimeout(() => toast.warning('2 unused imports'), 500);
      setTimeout(() => toast.error('Lint check failed'), 750);
    }
  }, "Stack 4 toasts"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    onClick: () => toastStore.clearAll()
  }, "Clear all")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: NX.slate500,
      fontFamily: NX.mono,
      marginBottom: 10
    }
  }, "PREVIEW"), /*#__PURE__*/React.createElement(ToastPreview, null))));
}
function ToastPreview() {
  // A static, non-animated toast example
  const v = TOAST_VARIANTS.success;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'rgba(15,23,42,.85)',
      backdropFilter: 'blur(16px)',
      border: `1px solid ${v.ring}`,
      borderRadius: 12,
      boxShadow: '0 12px 32px -8px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.06)',
      width: '100%',
      maxWidth: 360,
      padding: '12px 14px',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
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
      paddingTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 500
    }
  }, "Deployment shipped to production."), /*#__PURE__*/React.createElement("button", {
    style: {
      marginTop: 8,
      background: 'transparent',
      border: 'none',
      padding: 0,
      color: v.color,
      fontSize: 12.5,
      fontWeight: 600,
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, "View build ", /*#__PURE__*/React.createElement(Icon, {
    d: ICONS.arrowRight,
    size: 12
  }))), /*#__PURE__*/React.createElement(Icon, {
    d: ICONS.x,
    size: 14,
    style: {
      color: NX.slate500,
      marginTop: 4
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '40%',
      height: 2,
      background: v.bar
    }
  }));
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
    if (!name) {
      toast.error('Project name is required.');
      return;
    }
    if (!region) {
      toast.error('Pick a region.');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success(`Created "${name}" in ${region}.`, {
        action: {
          label: 'Open',
          onClick: () => toast.info('Opening dashboard…')
        }
      });
      setName('');
    }, 1400);
  };
  return /*#__PURE__*/React.createElement(Frame, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, {
    sub: "A real form using every component"
  }, "Composition"), /*#__PURE__*/React.createElement(Badge, {
    variant: "info",
    size: "sm",
    pulse: true
  }, "Draft")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: NX.glassBg,
      backdropFilter: 'blur(12px)',
      border: `1px solid ${NX.glassBorder}`,
      borderRadius: 16,
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      color: NX.slate100,
      marginBottom: 4,
      letterSpacing: '-0.015em'
    }
  }, "New project"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: NX.slate400,
      marginBottom: 20
    }
  }, "Spin up a fresh deployment target."), /*#__PURE__*/React.createElement(Stack, {
    gap: 16
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Project name",
    placeholder: "my-app",
    value: name,
    onChange: e => setName(e.target.value),
    error: name === '' && submitting ? 'Required' : undefined
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Region",
    value: region,
    onChange: setRegion,
    placeholder: "Choose a region\u2026",
    options: [{
      value: 'us-east-1',
      label: 'US East · Virginia'
    }, {
      value: 'eu-west-1',
      label: 'Europe · Ireland'
    }, {
      value: 'ap-south-1',
      label: 'Asia · Mumbai'
    }]
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Tags",
    value: tags,
    onChange: setTags,
    multi: true,
    options: [{
      value: 'production',
      label: 'production'
    }, {
      value: 'staging',
      label: 'staging'
    }, {
      value: 'critical',
      label: 'critical'
    }]
  }), /*#__PURE__*/React.createElement(Row, {
    gap: 10,
    align: "center",
    wrap: false
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 12,
      color: NX.slate500
    }
  }, "Free tier \xB7 0 / 3 projects used"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "md"
  }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "md",
    isLoading: submitting,
    onClick: submit,
    rightIcon: !submitting ? /*#__PURE__*/React.createElement(Icon, {
      d: ICONS.arrowRight,
      size: 16
    }) : null
  }, submitting ? 'Creating' : 'Create project')))));
}
Object.assign(window, {
  HeroArtboard,
  ButtonArtboard,
  InputArtboard,
  BadgeArtboard,
  SelectArtboard,
  ToastArtboard,
  ComposedArtboard
});