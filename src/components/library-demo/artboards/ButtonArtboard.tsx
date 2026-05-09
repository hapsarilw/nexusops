'use client';

import { useState } from 'react';
import { Button } from '@/components/button';
import { Frame, Stack, SubLabel, Row } from '../artboard.static';
import { Icon, ICONS } from '../LibraryIcon';

export function ButtonArtboard() {
  const [loading, setLoading] = useState(false);
  return (
    <Frame>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.12em', color: '#64748b', textTransform: 'uppercase' }}>Button</div>
        <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>Primary · Secondary · Ghost · Danger</div>
      </div>
      <Stack gap={22}>
        <div>
          <SubLabel>VARIANTS / MD</SubLabel>
          <Row gap={10}>
            <Button variant="primary">Deploy</Button>
            <Button variant="secondary">Cancel</Button>
            <Button variant="ghost">Skip</Button>
            <Button variant="danger">Delete</Button>
          </Row>
        </div>
        <div>
          <SubLabel>SIZES</SubLabel>
          <Row gap={10} align="center">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </Row>
        </div>
        <div>
          <SubLabel>WITH ICONS</SubLabel>
          <Row gap={10}>
            <Button leftIcon={<Icon d={ICONS.plus} size={16} />}>New project</Button>
            <Button variant="secondary" rightIcon={<Icon d={ICONS.arrowRight} size={16} />}>Continue</Button>
            <Button variant="ghost" leftIcon={<Icon d={ICONS.download} size={16} />}>Export</Button>
            <Button variant="danger" leftIcon={<Icon d={ICONS.trash} size={16} />}>Remove</Button>
          </Row>
        </div>
        <div>
          <SubLabel>STATES</SubLabel>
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
