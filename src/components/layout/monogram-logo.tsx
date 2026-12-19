import { cn } from '@/lib/utils/cn';

export function MonogramLogo({
  className,
  size = 'md',
}: {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}) {
  const sizes = {
    sm: 'h-8 w-8 text-xs rounded-lg',
    md: 'h-9 w-9 text-sm rounded-xl',
    lg: 'h-14 w-14 text-xl rounded-2xl',
    xl: 'h-28 w-28 text-4xl rounded-3xl',
  };

  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center border border-[var(--accent-primary)]/30 bg-gradient-to-br from-[var(--accent-primary)]/15 via-[var(--bg-card)] to-[var(--accent-secondary)]/15 font-heading font-bold tracking-tighter text-[var(--text-primary)] shadow-xs',
        sizes[size],
        className
      )}
      aria-hidden="true"
    >
      <span className="bg-gradient-to-br from-[var(--text-primary)] to-[var(--accent-primary)] bg-clip-text text-transparent">
        MM
      </span>
    </span>
  );
}
