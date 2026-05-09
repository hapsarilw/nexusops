'use client';

import { useState } from 'react';
import { Input } from '@/components/input';
import { Frame, Stack } from '../artboard.static';
import { Icon, ICONS } from '../LibraryIcon';

export function InputArtboard() {
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('hunter2');
  const [bad, setBad] = useState('not-an-email');
  return (
    <Frame>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.12em', color: '#64748b', textTransform: 'uppercase' }}>Input</div>
        <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>Glass surface · forwardRef · validation</div>
      </div>
      <Stack gap={20}>
        <Input label="Workspace name" placeholder="acme-prod" helperText="Lowercase letters, numbers, hyphens." />
        <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)}
          placeholder="you@company.com" leftIcon={<Icon d={ICONS.mail} size={16} />} />
        <Input label="Password" type="password" value={pwd} onChange={e => setPwd(e.target.value)}
          leftIcon={<Icon d={ICONS.lock} size={16} />} />
        <Input label="Recovery email" value={bad} onChange={e => setBad(e.target.value)}
          error="Enter a valid email address." leftIcon={<Icon d={ICONS.mail} size={16} />} />
        <Input label="API key" placeholder="sk-…" disabled value="sk-locked" />
      </Stack>
    </Frame>
  );
}
