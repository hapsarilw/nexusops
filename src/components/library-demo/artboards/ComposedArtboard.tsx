'use client';

import { useState } from 'react';
import { Button } from '@/components/button';
import { Input } from '@/components/input';
import { Badge } from '@/components/badge';
import { Select } from '@/components/select';
import { toast } from '@/components/toast';
import { Frame, Stack, Row, MONO } from '../artboard.static';
import { Icon, ICONS } from '../LibraryIcon';

export function ComposedArtboard() {
  const [name, setName] = useState('');
  const [region, setRegion] = useState('');
  const [tags, setTags] = useState<string[]>(['production']);
  const [submitting, setSubmitting] = useState(false);

  const submit = () => {
    if (!name)   { toast.error('Project name is required.'); return; }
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
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.12em', color: '#64748b', textTransform: 'uppercase', fontFamily: MONO }}>Composition</div>
          <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>A real form using every component</div>
        </div>
        <Badge variant="info" size="sm" pulse>Draft</Badge>
      </div>
      <div style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(12px)', border: '1px solid rgba(0,0,0,0.06)', borderRadius: 16, padding: 24 }}>
        <div style={{ fontSize: 17, fontWeight: 600, color: '#0f172a', marginBottom: 4, letterSpacing: '-0.015em' }}>New project</div>
        <div style={{ fontSize: 13, color: '#94a3b8', marginBottom: 20 }}>Spin up a fresh deployment target.</div>
        <Stack gap={16}>
          <Input label="Project name" placeholder="my-app" value={name} onChange={e => setName(e.target.value)} />
          <Select label="Region" value={region} onChange={v => setRegion(v as string)} placeholder="Choose a region…"
            options={[
              { value: 'us-east-1', label: 'US East · Virginia' },
              { value: 'eu-west-1', label: 'Europe · Ireland' },
              { value: 'ap-south-1', label: 'Asia · Mumbai' },
            ]} />
          <Select label="Tags" value={tags} onChange={v => setTags(v as string[])} multi
            options={[
              { value: 'production', label: 'production' },
              { value: 'staging',    label: 'staging' },
              { value: 'critical',   label: 'critical' },
            ]} />
          <Row gap={10} align="center" wrap={false}>
            <div style={{ flex: 1, fontSize: 12, color: '#94a3b8' }}>Free tier · 0 / 3 projects used</div>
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
