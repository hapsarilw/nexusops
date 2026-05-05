import { cn } from '@/lib/utils';

export type StatusState =
  | 'fresh'
  | 'stale'
  | 'fetching'
  | 'inactive'
  | 'error'
  | 'connected'
  | 'reconnecting'
  | 'disconnected';

export interface StatusIndicatorProps {
  state: StatusState;
  label?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

type DotConfig = {
  color: string;
  ping: boolean;
  pulse: boolean;
  label: string;
};

const STATE_CONFIG: Record<StatusState, DotConfig> = {
  fresh:         { color: 'bg-emerald-500', ping: false, pulse: false, label: 'Fresh' },
  connected:     { color: 'bg-emerald-500', ping: false, pulse: false, label: 'Connected' },
  stale:         { color: 'bg-amber-400',   ping: false, pulse: false, label: 'Stale' },
  fetching:      { color: 'bg-cyan-400',    ping: true,  pulse: false, label: 'Fetching' },
  reconnecting:  { color: 'bg-cyan-400',    ping: true,  pulse: false, label: 'Reconnecting' },
  inactive:      { color: 'bg-slate-500',   ping: false, pulse: false, label: 'Inactive' },
  error:         { color: 'bg-red-500',     ping: false, pulse: true,  label: 'Error' },
  disconnected:  { color: 'bg-red-500',     ping: false, pulse: true,  label: 'Disconnected' },
};

const DOT_SIZE: Record<NonNullable<StatusIndicatorProps['size']>, string> = {
  sm: 'h-1.5 w-1.5',
  md: 'h-2 w-2',
};

const LABEL_SIZE: Record<NonNullable<StatusIndicatorProps['size']>, string> = {
  sm: 'text-[11px]',
  md: 'text-xs',
};

function StatusIndicator({
  state,
  label,
  showLabel = true,
  size = 'md',
}: StatusIndicatorProps) {
  const cfg = STATE_CONFIG[state];
  const dotSz = DOT_SIZE[size];
  const labelText = label ?? cfg.label;

  return (
    <span className="inline-flex items-center gap-1.5">
      {/* Dot — ping variant wraps in relative span for the ring effect */}
      {cfg.ping ? (
        <span className={cn('relative flex shrink-0', dotSz)}>
          <span
            className={cn(
              'absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping',
              cfg.color,
            )}
          />
          <span
            className={cn('relative inline-flex rounded-full', dotSz, cfg.color)}
          />
        </span>
      ) : (
        <span
          className={cn(
            'inline-block shrink-0 rounded-full',
            dotSz,
            cfg.color,
            cfg.pulse && 'animate-pulse',
          )}
        />
      )}

      {showLabel && (
        <span className={cn('font-medium text-slate-600', LABEL_SIZE[size])}>
          {labelText}
        </span>
      )}
    </span>
  );
}

StatusIndicator.displayName = 'StatusIndicator';

export { StatusIndicator };
