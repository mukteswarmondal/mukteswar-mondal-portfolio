import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  name: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-secondary)]">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.name}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 ? <ChevronRight className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" /> : null}
            {item.href && !isLast ? (
              <Link href={item.href} className="hover:text-[var(--text-primary)] transition-colors">
                {item.name}
              </Link>
            ) : (
              <span className={isLast ? 'font-medium text-[var(--text-primary)]' : undefined} aria-current={isLast ? 'page' : undefined}>
                {item.name}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
