// === design-canvas ===

// DesignCanvas.jsx — Figma-ish design canvas wrapper
// Warm gray grid bg + Sections + Artboards + PostIt notes.
// Artboards are reorderable (grip-drag), labels/titles are inline-editable,
// and any artboard can be opened in a fullscreen focus overlay (←/→/Esc).
// State persists to a .design-canvas.state.json sidecar via the host
// bridge. No assets, no deps.
//
// Usage:
//   <DesignCanvas>
//     <DCSection id="onboarding" title="Onboarding" subtitle="First-run variants">
//       <DCArtboard id="a" label="A · Dusk" width={260} height={480}>…</DCArtboard>
//       <DCArtboard id="b" label="B · Minimal" width={260} height={480}>…</DCArtboard>
//     </DCSection>
//   </DesignCanvas>

const DC = {
  bg: '#f0eee9',
  grid: 'rgba(0,0,0,0.06)',
  label: 'rgba(60,50,40,0.7)',
  title: 'rgba(40,30,20,0.85)',
  subtitle: 'rgba(60,50,40,0.6)',
  postitBg: '#fef4a8',
  postitText: '#5a4a2a',
  font: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
};

// One-time CSS injection (classes are dc-prefixed so they don't collide with
// the hosted design's own styles).
if (typeof document !== 'undefined' && !document.getElementById('dc-styles')) {
  const s = document.createElement('style');
  s.id = 'dc-styles';
  s.textContent = [
    '.dc-editable{cursor:text;outline:none;white-space:nowrap;border-radius:3px;padding:0 2px;margin:0 -2px}',
    '.dc-editable:focus{background:#fff;box-shadow:0 0 0 1.5px #c96442}',
    '[data-dc-slot]{transition:transform .18s cubic-bezier(.2,.7,.3,1)}',
    '[data-dc-slot].dc-dragging{transition:none;z-index:10;pointer-events:none}',
    '[data-dc-slot].dc-dragging .dc-card{box-shadow:0 12px 40px rgba(0,0,0,.25),0 0 0 2px #c96442;transform:scale(1.02)}',
    '.dc-card{transition:box-shadow .15s,transform .15s}',
    '.dc-card *{scrollbar-width:none}',
    '.dc-card *::-webkit-scrollbar{display:none}',
    '.dc-labelrow{display:flex;align-items:center;gap:4px;height:24px}',
    '.dc-grip{cursor:grab;display:flex;align-items:center;padding:5px 4px;border-radius:4px;transition:background .12s}',
    '.dc-grip:hover{background:rgba(0,0,0,.08)}',
    '.dc-grip:active{cursor:grabbing}',
    '.dc-labeltext{cursor:pointer;border-radius:4px;padding:3px 6px;display:flex;align-items:center;transition:background .12s}',
    '.dc-labeltext:hover{background:rgba(0,0,0,.05)}',
    '.dc-expand{position:absolute;bottom:100%;right:0;margin-bottom:5px;z-index:2;opacity:0;transition:opacity .12s,background .12s;',
    '  width:22px;height:22px;border-radius:5px;border:none;cursor:pointer;padding:0;',
    '  background:transparent;color:rgba(60,50,40,.7);display:flex;align-items:center;justify-content:center}',
    '.dc-expand:hover{background:rgba(0,0,0,.06);color:#2a251f}',
    '[data-dc-slot]:hover .dc-expand{opacity:1}',
  ].join('\n');
  document.head.appendChild(s);
}

const DCCtx = React.createContext(null);

// ─────────────────────────────────────────────────────────────
// DesignCanvas — stateful wrapper around the pan/zoom viewport.
// Owns runtime state (per-section order, renamed titles/labels, focused
// artboard). Order/titles/labels persist to a .design-canvas.state.json
// sidecar next to the HTML. Reads go via plain fetch() so the saved
// arrangement is visible anywhere the HTML + sidecar are served together
// (omelette preview, direct link, downloaded zip). Writes go through the
// host's window.omelette bridge — editing requires the omelette runtime.
// Focus is ephemeral.
// ─────────────────────────────────────────────────────────────
const DC_STATE_FILE = '.design-canvas.state.json';

function DesignCanvas({ children, minScale, maxScale, style }) {
  const [state, setState] = React.useState({ sections: {}, focus: null });
  // Hold rendering until the sidecar read settles so the saved order/titles
  // appear on first paint (no source-order flash). didRead gates writes until
  // the read settles so the empty initial state can't clobber a slow read;
  // skipNextWrite suppresses the one echo-write that would otherwise follow
  // hydration.
  const [ready, setReady] = React.useState(false);
  const didRead = React.useRef(false);
  const skipNextWrite = React.useRef(false);

  React.useEffect(() => {
    let off = false;
    fetch('./' + DC_STATE_FILE)
      .then((r) => (r.ok ? r.json() : null))
      .then((saved) => {
        if (off || !saved || !saved.sections) return;
        skipNextWrite.current = true;
        setState((s) => ({ ...s, sections: saved.sections }));
      })
      .catch(() => {})
      .finally(() => { didRead.current = true; if (!off) setReady(true); });
    const t = setTimeout(() => { if (!off) setReady(true); }, 150);
    return () => { off = true; clearTimeout(t); };
  }, []);

  React.useEffect(() => {
    if (!didRead.current) return;
    if (skipNextWrite.current) { skipNextWrite.current = false; return; }
    const t = setTimeout(() => {
      window.omelette?.writeFile(DC_STATE_FILE, JSON.stringify({ sections: state.sections })).catch(() => {});
    }, 250);
    return () => clearTimeout(t);
  }, [state.sections]);

  // Build registries synchronously from children so FocusOverlay can read
  // them in the same render. Only direct DCSection > DCArtboard children are
  // walked — wrapping them in other elements opts out of focus/reorder.
  const registry = {};     // slotId -> { sectionId, artboard }
  const sectionMeta = {};  // sectionId -> { title, subtitle, slotIds[] }
  const sectionOrder = [];
  React.Children.forEach(children, (sec) => {
    if (!sec || sec.type !== DCSection) return;
    const sid = sec.props.id ?? sec.props.title;
    if (!sid) return;
    sectionOrder.push(sid);
    const persisted = state.sections[sid] || {};
    const srcIds = [];
    React.Children.forEach(sec.props.children, (ab) => {
      if (!ab || ab.type !== DCArtboard) return;
      const aid = ab.props.id ?? ab.props.label;
      if (!aid) return;
      registry[`${sid}/${aid}`] = { sectionId: sid, artboard: ab };
      srcIds.push(aid);
    });
    const kept = (persisted.order || []).filter((k) => srcIds.includes(k));
    sectionMeta[sid] = {
      title: persisted.title ?? sec.props.title,
      subtitle: sec.props.subtitle,
      slotIds: [...kept, ...srcIds.filter((k) => !kept.includes(k))],
    };
  });

  const api = React.useMemo(() => ({
    state,
    section: (id) => state.sections[id] || {},
    patchSection: (id, p) => setState((s) => ({
      ...s,
      sections: { ...s.sections, [id]: { ...s.sections[id], ...(typeof p === 'function' ? p(s.sections[id] || {}) : p) } },
    })),
    setFocus: (slotId) => setState((s) => ({ ...s, focus: slotId })),
  }), [state]);

  // Esc exits focus; any outside pointerdown commits an in-progress rename.
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') api.setFocus(null); };
    const onPd = (e) => {
      const ae = document.activeElement;
      if (ae && ae.isContentEditable && !ae.contains(e.target)) ae.blur();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPd, true);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPd, true);
    };
  }, [api]);

  return (
    <DCCtx.Provider value={api}>
      <DCViewport minScale={minScale} maxScale={maxScale} style={style}>{ready && children}</DCViewport>
      {state.focus && registry[state.focus] && (
        <DCFocusOverlay entry={registry[state.focus]} sectionMeta={sectionMeta} sectionOrder={sectionOrder} />
      )}
    </DCCtx.Provider>
  );
}

// ─────────────────────────────────────────────────────────────
// DCViewport — transform-based pan/zoom (internal)
//
// Input mapping (Figma-style):
//   • trackpad pinch  → zoom   (ctrlKey wheel; Safari gesture* events)
//   • trackpad scroll → pan    (two-finger)
//   • mouse wheel     → zoom   (notched; distinguished from trackpad scroll)
//   • middle-drag / primary-drag-on-bg → pan
//
// Transform state lives in a ref and is written straight to the DOM
// (translate3d + will-change) so wheel ticks don't go through React —
// keeps pans at 60fps on dense canvases.
// ─────────────────────────────────────────────────────────────
function DCViewport({ children, minScale = 0.1, maxScale = 8, style = {} }) {
  const vpRef = React.useRef(null);
  const worldRef = React.useRef(null);
  const tf = React.useRef({ x: 0, y: 0, scale: 1 });

  const apply = React.useCallback(() => {
    const { x, y, scale } = tf.current;
    const el = worldRef.current;
    if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  }, []);

  React.useEffect(() => {
    const vp = vpRef.current;
    if (!vp) return;

    const zoomAt = (cx, cy, factor) => {
      const r = vp.getBoundingClientRect();
      const px = cx - r.left, py = cy - r.top;
      const t = tf.current;
      const next = Math.min(maxScale, Math.max(minScale, t.scale * factor));
      const k = next / t.scale;
      // keep the world point under the cursor fixed
      t.x = px - (px - t.x) * k;
      t.y = py - (py - t.y) * k;
      t.scale = next;
      apply();
    };

    // Mouse-wheel vs trackpad-scroll heuristic. A physical wheel sends
    // line-mode deltas (Firefox) or large integer pixel deltas with no X
    // component (Chrome/Safari, typically multiples of 100/120). Trackpad
    // two-finger scroll sends small/fractional pixel deltas, often with
    // non-zero deltaX. ctrlKey is set by the browser for trackpad pinch.
    const isMouseWheel = (e) =>
      e.deltaMode !== 0 ||
      (e.deltaX === 0 && Number.isInteger(e.deltaY) && Math.abs(e.deltaY) >= 40);

    const onWheel = (e) => {
      e.preventDefault();
      if (isGesturing) return; // Safari: gesture* owns the pinch — discard concurrent wheels
      if (e.ctrlKey) {
        // trackpad pinch (or explicit ctrl+wheel)
        zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01));
      } else if (isMouseWheel(e)) {
        // notched mouse wheel — fixed-ratio step per click
        zoomAt(e.clientX, e.clientY, Math.exp(-Math.sign(e.deltaY) * 0.18));
      } else {
        // trackpad two-finger scroll — pan
        tf.current.x -= e.deltaX;
        tf.current.y -= e.deltaY;
        apply();
      }
    };

    // Safari sends native gesture* events for trackpad pinch with a smooth
    // e.scale; preferring these over the ctrl+wheel fallback gives a much
    // better feel there. No-ops on other browsers. Safari also fires
    // ctrlKey wheel events during the same pinch — isGesturing makes
    // onWheel drop those entirely so they neither zoom nor pan.
    let gsBase = 1;
    let isGesturing = false;
    const onGestureStart = (e) => { e.preventDefault(); isGesturing = true; gsBase = tf.current.scale; };
    const onGestureChange = (e) => {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, (gsBase * e.scale) / tf.current.scale);
    };
    const onGestureEnd = (e) => { e.preventDefault(); isGesturing = false; };

    // Drag-pan: middle button anywhere, or primary button on canvas
    // background (anything that isn't an artboard or an inline editor).
    let drag = null;
    const onPointerDown = (e) => {
      const onBg = !e.target.closest('[data-dc-slot], .dc-editable');
      if (!(e.button === 1 || (e.button === 0 && onBg))) return;
      e.preventDefault();
      vp.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, lx: e.clientX, ly: e.clientY };
      vp.style.cursor = 'grabbing';
    };
    const onPointerMove = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      tf.current.x += e.clientX - drag.lx;
      tf.current.y += e.clientY - drag.ly;
      drag.lx = e.clientX; drag.ly = e.clientY;
      apply();
    };
    const onPointerUp = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      vp.releasePointerCapture(e.pointerId);
      drag = null;
      vp.style.cursor = '';
    };

    vp.addEventListener('wheel', onWheel, { passive: false });
    vp.addEventListener('gesturestart', onGestureStart, { passive: false });
    vp.addEventListener('gesturechange', onGestureChange, { passive: false });
    vp.addEventListener('gestureend', onGestureEnd, { passive: false });
    vp.addEventListener('pointerdown', onPointerDown);
    vp.addEventListener('pointermove', onPointerMove);
    vp.addEventListener('pointerup', onPointerUp);
    vp.addEventListener('pointercancel', onPointerUp);
    return () => {
      vp.removeEventListener('wheel', onWheel);
      vp.removeEventListener('gesturestart', onGestureStart);
      vp.removeEventListener('gesturechange', onGestureChange);
      vp.removeEventListener('gestureend', onGestureEnd);
      vp.removeEventListener('pointerdown', onPointerDown);
      vp.removeEventListener('pointermove', onPointerMove);
      vp.removeEventListener('pointerup', onPointerUp);
      vp.removeEventListener('pointercancel', onPointerUp);
    };
  }, [apply, minScale, maxScale]);

  const gridSvg = `url("data:image/svg+xml,%3Csvg width='120' height='120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M120 0H0v120' fill='none' stroke='${encodeURIComponent(DC.grid)}' stroke-width='1'/%3E%3C/svg%3E")`;
  return (
    <div
      ref={vpRef}
      className="design-canvas"
      style={{
        height: '100vh', width: '100vw',
        background: DC.bg,
        overflow: 'hidden',
        overscrollBehavior: 'none',
        touchAction: 'none',
        position: 'relative',
        fontFamily: DC.font,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <div
        ref={worldRef}
        style={{
          position: 'absolute', top: 0, left: 0,
          transformOrigin: '0 0',
          willChange: 'transform',
          width: 'max-content', minWidth: '100%',
          minHeight: '100%',
          padding: '60px 0 80px',
        }}
      >
        <div style={{ position: 'absolute', inset: -6000, backgroundImage: gridSvg, backgroundSize: '120px 120px', pointerEvents: 'none', zIndex: -1 }} />
        {children}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// DCSection — editable title + h-row of artboards in persisted order
// ─────────────────────────────────────────────────────────────
function DCSection({ id, title, subtitle, children, gap = 48 }) {
  const ctx = React.useContext(DCCtx);
  const sid = id ?? title;
  const all = React.Children.toArray(children);
  const artboards = all.filter((c) => c && c.type === DCArtboard);
  const rest = all.filter((c) => !(c && c.type === DCArtboard));
  const srcOrder = artboards.map((a) => a.props.id ?? a.props.label);
  const sec = (ctx && sid && ctx.section(sid)) || {};

  const order = React.useMemo(() => {
    const kept = (sec.order || []).filter((k) => srcOrder.includes(k));
    return [...kept, ...srcOrder.filter((k) => !kept.includes(k))];
  }, [sec.order, srcOrder.join('|')]);

  const byId = Object.fromEntries(artboards.map((a) => [a.props.id ?? a.props.label, a]));

  return (
    <div data-dc-section={sid} style={{ marginBottom: 80, position: 'relative' }}>
      <div style={{ padding: '0 60px 56px' }}>
        <DCEditable tag="div" value={sec.title ?? title}
          onChange={(v) => ctx && sid && ctx.patchSection(sid, { title: v })}
          style={{ fontSize: 28, fontWeight: 600, color: DC.title, letterSpacing: -0.4, marginBottom: 6, display: 'inline-block' }} />
        {subtitle && <div style={{ fontSize: 16, color: DC.subtitle }}>{subtitle}</div>}
      </div>
      <div style={{ display: 'flex', gap, padding: '0 60px', alignItems: 'flex-start', width: 'max-content' }}>
        {order.map((k) => (
          <DCArtboardFrame key={k} sectionId={sid} artboard={byId[k]} order={order}
            label={(sec.labels || {})[k] ?? byId[k].props.label}
            onRename={(v) => ctx && ctx.patchSection(sid, (x) => ({ labels: { ...x.labels, [k]: v } }))}
            onReorder={(next) => ctx && ctx.patchSection(sid, { order: next })}
            onFocus={() => ctx && ctx.setFocus(`${sid}/${k}`)} />
        ))}
      </div>
      {rest}
    </div>
  );
}

// DCArtboard — marker; rendered by DCArtboardFrame via DCSection.
function DCArtboard() { return null; }

function DCArtboardFrame({ sectionId, artboard, label, order, onRename, onReorder, onFocus }) {
  const { id: rawId, label: rawLabel, width = 260, height = 480, children, style = {} } = artboard.props;
  const id = rawId ?? rawLabel;
  const ref = React.useRef(null);

  // Live drag-reorder: dragged card sticks to cursor; siblings slide into
  // their would-be slots in real time via transforms. DOM order only
  // changes on drop.
  const onGripDown = (e) => {
    e.preventDefault(); e.stopPropagation();
    const me = ref.current;
    // translateX is applied in local (pre-scale) space but pointer deltas and
    // getBoundingClientRect().left are screen-space — divide by the viewport's
    // current scale so the dragged card tracks the cursor at any zoom level.
    const scale = me.getBoundingClientRect().width / me.offsetWidth || 1;
    const peers = Array.from(document.querySelectorAll(`[data-dc-section="${sectionId}"] [data-dc-slot]`));
    const homes = peers.map((el) => ({ el, id: el.dataset.dcSlot, x: el.getBoundingClientRect().left }));
    const slotXs = homes.map((h) => h.x);
    const startIdx = order.indexOf(id);
    const startX = e.clientX;
    let liveOrder = order.slice();
    me.classList.add('dc-dragging');

    const layout = () => {
      for (const h of homes) {
        if (h.id === id) continue;
        const slot = liveOrder.indexOf(h.id);
        h.el.style.transform = `translateX(${(slotXs[slot] - h.x) / scale}px)`;
      }
    };

    const move = (ev) => {
      const dx = ev.clientX - startX;
      me.style.transform = `translateX(${dx / scale}px)`;
      const cur = homes[startIdx].x + dx;
      let nearest = 0, best = Infinity;
      for (let i = 0; i < slotXs.length; i++) {
        const d = Math.abs(slotXs[i] - cur);
        if (d < best) { best = d; nearest = i; }
      }
      if (liveOrder.indexOf(id) !== nearest) {
        liveOrder = order.filter((k) => k !== id);
        liveOrder.splice(nearest, 0, id);
        layout();
      }
    };

    const up = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      const finalSlot = liveOrder.indexOf(id);
      me.classList.remove('dc-dragging');
      me.style.transform = `translateX(${(slotXs[finalSlot] - homes[startIdx].x) / scale}px)`;
      // After the settle transition, kill transitions + clear transforms +
      // commit the reorder in the same frame so there's no visual snap-back.
      setTimeout(() => {
        for (const h of homes) { h.el.style.transition = 'none'; h.el.style.transform = ''; }
        if (liveOrder.join('|') !== order.join('|')) onReorder(liveOrder);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          for (const h of homes) h.el.style.transition = '';
        }));
      }, 180);
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  };

  return (
    <div ref={ref} data-dc-slot={id} style={{ position: 'relative', flexShrink: 0 }}>
      <div className="dc-labelrow" style={{ position: 'absolute', bottom: '100%', left: -4, marginBottom: 4, color: DC.label }}>
        <div className="dc-grip" onPointerDown={onGripDown} title="Drag to reorder">
          <svg width="9" height="13" viewBox="0 0 9 13" fill="currentColor"><circle cx="2" cy="2" r="1.1"/><circle cx="7" cy="2" r="1.1"/><circle cx="2" cy="6.5" r="1.1"/><circle cx="7" cy="6.5" r="1.1"/><circle cx="2" cy="11" r="1.1"/><circle cx="7" cy="11" r="1.1"/></svg>
        </div>
        <div className="dc-labeltext" onClick={onFocus} title="Click to focus">
          <DCEditable value={label} onChange={onRename} onClick={(e) => e.stopPropagation()}
            style={{ fontSize: 15, fontWeight: 500, color: DC.label, lineHeight: 1 }} />
        </div>
      </div>
      <button className="dc-expand" onClick={onFocus} onPointerDown={(e) => e.stopPropagation()} title="Focus">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M7 1h4v4M5 11H1V7M11 1L7.5 4.5M1 11l3.5-3.5"/></svg>
      </button>
      <div className="dc-card"
        style={{ borderRadius: 2, boxShadow: '0 1px 3px rgba(0,0,0,.08),0 4px 16px rgba(0,0,0,.06)', overflow: 'hidden', width, height, background: '#fff', ...style }}>
        {children || <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#bbb', fontSize: 13, fontFamily: DC.font }}>{id}</div>}
      </div>
    </div>
  );
}

// Inline rename — commits on blur or Enter.
function DCEditable({ value, onChange, style, tag = 'span', onClick }) {
  const T = tag;
  return (
    <T className="dc-editable" contentEditable suppressContentEditableWarning
      onClick={onClick}
      onPointerDown={(e) => e.stopPropagation()}
      onBlur={(e) => onChange && onChange(e.currentTarget.textContent)}
      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); } }}
      style={style}>{value}</T>
  );
}

// ─────────────────────────────────────────────────────────────
// Focus mode — overlay one artboard; ←/→ within section, ↑/↓ across
// sections, Esc or backdrop click to exit.
// ─────────────────────────────────────────────────────────────
function DCFocusOverlay({ entry, sectionMeta, sectionOrder }) {
  const ctx = React.useContext(DCCtx);
  const { sectionId, artboard } = entry;
  const sec = ctx.section(sectionId);
  const meta = sectionMeta[sectionId];
  const peers = meta.slotIds;
  const aid = artboard.props.id ?? artboard.props.label;
  const idx = peers.indexOf(aid);
  const secIdx = sectionOrder.indexOf(sectionId);

  const go = (d) => { const n = peers[(idx + d + peers.length) % peers.length]; if (n) ctx.setFocus(`${sectionId}/${n}`); };
  const goSection = (d) => {
    const ns = sectionOrder[(secIdx + d + sectionOrder.length) % sectionOrder.length];
    const first = sectionMeta[ns] && sectionMeta[ns].slotIds[0];
    if (first) ctx.setFocus(`${ns}/${first}`);
  };

  React.useEffect(() => {
    const k = (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowUp') { e.preventDefault(); goSection(-1); }
      if (e.key === 'ArrowDown') { e.preventDefault(); goSection(1); }
    };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  });

  const { width = 260, height = 480, children } = artboard.props;
  const [vp, setVp] = React.useState({ w: window.innerWidth, h: window.innerHeight });
  React.useEffect(() => { const r = () => setVp({ w: window.innerWidth, h: window.innerHeight }); window.addEventListener('resize', r); return () => window.removeEventListener('resize', r); }, []);
  const scale = Math.max(0.1, Math.min((vp.w - 200) / width, (vp.h - 260) / height, 2));

  const [ddOpen, setDd] = React.useState(false);
  const Arrow = ({ dir, onClick }) => (
    <button onClick={(e) => { e.stopPropagation(); onClick(); }}
      style={{ position: 'absolute', top: '50%', [dir]: 28, transform: 'translateY(-50%)',
        border: 'none', background: 'rgba(255,255,255,.08)', color: 'rgba(255,255,255,.9)',
        width: 44, height: 44, borderRadius: 22, fontSize: 18, cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background .15s' }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,.18)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,.08)')}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d={dir === 'left' ? 'M11 3L5 9l6 6' : 'M7 3l6 6-6 6'} /></svg>
    </button>
  );

  // Portal to body so position:fixed is the real viewport regardless of any
  // transform on DesignCanvas's ancestors (including the canvas zoom itself).
  return ReactDOM.createPortal(
    <div onClick={() => ctx.setFocus(null)}
      onWheel={(e) => e.preventDefault()}
      style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(24,20,16,.6)', backdropFilter: 'blur(14px)',
        fontFamily: DC.font, color: '#fff' }}>

      {/* top bar: section dropdown (left) · close (right) */}
      <div onClick={(e) => e.stopPropagation()}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 72, display: 'flex', alignItems: 'flex-start', padding: '16px 20px 0', gap: 16 }}>
        <div style={{ position: 'relative' }}>
          <button onClick={() => setDd((o) => !o)}
            style={{ border: 'none', background: 'transparent', color: '#fff', cursor: 'pointer', padding: '6px 8px',
              borderRadius: 6, textAlign: 'left', fontFamily: 'inherit' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18, fontWeight: 600, letterSpacing: -0.3 }}>{meta.title}</span>
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" style={{ opacity: .7 }}><path d="M2 4l3.5 3.5L9 4"/></svg>
            </span>
            {meta.subtitle && <span style={{ display: 'block', fontSize: 13, opacity: .6, fontWeight: 400, marginTop: 2 }}>{meta.subtitle}</span>}
          </button>
          {ddOpen && (
            <div style={{ position: 'absolute', top: '100%', left: 0, marginTop: 4, background: '#2a251f', borderRadius: 8,
              boxShadow: '0 8px 32px rgba(0,0,0,.4)', padding: 4, minWidth: 200, zIndex: 10 }}>
              {sectionOrder.map((sid) => (
                <button key={sid} onClick={() => { setDd(false); const f = sectionMeta[sid].slotIds[0]; if (f) ctx.setFocus(`${sid}/${f}`); }}
                  style={{ display: 'block', width: '100%', textAlign: 'left', border: 'none', cursor: 'pointer',
                    background: sid === sectionId ? 'rgba(255,255,255,.1)' : 'transparent', color: '#fff',
                    padding: '8px 12px', borderRadius: 5, fontSize: 14, fontWeight: sid === sectionId ? 600 : 400, fontFamily: 'inherit' }}>
                  {sectionMeta[sid].title}
                </button>
              ))}
            </div>
          )}
        </div>
        <div style={{ flex: 1 }} />
        <button onClick={() => ctx.setFocus(null)}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,.12)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          style={{ border: 'none', background: 'transparent', color: 'rgba(255,255,255,.7)', width: 32, height: 32,
            borderRadius: 16, fontSize: 20, cursor: 'pointer', lineHeight: 1, transition: 'background .12s' }}>×</button>
      </div>

      {/* card centered, label + index below — only the card itself stops
          propagation so any backdrop click (including the margins around
          the card) exits focus */}
      <div
        style={{ position: 'absolute', top: 64, bottom: 56, left: 100, right: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <div onClick={(e) => e.stopPropagation()} style={{ width: width * scale, height: height * scale, position: 'relative' }}>
          <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: 'top left', background: '#fff', borderRadius: 2, overflow: 'hidden',
            boxShadow: '0 20px 80px rgba(0,0,0,.4)' }}>
            {children || <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#bbb' }}>{aid}</div>}
          </div>
        </div>
        <div onClick={(e) => e.stopPropagation()} style={{ fontSize: 14, fontWeight: 500, opacity: .85, textAlign: 'center' }}>
          {(sec.labels || {})[aid] ?? artboard.props.label}
          <span style={{ opacity: .5, marginLeft: 10, fontVariantNumeric: 'tabular-nums' }}>{idx + 1} / {peers.length}</span>
        </div>
      </div>

      <Arrow dir="left" onClick={() => go(-1)} />
      <Arrow dir="right" onClick={() => go(1)} />

      {/* dots */}
      <div onClick={(e) => e.stopPropagation()}
        style={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8 }}>
        {peers.map((p, i) => (
          <button key={p} onClick={() => ctx.setFocus(`${sectionId}/${p}`)}
            style={{ border: 'none', padding: 0, cursor: 'pointer', width: 6, height: 6, borderRadius: 3,
              background: i === idx ? '#fff' : 'rgba(255,255,255,.3)' }} />
        ))}
      </div>
    </div>,
    document.body,
  );
}

// ─────────────────────────────────────────────────────────────
// Post-it — absolute-positioned sticky note
// ─────────────────────────────────────────────────────────────
function DCPostIt({ children, top, left, right, bottom, rotate = -2, width = 180 }) {
  return (
    <div style={{
      position: 'absolute', top, left, right, bottom, width,
      background: DC.postitBg, padding: '14px 16px',
      fontFamily: '"Comic Sans MS", "Marker Felt", "Segoe Print", cursive',
      fontSize: 14, lineHeight: 1.4, color: DC.postitText,
      boxShadow: '0 2px 8px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)',
      transform: `rotate(${rotate}deg)`,
      zIndex: 5,
    }}>{children}</div>
  );
}

Object.assign(window, { DesignCanvas, DCSection, DCArtboard, DCPostIt });



// === components ===
// NexusOps atomic UI components — React + inline styles
// (mocking Tailwind classes via inline styles since we're not running PostCSS)

const { useState, useRef, useEffect, forwardRef, useCallback } = React;

// ─────────────────────────────────────────────────────────────
// Tokens
// ─────────────────────────────────────────────────────────────
const NX = {
  // Slate
  slate950: '#020617',
  slate900: '#0f172a',
  slate800: '#1e293b',
  slate700: '#334155',
  slate600: '#475569',
  slate500: '#64748b',
  slate400: '#94a3b8',
  slate300: '#cbd5e1',
  slate200: '#e2e8f0',
  slate100: '#f1f5f9',
  // Emerald
  emerald600: '#059669',
  emerald500: '#10b981',
  emerald400: '#34d399',
  emerald300: '#6ee7b7',
  // Cyan
  cyan500: '#06b6d4',
  cyan400: '#22d3ee',
  // Coral / red
  red500: '#ef4444',
  red400: '#f87171',
  // Amber
  amber500: '#f59e0b',
  amber400: '#fbbf24',
  // Glass
  glassBg: 'rgba(255,255,255,0.05)',
  glassBgHover: 'rgba(255,255,255,0.08)',
  glassBorder: 'rgba(255,255,255,0.1)',
  glassBorderHover: 'rgba(255,255,255,0.18)',
  // Font
  font: '"Inter Tight", "Inter", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  mono: '"JetBrains Mono", "SF Mono", ui-monospace, monospace',
};

// ─────────────────────────────────────────────────────────────
// Inline icons (replacement for lucide-react)
// ─────────────────────────────────────────────────────────────
const Icon = ({ d, size = 16, strokeWidth = 2, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={strokeWidth}
    strokeLinecap="round" strokeLinejoin="round" style={style}>
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);
const ICONS = {
  loader: 'M21 12a9 9 0 1 1-6.219-8.56',
  check: 'M20 6L9 17l-5-5',
  x: ['M18 6L6 18', 'M6 6l12 12'],
  chevronDown: 'M6 9l6 6 6-6',
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'M21 21l-4.35-4.35'],
  mail: ['M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z', 'M22 6l-10 7L2 6'],
  alert: ['M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z', 'M12 9v4', 'M12 17h.01'],
  info: ['M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10z', 'M12 16v-4', 'M12 8h.01'],
  checkCircle: ['M22 11.08V12a10 10 0 1 1-5.93-9.14', 'M22 4L12 14.01l-3-3'],
  arrowRight: ['M5 12h14', 'M12 5l7 7-7 7'],
  trash: ['M3 6h18', 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6', 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2'],
  plus: ['M12 5v14', 'M5 12h14'],
  download: ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M7 10l5 5 5-5', 'M12 15V3'],
  user: ['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],
  lock: ['M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z', 'M7 11V7a5 5 0 0 1 10 0v4'],
};

// ─────────────────────────────────────────────────────────────
// cn helper
// ─────────────────────────────────────────────────────────────
const cn = (...parts) => parts.filter(Boolean).join(' ');

// ─────────────────────────────────────────────────────────────
// Spin keyframes injection
// ─────────────────────────────────────────────────────────────
if (typeof document !== 'undefined' && !document.getElementById('nx-anim')) {
  const s = document.createElement('style');
  s.id = 'nx-anim';
  s.textContent = `
    @keyframes nx-spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }
    @keyframes nx-pulse-dot { 0%,100%{opacity:1} 50%{opacity:.4} }
    @keyframes nx-progress { from{transform:scaleX(1)} to{transform:scaleX(0)} }
    @keyframes nx-fade-in { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
    @keyframes nx-scale-in { from{opacity:0;transform:scale(.95)} to{opacity:1;transform:scale(1)} }
    @keyframes nx-slide-right { from{opacity:0;transform:translateX(120%)} to{opacity:1;transform:translateX(0)} }
    .nx-input::placeholder { color: ${NX.slate500}; }
    .nx-scroll::-webkit-scrollbar { width: 6px; }
    .nx-scroll::-webkit-scrollbar-track { background: transparent; }
    .nx-scroll::-webkit-scrollbar-thumb { background: ${NX.slate700}; border-radius: 3px; }
  `;
  document.head.appendChild(s);
}

// ─────────────────────────────────────────────────────────────
// Button
// ─────────────────────────────────────────────────────────────
const BTN_VARIANTS = {
  primary: {
    bg: NX.emerald600, bgHover: NX.emerald500, color: '#fff',
    border: 'transparent', shadow: '0 4px 14px -2px rgba(16,185,129,.35), inset 0 1px 0 rgba(255,255,255,.15)',
  },
  secondary: {
    bg: NX.slate700, bgHover: NX.slate600, color: NX.slate100,
    border: 'rgba(255,255,255,.06)', shadow: 'inset 0 1px 0 rgba(255,255,255,.06)',
  },
  ghost: {
    bg: 'transparent', bgHover: 'rgba(255,255,255,.06)', color: NX.slate200,
    border: 'transparent', shadow: 'none',
  },
  danger: {
    bg: '#dc2626', bgHover: NX.red500, color: '#fff',
    border: 'transparent', shadow: '0 4px 14px -2px rgba(239,68,68,.4), inset 0 1px 0 rgba(255,255,255,.15)',
  },
};
const BTN_SIZES = {
  sm: { h: 32, px: 12, fs: 13, gap: 6, iconSize: 14, radius: 8 },
  md: { h: 40, px: 16, fs: 14, gap: 8, iconSize: 16, radius: 10 },
  lg: { h: 48, px: 20, fs: 15, gap: 10, iconSize: 18, radius: 12 },
};

const Button = forwardRef(({
  variant = 'primary', size = 'md', isLoading = false,
  leftIcon, rightIcon, disabled = false, children, onClick, style, ...rest
}, ref) => {
  const v = BTN_VARIANTS[variant];
  const s = BTN_SIZES[size];
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const isDisabled = disabled || isLoading;
  return (
    <button ref={ref} disabled={isDisabled} onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)} onMouseUp={() => setActive(false)}
      style={{
        height: s.h, padding: `0 ${s.px}px`, fontSize: s.fs, fontWeight: 500,
        fontFamily: NX.font, letterSpacing: '-0.005em',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: s.gap,
        background: hover && !isDisabled ? v.bgHover : v.bg, color: v.color,
        border: `1px solid ${v.border}`, borderRadius: s.radius,
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        opacity: isDisabled ? 0.55 : 1,
        boxShadow: v.shadow,
        transition: 'background-color 200ms ease, transform 120ms ease, box-shadow 200ms ease',
        transform: active && !isDisabled ? 'scale(0.98)' : 'scale(1)',
        whiteSpace: 'nowrap', userSelect: 'none', ...style,
      }} {...rest}>
      {isLoading ? (
        <Icon d={ICONS.loader} size={s.iconSize} style={{ animation: 'nx-spin 1s linear infinite' }} />
      ) : leftIcon ? <span style={{ display: 'inline-flex' }}>{leftIcon}</span> : null}
      {children}
      {!isLoading && rightIcon ? <span style={{ display: 'inline-flex' }}>{rightIcon}</span> : null}
    </button>
  );
});
Button.displayName = 'Button';

// ─────────────────────────────────────────────────────────────
// Input
// ─────────────────────────────────────────────────────────────
const Input = forwardRef(({
  label, error, helperText, leftIcon, type = 'text', placeholder, value, onChange,
  disabled, style, ...rest
}, ref) => {
  const [focus, setFocus] = useState(false);
  const id = useRef(`nx-input-${Math.random().toString(36).slice(2, 8)}`).current;
  const ringColor = error ? 'rgba(248,113,113,.5)' : 'rgba(16,185,129,.5)';
  const borderColor = error
    ? 'rgba(248,113,113,.5)'
    : focus ? 'rgba(16,185,129,.5)' : NX.glassBorder;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: NX.font, ...style }}>
      {label && (
        <label htmlFor={id} style={{ fontSize: 13, fontWeight: 500, color: NX.slate300, letterSpacing: '-0.005em' }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        {leftIcon && (
          <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
            color: focus ? NX.emerald400 : NX.slate400, transition: 'color 200ms', pointerEvents: 'none', display: 'inline-flex' }}>
            {leftIcon}
          </span>
        )}
        <input ref={ref} id={id} type={type} placeholder={placeholder}
          value={value} onChange={onChange} disabled={disabled}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          className="nx-input"
          style={{
            width: '100%', height: 40,
            padding: leftIcon ? '0 14px 0 38px' : '0 14px',
            background: NX.glassBg, backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: `1px solid ${borderColor}`, borderRadius: 10,
            color: NX.slate100, fontSize: 14, fontFamily: NX.font,
            outline: 'none', transition: 'border-color 180ms, box-shadow 180ms',
            boxShadow: focus || error ? `0 0 0 3px ${ringColor}` : 'none',
            opacity: disabled ? 0.5 : 1, cursor: disabled ? 'not-allowed' : 'text',
            boxSizing: 'border-box',
          }} {...rest} />
      </div>
      {error ? (
        <div style={{ animation: 'nx-fade-in 200ms ease-out',
          fontSize: 12, color: NX.red400, display: 'flex', alignItems: 'center', gap: 4 }}>
          <Icon d={ICONS.alert} size={12} /> {error}
        </div>
      ) : helperText ? (
        <div style={{ fontSize: 12, color: NX.slate500 }}>{helperText}</div>
      ) : null}
    </div>
  );
});
Input.displayName = 'Input';

// ─────────────────────────────────────────────────────────────
// Badge
// ─────────────────────────────────────────────────────────────
const BADGE_VARIANTS = {
  success: { fg: NX.emerald400, dot: NX.emerald500, bg: 'rgba(16,185,129,.15)' },
  warning: { fg: NX.amber400, dot: NX.amber500, bg: 'rgba(245,158,11,.15)' },
  danger:  { fg: NX.red400,    dot: NX.red500,    bg: 'rgba(239,68,68,.15)' },
  info:    { fg: NX.cyan400,   dot: NX.cyan500,   bg: 'rgba(6,182,212,.15)' },
  neutral: { fg: NX.slate300,  dot: NX.slate400,  bg: 'rgba(148,163,184,.15)' },
};
const BADGE_SIZES = {
  sm: { fs: 11, h: 20, px: 8, dot: 5, gap: 5, radius: 5 },
  md: { fs: 12, h: 24, px: 10, dot: 6, gap: 6, radius: 6 },
};
const Badge = forwardRef(({ variant = 'neutral', size = 'md', pulse = false, children, style, ...rest }, ref) => {
  const v = BADGE_VARIANTS[variant];
  const s = BADGE_SIZES[size];
  return (
    <span ref={ref} style={{
      display: 'inline-flex', alignItems: 'center', gap: s.gap,
      height: s.h, padding: `0 ${s.px}px`,
      fontSize: s.fs, fontWeight: 500, fontFamily: NX.font,
      letterSpacing: '0.01em', color: v.fg, background: v.bg,
      border: `1px solid ${v.bg}`, borderRadius: s.radius,
      whiteSpace: 'nowrap', ...style,
    }} {...rest}>
      {pulse && (
        <span style={{ position: 'relative', width: s.dot, height: s.dot }}>
          <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: v.dot,
            animation: 'nx-pulse-dot 1.6s ease-in-out infinite' }} />
          <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: v.dot, opacity: .4,
            animation: 'nx-pulse-dot 1.6s ease-in-out infinite', transform: 'scale(1.6)' }} />
        </span>
      )}
      {children}
    </span>
  );
});
Badge.displayName = 'Badge';

// ─────────────────────────────────────────────────────────────
// Select (custom dropdown — single + multi + searchable)
// ─────────────────────────────────────────────────────────────
const Select = forwardRef(({
  options = [], value, onChange, placeholder = 'Select…',
  label, error, searchable = false, multi = false, disabled = false, style,
}, ref) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlight, setHighlight] = useState(0);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);

  const isSelected = (v) => multi ? Array.isArray(value) && value.includes(v) : value === v;
  const filtered = searchable && query
    ? options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))
    : options;

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (triggerRef.current?.contains(e.target)) return;
      if (panelRef.current?.contains(e.target)) return;
      setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); triggerRef.current?.focus(); }
      if (e.key === 'ArrowDown') { e.preventDefault(); setHighlight((h) => Math.min(filtered.length - 1, h + 1)); }
      if (e.key === 'ArrowUp') { e.preventDefault(); setHighlight((h) => Math.max(0, h - 1)); }
      if (e.key === 'Enter') { e.preventDefault(); const opt = filtered[highlight]; if (opt) pick(opt.value); }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open, filtered, highlight]);

  const pick = (v) => {
    if (multi) {
      const arr = Array.isArray(value) ? value : [];
      onChange?.(arr/Users/hapsarilaksmi/Downloads/NexusOps_Complete_Build_Guide.md /Users/hapsarilaksmi/Downloads/NexusOps_PRD_v3.docx.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
    } else {
      onChange?.(v); setOpen(false); setQuery('');
    }
  };

  const removeChip = (e, v) => {
    e.stopPropagation();
    onChange?.((Array.isArray(value) ? value : []).filter((x) => x !== v));
  };

  const triggerLabel = () => {
    if (multi) {
      const arr = Array.isArray(value) ? value : [];
      if (!arr.length) return <span style={{ color: NX.slate500 }}>{placeholder}</span>;
      return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, flex: 1 }}>
          {arr.map((v) => {
            const opt = options.find((o) => o.value === v);
            return (
              <span key={v} style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                background: 'rgba(16,185,129,.18)', color: NX.emerald300,
                fontSize: 12, padding: '2px 4px 2px 8px', borderRadius: 4,
                border: '1px solid rgba(16,185,129,.25)', height: 22,
              }}>
                {opt?.label ?? v}
                <button onClick={(e) => removeChip(e, v)} style={{
                  background: 'transparent', border: 'none', color: NX.emerald300,
                  cursor: 'pointer', padding: 2, display: 'inline-flex', borderRadius: 3,
                }}><Icon d={ICONS.x} size={11} /></button>
              </span>
            );
          })}
        </div>
      );
    }
    const opt = options.find((o) => o.value === value);
    return opt ? <span style={{ color: NX.slate100 }}>{opt.label}</span>
                : <span style={{ color: NX.slate500 }}>{placeholder}</span>;
  };

  const borderColor = error
    ? 'rgba(248,113,113,.5)'
    : open ? 'rgba(16,185,129,.5)' : NX.glassBorder;

  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: NX.font, position: 'relative', ...style }}>
      {label && (
        <label style={{ fontSize: 13, fontWeight: 500, color: NX.slate300 }}>{label}</label>
      )}
      <button ref={triggerRef} type="button" onClick={() => !disabled && setOpen((o) => !o)}
        disabled={disabled}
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
        <Icon d={ICONS.chevronDown} size={16} style={{
          color: NX.slate400, transition: 'transform 180ms',
          transform: open ? 'rotate(180deg)' : 'none',
        }} />
      </button>
      {open && (
        <div ref={panelRef} style={{
          position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 6, zIndex: 50,
          background: NX.slate900, border: `1px solid ${NX.slate700}`, borderRadius: 10,
          boxShadow: '0 20px 40px -12px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.04)',
          animation: 'nx-scale-in 140ms ease-out', transformOrigin: 'top center',
          overflow: 'hidden',
        }}>
          {searchable && (
            <div style={{ padding: 8, borderBottom: `1px solid ${NX.slate800}`, position: 'relative' }}>
              <Icon d={ICONS.search} size={14}
                style={{ position: 'absolute', left: 18, top: '50%', transform: 'translateY(-50%)', color: NX.slate500 }} />
              <input autoFocus value={query} onChange={(e) => { setQuery(e.target.value); setHighlight(0); }}
                placeholder="Search…" className="nx-input"
                style={{ width: '100%', height: 32, padding: '0 10px 0 32px',
                  background: NX.slate800, border: `1px solid ${NX.slate700}`, borderRadius: 6,
                  color: NX.slate100, fontSize: 13, fontFamily: NX.font, outline: 'none',
                  boxSizing: 'border-box' }} />
            </div>
          )}
          <div className="nx-scroll" style={{ maxHeight: 240, overflowY: 'auto', padding: 4 }}>
            {filtered.length === 0 ? (
              <div style={{ padding: '12px 12px', fontSize: 13, color: NX.slate500, textAlign: 'center' }}>No results</div>
            ) : filtered.map((opt, i) => {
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
        <div style={{ animation: 'nx-fade-in 200ms ease-out',
          fontSize: 12, color: NX.red400, display: 'flex', alignItems: 'center', gap: 4 }}>
          <Icon d={ICONS.alert} size={12} /> {error}
        </div>
      )}
    </div>
  );
});
Select.displayName = 'Select';

// ─────────────────────────────────────────────────────────────
// Toast system
// ─────────────────────────────────────────────────────────────
const TOAST_VARIANTS = {
  success: { icon: ICONS.checkCircle, color: NX.emerald400, bar: NX.emerald500, ring: 'rgba(16,185,129,.2)' },
  error:   { icon: ICONS.alert,       color: NX.red400,     bar: NX.red500,     ring: 'rgba(239,68,68,.2)' },
  warning: { icon: ICONS.alert,       color: NX.amber400,   bar: NX.amber500,   ring: 'rgba(245,158,11,.2)' },
  info:    { icon: ICONS.info,        color: NX.cyan400,    bar: NX.cyan500,    ring: 'rgba(6,182,212,.2)' },
};

// Singleton store (zustand-flavored)
const toastStore = (() => {
  let toasts = [];
  const listeners = new Set();
  let idc = 0;
  const emit = () => listeners.forEach((l) => l(toasts));
  return {
    subscribe(fn) { listeners.add(fn); fn(toasts); return () => listeners.delete(fn); },
    addToast(t) {
      const id = ++idc;
      const toast = { id, duration: 4500, ...t };
      toasts = [...toasts, toast].slice(-5);
      emit();
      if (toast.duration > 0) {
        setTimeout(() => this.removeToast(id), toast.duration);
      }
      return id;
    },
    removeToast(id) { toasts = toasts.filter((t) => t.id !== id); emit(); },
    clearAll() { toasts = []; emit(); },
  };
})();

const toast = {
  success: (msg, opts = {}) => toastStore.addToast({ variant: 'success', message: msg, ...opts }),
  error:   (msg, opts = {}) => toastStore.addToast({ variant: 'error',   message: msg, ...opts }),
  warning: (msg, opts = {}) => toastStore.addToast({ variant: 'warning', message: msg, ...opts }),
  info:    (msg, opts = {}) => toastStore.addToast({ variant: 'info',    message: msg, ...opts }),
};

function Toast({ toast: t, onDismiss }) {
  const v = TOAST_VARIANTS[t.variant];
  const [leaving, setLeaving] = useState(false);
  const dismiss = () => { setLeaving(true); setTimeout(() => onDismiss(t.id), 200); };
  return (
    <div style={{
      animation: leaving
        ? 'nx-slide-right 200ms ease-in reverse'
        : 'nx-slide-right 280ms cubic-bezier(.2,.7,.3,1)',
      background: 'rgba(15,23,42,.85)',
      backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
      border: `1px solid ${v.ring}`, borderRadius: 12,
      boxShadow: `0 12px 32px -8px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.04), inset 0 1px 0 rgba(255,255,255,.06)`,
      width: 360, padding: '12px 14px', position: 'relative', overflow: 'hidden',
      display: 'flex', gap: 12, alignItems: 'flex-start',
      fontFamily: NX.font, color: NX.slate100,
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: 8, flexShrink: 0,
        background: v.ring, color: v.color,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon d={v.icon} size={16} />
      </div>
      <div style={{ flex: 1, minWidth: 0, paddingTop: 4 }}>
        <div style={{ fontSize: 13.5, fontWeight: 500, lineHeight: 1.4, color: NX.slate100 }}>
          {t.message}
        </div>
        {t.action && (
          <button onClick={() => { t.action.onClick?.(); dismiss(); }}
            style={{
              marginTop: 8, background: 'transparent', border: 'none', padding: 0,
              color: v.color, fontSize: 12.5, fontWeight: 600, cursor: 'pointer',
              fontFamily: NX.font, display: 'inline-flex', alignItems: 'center', gap: 4,
            }}>
            {t.action.label} <Icon d={ICONS.arrowRight} size={12} />
          </button>
        )}
      </div>
      <button onClick={dismiss} style={{
        background: 'transparent', border: 'none', cursor: 'pointer',
        color: NX.slate500, padding: 2, marginTop: 4, display: 'inline-flex', borderRadius: 4,
      }}><Icon d={ICONS.x} size={14} /></button>
      {t.duration > 0 && (
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 2,
          background: v.bar, transformOrigin: 'left',
          animation: `nx-progress ${t.duration}ms linear forwards`,
        }} />
      )}
    </div>
  );
}

function ToastContainer() {
  const [list, setList] = useState([]);
  useEffect(() => toastStore.subscribe(setList), []);
  return (
    <div style={{
      position: 'fixed', bottom: 20, right: 20, zIndex: 1000,
      display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-end',
      pointerEvents: 'none',
    }}>
      {list.map((t) => (
        <div key={t.id} style={{ pointerEvents: 'auto' }}>
          <Toast toast={t} onDismiss={(id) => toastStore.removeToast(id)} />
        </div>
      ))}
    </div>
  );
}

Object.assign(window, {
  NX, Icon, ICONS, cn,
  Button, Input, Badge, Select,
  Toast, ToastContainer, toast, toastStore,
});


// === artboards ===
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
