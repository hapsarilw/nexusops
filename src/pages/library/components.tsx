'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/badge';
import { ToastContainer } from '@/components/toast';
import { ButtonArtboard, InputArtboard, BadgeArtboard, SelectArtboard, ToastArtboard, ComposedArtboard } from '@/components/library-demo/artboards';
import { FONT, MONO } from '@/components/library-demo/artboard.static';

const PAGE_BG = `
  radial-gradient(ellipse at 0% 0%, rgba(5,150,105,.05), transparent 50%),
  radial-gradient(ellipse at 100% 100%, rgba(8,145,178,.04), transparent 50%),
  #f8fafc
`;

const SECTION_TITLE: CSSProperties = {
  fontSize: 13, fontWeight: 600, letterSpacing: '0.14em',
  textTransform: 'uppercase', color: '#94a3b8',
  fontFamily: MONO,
  margin: '64px 0 20px', paddingBottom: 12, borderBottom: '1px solid rgba(0,0,0,0.06)',
};

const ARTBOARD: CSSProperties = {
  background: '#ffffff', border: '1px solid rgba(0,0,0,0.06)',
  borderRadius: 14, overflow: 'hidden', minHeight: 560,
  boxShadow: '0 4px 24px -8px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.06)',
};

const ARTBOARD_TALL: CSSProperties = { ...ARTBOARD, minHeight: 620 };

const NAV_LINK: CSSProperties = { padding: '8px 14px', borderRadius: 7, fontSize: 13, fontWeight: 500, color: '#64748b', textDecoration: 'none', display: 'block' };

const NAV_ACTIVE: CSSProperties = { ...NAV_LINK, background: 'rgba(5,150,105,0.1)', color: '#059669' };

export default function ComponentsPage() {
  return (
    <>
      <div style={{ minHeight: '100vh', background: PAGE_BG, backgroundAttachment: 'fixed', fontFamily: FONT, color: '#1e293b' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '56px 32px 96px' }}>

          <header style={{ marginBottom: 56, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 32, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 320 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg,#34d399,#06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px -2px rgba(16,185,129,.5)' }}>
                  <svg viewBox="0 0 14 14" fill="none" width="16" height="16">
                    <path d="M2 7L7 2L12 7L7 12L2 7Z" fill="#020617" />
                    <circle cx="7" cy="7" r="1.6" fill="#020617" />
                  </svg>
                </div>
                <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', color: '#0f172a' }}>NexusOps</span>
                <Badge variant="success" size="sm" pulse>Live</Badge>
              </div>
              <div style={{ fontFamily: MONO, fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', color: '#059669', textTransform: 'uppercase', marginBottom: 14 }}>UI · Atomic Components</div>
              <h1 style={{ fontSize: 42, fontWeight: 600, letterSpacing: '-0.025em', lineHeight: 1.05, color: '#0f172a', margin: '0 0 6px' }}>
                The base layer. <span style={{ fontWeight: 300, color: '#64748b' }}>Glass, emerald, motion.</span>
              </h1>
              <p style={{ fontSize: 16, color: '#64748b', maxWidth: 640, lineHeight: 1.55, margin: 0 }}>
                Five load-bearing primitives — Button, Input, Badge, Select, Toast — and the composition that proves they earn their keep.
              </p>
            </div>
            <nav style={{ display: 'flex', gap: 4, padding: 4, background: 'rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 10 }}>
              <Link href="/library/components" style={NAV_ACTIVE}>Atoms</Link>
            </nav>
          </header>

          <div style={SECTION_TITLE}>Primitives</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: 20 }}>
            <div style={ARTBOARD}><ButtonArtboard /></div>
            <div style={ARTBOARD}><InputArtboard /></div>
            <div style={ARTBOARD_TALL}><BadgeArtboard /></div>
          </div>

          <div style={SECTION_TITLE}>Advanced</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: 20 }}>
            <div style={ARTBOARD_TALL}><SelectArtboard /></div>
            <div style={ARTBOARD_TALL}><ToastArtboard /></div>
          </div>

          <div style={SECTION_TITLE}>In context</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(520px, 1fr))', gap: 20 }}>
            <div style={ARTBOARD_TALL}><ComposedArtboard /></div>
          </div>

        </div>
      </div>
      <ToastContainer />
    </>
  );
}
