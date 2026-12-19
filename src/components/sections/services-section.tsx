import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DynamicIcon } from '@/components/ui/dynamic-icon';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/animations/motion-primitives';
import type { ServiceItem } from '@/types/database';

interface ServicesSectionProps {
  services: ServiceItem[];
  compact?: boolean;
}

export function ServicesSection({ services, compact = false }: ServicesSectionProps) {
  const enabledServices = services.filter((s) => s.is_enabled);
  const displayList = compact
    ? enabledServices.filter((s) => s.is_featured).slice(0, 6)
    : enabledServices;

  if (enabledServices.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="services-heading"
      className="border-t border-[var(--border-color)]/70 bg-[var(--bg-secondary)]/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              Capabilities &amp; Services
            </p>
            <h2 id="services-heading" className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Specialized Digital &amp; Software Engineering Services
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              End-to-end engineering from bespoke websites and mobile apps to custom ERP, CRM, and business automation platforms.
            </p>
          </div>

          {compact ? (
            <Button asChild variant="outline" size="sm">
              <Link href="/services">
                View All {enabledServices.length} Services
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          ) : null}
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {displayList.map((service, idx) => (
            <Reveal
              key={service.id}
              delay={idx * 0.04}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/45 hover:shadow-lg"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)] transition-transform duration-200 group-hover:scale-105">
                    <DynamicIcon name={service.icon_name} className="h-5 w-5" />
                  </div>
                  {service.show_price && service.starting_price ? (
                    <span className="rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs font-medium text-[var(--text-primary)]">
                      From {service.starting_price}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-5 font-heading text-lg font-bold tracking-tight text-[var(--text-primary)]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[var(--accent-primary)] transition-colors"
                  >
                    {service.title}
                  </Link>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {service.short_description}
                </p>

                {service.technologies && service.technologies.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-color)]/60">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline"
                >
                  <span>Service Details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
