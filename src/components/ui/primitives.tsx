import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'rounded-xl border border-[#E8DDD5] bg-white p-5 shadow-[0_1px_2px_rgba(31,22,32,0.04)]',
        className
      )}
    >
      {children}
    </div>
  );
}

export function StatusBadge({
  variant = 'neutral',
  children,
  className,
}: {
  variant?: 'plum' | 'coral' | 'sage' | 'neutral' | 'warning';
  children: React.ReactNode;
  className?: string;
}) {
  const styles = {
    plum: 'bg-[#5B2146]/10 text-[#5B2146]',
    coral: 'bg-[#D96B43]/12 text-[#B84F2A]',
    sage: 'bg-[#4F7762]/15 text-[#3B5C4A]',
    neutral: 'bg-[#F3ECE6] text-[#4A3542]',
    warning: 'bg-amber-100 text-amber-900',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold',
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
}: {
  title: string;
  description?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-3 border-b border-[#E8DDD5] pb-4 sm:flex-row sm:items-center">
      <div>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-1 flex items-center gap-1.5 text-xs text-[#7D6673]">
            {breadcrumbs.map((b, i) => (
              <React.Fragment key={b.label}>
                {i > 0 && <span>/</span>}
                {b.href ? (
                  <Link href={b.href} className="hover:text-[#5B2146]">
                    {b.label}
                  </Link>
                ) : (
                  <span className="font-medium text-[#4A3542]">{b.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
        <h1 className="text-xl font-bold tracking-tight text-[#1F1620] sm:text-2xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-[#6B5662]">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string;
  value: string;
  hint?: string;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#6B5662]">{label}</span>
        {Icon && <Icon className="h-4 w-4 text-[#5B2146]" />}
      </div>
      <p className="mt-2 text-2xl font-bold tracking-tight text-[#1F1620]">{value}</p>
      {hint && <p className="mt-1 text-[11px] text-[#7D6673]">{hint}</p>}
    </Card>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#DFD2C8] bg-white px-6 py-10 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF7F2] text-[#5B2146]">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-3 text-sm font-bold text-[#1F1620]">{title}</h3>
      <p className="mt-1 max-w-md text-xs text-[#6B5662]">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
