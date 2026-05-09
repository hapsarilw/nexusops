'use client';

import { useState } from 'react';
import { Select } from '@/components/select';
import { Frame, Stack } from '../artboard.static';

const REGIONS = [
  { value: 'us-east-1',    label: 'US East (N. Virginia)' },
  { value: 'us-west-2',    label: 'US West (Oregon)' },
  { value: 'eu-west-1',    label: 'Europe (Ireland)' },
  { value: 'eu-central-1', label: 'Europe (Frankfurt)' },
  { value: 'ap-south-1',   label: 'Asia Pacific (Mumbai)' },
  { value: 'ap-northeast-1', label: 'Asia Pacific (Tokyo)' },
];

const TAG_OPTS = [
  { value: 'production',   label: 'production' },
  { value: 'staging',      label: 'staging' },
  { value: 'critical',     label: 'critical' },
  { value: 'experimental', label: 'experimental' },
  { value: 'public',       label: 'public' },
];

const FRAMEWORKS = [
  { value: 'next',   label: 'Next.js' },
  { value: 'remix',  label: 'Remix' },
  { value: 'astro',  label: 'Astro' },
  { value: 'vite',   label: 'Vite + React' },
  { value: 'svelte', label: 'SvelteKit' },
];

export function SelectArtboard() {
  const [region, setRegion] = useState('us-east-1');
  const [tags, setTags] = useState<string[]>(['production', 'critical']);
  const [framework, setFramework] = useState('');
  return (
    <Frame>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.12em', color: '#64748b', textTransform: 'uppercase' }}>Select</div>
        <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>Glass trigger · slate panel · search · multi</div>
      </div>
      <Stack gap={20}>
        <Select label="Region" value={region} onChange={v => setRegion(v as string)} options={REGIONS} searchable />
        <Select label="Tags" value={tags} onChange={v => setTags(v as string[])} options={TAG_OPTS} multi placeholder="Add tags…" />
        <Select label="Framework" value={framework} onChange={v => setFramework(v as string)} options={FRAMEWORKS} placeholder="Choose your stack…" />
        <Select label="Deploy target" value="" onChange={() => {}} options={FRAMEWORKS} error="A target is required to deploy." />
      </Stack>
    </Frame>
  );
}
