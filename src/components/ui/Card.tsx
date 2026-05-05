import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'glass' | 'solid';
  title?: string;
  subtitle?: string;
  headerAction?: ReactNode;
  footer?: ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const PADDING: Record<NonNullable<CardProps['padding']>, string> = {
  none: '',
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-7',
};

const VARIANT: Record<NonNullable<CardProps['variant']>, string> = {
  glass:
    'bg-white/80 backdrop-blur-xl border border-black/[0.06] shadow-glass-md',
  solid: 'bg-white border border-slate-200 shadow-sm',
};

function Card({
  variant = 'glass',
  title,
  subtitle,
  headerAction,
  footer,
  padding = 'md',
  children,
  className,
  ...props
}: CardProps) {
  const pad = PADDING[padding];
  const hasHeader = title != null || subtitle != null || headerAction != null;
  const hasBody = children != null;

  return (
    <div
      className={cn('rounded-card overflow-hidden', VARIANT[variant], className)}
      {...props}
    >
      {hasHeader && (
        <div
          className={cn(
            'flex items-start justify-between gap-4',
            pad,
            (hasBody || footer) && 'border-b border-slate-100',
          )}
        >
          <div className="min-w-0 flex-1">
            {title && (
              <p className="text-sm font-semibold leading-snug text-slate-800">
                {title}
              </p>
            )}
            {subtitle && (
              <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
            )}
          </div>
          {headerAction != null && (
            <div className="shrink-0">{headerAction}</div>
          )}
        </div>
      )}

      {hasBody && <div className={pad}>{children}</div>}

      {footer != null && (
        <div className={cn(pad, (hasHeader || hasBody) && 'border-t border-slate-100')}>
          {footer}
        </div>
      )}
    </div>
  );
}

Card.displayName = 'Card';

export { Card };
