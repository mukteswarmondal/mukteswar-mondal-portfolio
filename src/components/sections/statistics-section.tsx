'use client';

import { AnimatedCounter, Reveal } from '@/components/animations/motion-primitives';
import { DynamicIcon } from '@/components/ui/dynamic-icon';
import type { StatisticItem } from '@/types/database';

export function StatisticsSection({ statistics }: { statistics: StatisticItem[] }) {
  const enabledStats = statistics.filter((stat) => stat.is_enabled && stat.value > 0);

  if (enabledStats.length === 0) {
    return null;
  }

  return (
    <section aria-label="Professional statistics" className="border-b border-[var(--border-color)]/70 bg-[var(--bg-secondary)]/45 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-5">
          {enabledStats.map((stat, idx) => (
            <Reveal
              key={stat.id}
              delay={idx * 0.05}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 text-center shadow-xs"
            >
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                <DynamicIcon name={stat.icon_name} className="h-5 w-5" />
              </div>
              <p className="font-heading text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix || ''} />
              </p>
              <p className="mt-1.5 text-xs font-medium text-[var(--text-secondary)]">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
