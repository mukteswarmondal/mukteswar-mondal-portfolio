import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils/cn';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default:
          'border-[var(--accent-primary)]/25 bg-[var(--accent-soft)] text-[var(--accent-primary)]',
        secondary:
          'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]',
        outline:
          'border-[var(--border-color)] bg-transparent text-[var(--text-secondary)]',
        success:
          'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
        warning:
          'border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400',
        destructive:
          'border-red-500/25 bg-red-500/10 text-red-600 dark:text-red-400',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}
