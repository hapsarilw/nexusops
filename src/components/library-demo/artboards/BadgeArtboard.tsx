'use client';

import { Badge } from '@/components/badge';
import { Frame, Stack, SubLabel, Row, MONO } from '../artboard.static';

export function BadgeArtboard() {
  return (
    <Frame>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.12em', color: '#64748b', textTransform: 'uppercase', fontFamily: MONO }}>Badge</div>
        <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>Status pills with optional pulse</div>
      </div>
      <Stack gap={22}>
        <div>
          <SubLabel>VARIANTS</SubLabel>
          <Row gap={8}>
            <Badge variant="success">Healthy</Badge>
            <Badge variant="warning">Degraded</Badge>
            <Badge variant="danger">Outage</Badge>
            <Badge variant="info">Syncing</Badge>
            <Badge variant="neutral">Idle</Badge>
          </Row>
        </div>
        <div>
          <SubLabel>WITH PULSE DOT</SubLabel>
          <Row gap={8}>
            <Badge variant="success" pulse>Live</Badge>
            <Badge variant="warning" pulse>Throttled</Badge>
            <Badge variant="danger" pulse>Failing</Badge>
            <Badge variant="info" pulse>Building</Badge>
          </Row>
        </div>
        <div>
          <SubLabel>SIZES</SubLabel>
          <Row gap={8} align="center">
            <Badge variant="success" size="sm" pulse>sm</Badge>
            <Badge variant="success" size="md" pulse>md</Badge>
          </Row>
        </div>
        <div>
          <SubLabel>IN CONTEXT</SubLabel>
          <div style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 12, padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {([
              ['api.nexusops.io',     'success', 'Healthy',   true],
              ['worker-eu-west-1',   'warning', 'High load', false],
              ['queue.nexusops.io',  'danger',  'Failing',   true],
              ['analytics-pipeline', 'info',    'Indexing',  true],
            ] as [string, 'success' | 'warning' | 'danger' | 'info', string, boolean][]).map(([name, v, label, pulse]) => (
              <div key={name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13 }}>
                <span style={{ fontFamily: MONO, color: '#334155' }}>{name}</span>
                <Badge variant={v} size="sm" pulse={pulse}>{label}</Badge>
              </div>
            ))}
          </div>
        </div>
      </Stack>
    </Frame>
  );
}
