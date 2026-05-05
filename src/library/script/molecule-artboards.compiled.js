// Molecule artboards — showcase Card, Stepper, MetricCard, StatusIndicator, Skeleton

function MFrame({
  children,
  padding = 28
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      background: NX.slate950,
      padding,
      boxSizing: 'border-box',
      fontFamily: NX.font,
      color: NX.slate200,
      overflow: 'auto',
      position: 'relative'
    }
  }, children);
}
function MLabel({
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

// ─────────────────────────────────────────────────────────────
// Card artboard
// ─────────────────────────────────────────────────────────────
function CardArtboard() {
  return /*#__PURE__*/React.createElement(MFrame, null, /*#__PURE__*/React.createElement(MLabel, {
    sub: "Glass + solid \xB7 header / body / footer slots"
  }, "Card"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "glass",
    title: "Glass surface",
    subtitle: "bg-white/[0.03] \xB7 backdrop-blur-xl",
    headerAction: /*#__PURE__*/React.createElement(Badge, {
      variant: "success",
      size: "sm",
      pulse: true
    }, "Live"),
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm"
    }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "sm"
    }, "Save"))
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: NX.slate400,
      lineHeight: 1.55
    }
  }, "Translucent surface for floating panels. Sits over the dark background and lets the radial gradients show through subtly.")), /*#__PURE__*/React.createElement(Card, {
    variant: "solid",
    title: "Solid surface",
    subtitle: "bg-slate-900 \xB7 solid border"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: NX.slate400,
      lineHeight: 1.55
    }
  }, "Opaque variant for nested content where you don't want the blur stacking up.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "glass",
    padding: "sm"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NX.slate500,
      marginBottom: 4
    }
  }, "padding=\"sm\""), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: NX.slate200
    }
  }, "14px")), /*#__PURE__*/React.createElement(Card, {
    variant: "glass",
    padding: "lg"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: NX.slate500,
      marginBottom: 4
    }
  }, "padding=\"lg\""), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: NX.slate200
    }
  }, "28px")))));
}

// ─────────────────────────────────────────────────────────────
// Stepper artboard
// ─────────────────────────────────────────────────────────────
function StepperArtboard() {
  const [step, setStep] = useState(2);
  const [done, setDone] = useState([0, 1]);
  const steps = [{
    label: 'Connect',
    description: 'GitHub repo'
  }, {
    label: 'Configure',
    description: 'Build settings'
  }, {
    label: 'Deploy',
    description: 'Choose region'
  }, {
    label: 'Verify',
    description: 'Health checks'
  }];
  const advance = () => {
    if (step >= steps.length - 1) return;
    setDone(d => Array.from(new Set([...d, step])));
    setStep(step + 1);
  };
  const reset = () => {
    setStep(0);
    setDone([]);
  };
  return /*#__PURE__*/React.createElement(MFrame, null, /*#__PURE__*/React.createElement(MLabel, {
    sub: "Pulsing active ring \xB7 animated connectors"
  }, "Stepper"), /*#__PURE__*/React.createElement(Card, {
    variant: "glass",
    padding: "lg"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(Stepper, {
    steps: steps,
    currentStep: step,
    completedSteps: done,
    onStepClick: i => i <= Math.max(...done, 0) + 1 && setStep(i)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16,
      background: 'rgba(255,255,255,0.02)',
      borderRadius: 10,
      border: `1px solid ${NX.glassBorder}`,
      fontSize: 13,
      color: NX.slate400,
      marginBottom: 16
    }
  }, "Currently on ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: NX.slate100
    }
  }, steps[step].label), " \u2014 ", steps[step].description, "."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    onClick: reset
  }, "Reset"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    onClick: advance,
    disabled: step >= steps.length - 1,
    rightIcon: /*#__PURE__*/React.createElement(Icon, {
      d: ICONS.arrowRight,
      size: 14
    })
  }, step >= steps.length - 1 ? 'Complete' : 'Continue'))));
}

// ─────────────────────────────────────────────────────────────
// MetricCard artboard
// ─────────────────────────────────────────────────────────────
function MetricCardArtboard() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick(x => x + 1), 3000);
    return () => clearInterval(t);
  }, []);
  // Simulate slight wobble
  const wobble = (n, amp) => n + Math.sin(tick * 0.7) * amp;
  const spark1 = [12, 18, 14, 22, 19, 28, 26, 32, 30, 38, 42];
  const spark2 = [4.8, 4.2, 4.6, 3.9, 3.5, 3.2, 2.9, 3.1, 2.8, 2.4, 2.1];
  const spark3 = [82, 84, 81, 86, 88, 85, 89, 91, 90, 93, 95];
  return /*#__PURE__*/React.createElement(MFrame, null, /*#__PURE__*/React.createElement(MLabel, {
    sub: "Animated count-up \xB7 sparklines \xB7 trend arrows"
  }, "MetricCard"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(MetricCard, {
    label: "Deployments",
    value: Math.round(wobble(1284, 4)),
    previousValue: 1142,
    format: "number",
    sparklineData: spark1
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Avg build time",
    value: 2.1 + Math.sin(tick) * 0.05,
    previousValue: 3.4,
    format: "hours",
    sparklineData: spark2
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Uptime",
    value: 99.5 + Math.sin(tick * 0.3) * 0.05,
    previousValue: 99.1,
    format: "percent",
    sparklineData: spark3
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "MRR",
    value: 48720,
    previousValue: 44200,
    format: "currency",
    sparklineData: [40, 42, 41, 44, 43, 46, 45, 48, 47, 49, 48.7]
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Loading\u2026",
    isLoading: true
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "Errors / day",
    value: 3,
    previousValue: 11,
    format: "number",
    sparklineData: [14, 12, 11, 9, 7, 8, 5, 4, 5, 3, 3]
  })));
}

// ─────────────────────────────────────────────────────────────
// StatusIndicator artboard
// ─────────────────────────────────────────────────────────────
function StatusArtboard() {
  return /*#__PURE__*/React.createElement(MFrame, null, /*#__PURE__*/React.createElement(MLabel, {
    sub: "8 states \xB7 pulse for active states"
  }, "StatusIndicator"), /*#__PURE__*/React.createElement(Card, {
    variant: "glass",
    padding: "lg"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '14px 24px'
    }
  }, ['fresh', 'connected', 'stale', 'fetching', 'reconnecting', 'inactive', 'error', 'disconnected'].map(s => /*#__PURE__*/React.createElement(StatusIndicator, {
    key: s,
    state: s
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 18
    }
  }), /*#__PURE__*/React.createElement(MLabel, {
    sub: "In a service list"
  }, "In context"), /*#__PURE__*/React.createElement(Card, {
    variant: "glass",
    padding: "md"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, [['api.nexusops.io', 'connected'], ['worker-eu-west-1', 'fetching'], ['queue.nexusops.io', 'stale'], ['analytics-pipeline', 'reconnecting'], ['edge-cache-asia', 'disconnected'], ['legacy-importer', 'inactive']].map(([name, state], i, arr) => /*#__PURE__*/React.createElement("div", {
    key: name,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 4px',
      borderBottom: i < arr.length - 1 ? `1px solid ${NX.slate800}` : 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: NX.mono,
      fontSize: 12.5,
      color: NX.slate300
    }
  }, name), /*#__PURE__*/React.createElement(StatusIndicator, {
    state: state,
    size: "sm"
  }))))));
}

// ─────────────────────────────────────────────────────────────
// Skeleton artboard
// ─────────────────────────────────────────────────────────────
function SkeletonArtboard() {
  return /*#__PURE__*/React.createElement(MFrame, null, /*#__PURE__*/React.createElement(MLabel, {
    sub: "Shimmering placeholders \xB7 4 variants"
  }, "Skeleton"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: NX.slate500,
      fontFamily: NX.mono,
      marginBottom: 10
    }
  }, "TEXT \xB7 3 lines"), /*#__PURE__*/React.createElement(Card, {
    variant: "glass",
    padding: "md"
  }, /*#__PURE__*/React.createElement(Skeleton, {
    variant: "text",
    lines: 3
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: NX.slate500,
      fontFamily: NX.mono,
      marginBottom: 10
    }
  }, "CIRCLE + TEXT \xB7 user row"), /*#__PURE__*/React.createElement(Card, {
    variant: "glass",
    padding: "md"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Skeleton, {
    variant: "circle",
    width: 44
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Skeleton, {
    variant: "text",
    lines: 2
  }))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: NX.slate500,
      fontFamily: NX.mono,
      marginBottom: 10
    }
  }, "RECT \xB7 image placeholder"), /*#__PURE__*/React.createElement(Skeleton, {
    variant: "rect",
    height: 88
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: NX.slate500,
      fontFamily: NX.mono,
      marginBottom: 10
    }
  }, "CARD \xB7 full skeleton card"), /*#__PURE__*/React.createElement(Skeleton, {
    variant: "card",
    height: 140
  }))));
}

// ─────────────────────────────────────────────────────────────
// Composed dashboard — molecules in a real layout
// ─────────────────────────────────────────────────────────────
function DashboardArtboard() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState([0]);
  const steps = [{
    label: 'Setup'
  }, {
    label: 'Build'
  }, {
    label: 'Deploy'
  }, {
    label: 'Verify'
  }];
  return /*#__PURE__*/React.createElement(MFrame, null, /*#__PURE__*/React.createElement(MLabel, {
    sub: "Molecules composed into a dashboard view"
  }, "Composition"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "glass",
    title: "Build pipeline",
    subtitle: "acme-prod \xB7 main \xB7 #4821",
    headerAction: /*#__PURE__*/React.createElement(StatusIndicator, {
      state: "fetching",
      size: "sm"
    }),
    padding: "lg"
  }, /*#__PURE__*/React.createElement(Stepper, {
    steps: steps,
    currentStep: step,
    completedSteps: done,
    onStepClick: i => {
      if (i <= Math.max(...done, -1) + 1) setStep(i);
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      marginTop: 24,
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    onClick: () => {
      setStep(0);
      setDone([]);
    }
  }, "Reset"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    onClick: () => {
      setDone(d => [...new Set([...d, step])]);
      setStep(Math.min(steps.length - 1, step + 1));
    }
  }, "Advance"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(MetricCard, {
    label: "Deployments today",
    value: 42,
    previousValue: 31,
    format: "number",
    sparklineData: [18, 22, 19, 28, 26, 32, 38, 36, 40, 42]
  }), /*#__PURE__*/React.createElement(MetricCard, {
    label: "P95 latency",
    value: 1.2,
    previousValue: 1.8,
    format: "hours",
    sparklineData: [2.1, 1.9, 1.7, 1.6, 1.5, 1.4, 1.3, 1.2, 1.2, 1.2]
  }))));
}
Object.assign(window, {
  CardArtboard,
  StepperArtboard,
  MetricCardArtboard,
  StatusArtboard,
  SkeletonArtboard,
  DashboardArtboard
});