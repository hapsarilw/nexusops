'use client';

import { Button } from '@/components/button';
import { toast } from '@/components/toast';
import { Frame, Stack, Row, MONO } from '../artboard.static';
import { Icon, ICONS } from '../LibraryIcon';

export function ToastArtboard() {
  return (
    <Frame>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.12em', color: '#64748b', textTransform: 'uppercase', fontFamily: MONO }}>Toast</div>
        <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>Click to fire — toasts dock at viewport bottom-right</div>
      </div>
      <Stack gap={18}>
        <div style={{ fontSize: 12.5, color: '#94a3b8', lineHeight: 1.55, marginBottom: 4 }}>
          Trigger toasts via <code style={{ fontFamily: MONO, fontSize: 12, color: '#10b981', background: 'rgba(16,185,129,.1)', padding: '2px 6px', borderRadius: 4 }}>toast.success(msg)</code>. Auto-dismiss after 4.5s.
        </div>
        <Row gap={10}>
          <Button variant="primary" size="sm" leftIcon={<Icon d={ICONS.checkCircle} size={14} />}
            onClick={() => toast.success('Deployment shipped to production.')}>
            Success
          </Button>
          <Button variant="danger" size="sm" leftIcon={<Icon d={ICONS.alert} size={14} />}
            onClick={() => toast.error('Build failed — type error in src/api.ts.')}>
            Error
          </Button>
          <Button variant="secondary" size="sm" leftIcon={<Icon d={ICONS.alert} size={14} />}
            onClick={() => toast.warning('Region eu-west-1 is degraded.')}>
            Warning
          </Button>
          <Button variant="secondary" size="sm" leftIcon={<Icon d={ICONS.info} size={14} />}
            onClick={() => toast.info('Workspace synced.')}>
            Info
          </Button>
        </Row>
        <Row gap={10}>
          <Button variant="ghost" size="sm" onClick={() => {
            toast.info('You moved api-gateway to staging.', {
              action: { label: 'Undo', onClick: () => toast.success('Move reverted.') },
              duration: 8000,
            });
          }}>With action</Button>
          <Button variant="ghost" size="sm" onClick={() => {
            toast.info('You moved api-gateway to staging.', {
              action: { label: 'Undo', onClick: () => toast.success('Move reverted.') },
              duration: 8000,
            });
            setTimeout(() => toast.info('Auto-formatted on save'), 250);
            setTimeout(() => toast.warning('2 unused imports'), 500);
            setTimeout(() => toast.error('Lint check failed'), 750);
          }}>Stack 4</Button>
        </Row>
      </Stack>
    </Frame>
  );
}
