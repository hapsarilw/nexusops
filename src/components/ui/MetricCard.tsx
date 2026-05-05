'use client';

import { useEffect, useRef, useState, useId } from 'react';
import { cn, formatNumber, formatCurrency } from '@/lib/utils';
import { Card } from './Card';

export interface MetricCardProps {
  label: string;
  value: number;
  previousValue: number;
  format: 'number' | 'hours' | 'percent' | 'currency';
  sparklineData: number[];
  isLoading?: boolean;
}

function formatValue(v: number, format: MetricCardProps['format']): string {
  switch (format) {
    case 'number':
      return formatNumber(Math.round(v));
    case 'hours':
      return `${v.toFixed(1)}h`;
    case 'percent':
      return `${v.toFixed(1)}%`;
    case 'currency':
      return formatCurrency(v);
  }
}

interface SparklineProps {
  data: number[];
  color: string;
  gradientId: string;
}

function Sparkline({ data, color, gradientId }: SparklineProps) {
  if (data.length < 2) return null;

  const W = 100;
  const H = 32;
  const PAD = 2;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const px = (i: number) => ((i / (data.length - 1)) * W).toFixed(2);
  const py = (v: number) =>
    (H - PAD - ((v - min) / range) * (H - PAD * 2)).toFixed(2);

  const coords = data.map((v, i) => [px(i), py(v)] as const);
  const pts = coords.map(([x, y]) => `${x},${y}`).join(' ');
  const lineD = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ');
  const areaD = `${lineD} L ${W} ${H} L 0 ${H} Z`;

  return (
    <svg
      width="100%"
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.25} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#${gradientId})`} />
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MetricCard({
  label,
  value,
  previousValue,
  format,
  sparklineData,
  isLoading = false,
}: MetricCardProps) {
  const [displayValue, setDisplayValue] = useState(previousValue);
  const rafRef = useRef<number>(0);
  const uid = useId();
  const gradientId = `spark-${uid.replace(/:/g, '')}`;

  useEffect(() => {
    const from = previousValue;
    const to = value;
    const DURATION = 600;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / DURATION, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayValue(from + (to - from) * eased);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplayValue(to);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value, previousValue]);

  const delta = value - previousValue;
  const changePct = previousValue !== 0 ? (delta / Math.abs(previousValue)) * 100 : 0;
  const isFlat = Math.abs(changePct) < 0.05;
  const isUp = delta > 0;
  // hours: lower is better; everything else: higher is better
  const isGood = isFlat ? true : format === 'hours' ? !isUp : isUp;
  const trendColor = isFlat
    ? 'text-slate-500'
    : isGood
      ? 'text-emerald-400'
      : 'text-red-400';
  const sparkColor = isFlat
    ? '#64748b'
    : isGood
      ? '#10b981'
      : '#f87171';

  if (isLoading) {
    return (
      <Card variant="glass" padding="md">
        <div className="space-y-3">
          <div className="h-3.5 w-24 animate-shimmer rounded bg-slate-200"
            style={{
              backgroundImage:
                'linear-gradient(90deg, transparent 25%, rgba(255,255,255,0.6) 50%, transparent 75%)',
              backgroundSize: '200% 100%',
            }}
          />
          <div className="h-9 w-32 animate-shimmer rounded bg-slate-200"
            style={{
              backgroundImage:
                'linear-gradient(90deg, transparent 25%, rgba(255,255,255,0.6) 50%, transparent 75%)',
              backgroundSize: '200% 100%',
            }}
          />
          <div className="h-8 w-full animate-shimmer rounded bg-slate-200"
            style={{
              backgroundImage:
                'linear-gradient(90deg, transparent 25%, rgba(255,255,255,0.6) 50%, transparent 75%)',
              backgroundSize: '200% 100%',
            }}
          />
        </div>
      </Card>
    );
  }

  return (
    <Card variant="glass" padding="md">
      <div className="space-y-3">
        {/* Label */}
        <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
          {label}
        </p>

        {/* Value + trend */}
        <div className="flex items-end justify-between gap-2">
          <span className="font-mono text-3xl font-semibold tracking-tight text-slate-900">
            {formatValue(displayValue, format)}
          </span>

          {!isFlat && (
            <div
              className={cn(
                'mb-0.5 flex items-center gap-0.5 rounded-badge px-1.5 py-0.5 text-[11px] font-semibold',
                isGood ? 'bg-emerald-400/10 text-emerald-400' : 'bg-red-400/10 text-red-400',
              )}
            >
              <svg
                viewBox="0 0 10 10"
                className={cn('h-2.5 w-2.5', !isUp && 'rotate-180')}
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M5 1L9 7H1L5 1Z" />
              </svg>
              {Math.abs(changePct).toFixed(1)}%
            </div>
          )}
        </div>

        {/* Sparkline */}
        <div className={cn('overflow-hidden rounded', trendColor)}>
          <Sparkline
            data={sparklineData}
            color={sparkColor}
            gradientId={gradientId}
          />
        </div>
      </div>
    </Card>
  );
}

MetricCard.displayName = 'MetricCard';
Sparkline.displayName = 'Sparkline';

export { MetricCard };
