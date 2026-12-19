'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { DynamicIcon } from '@/components/ui/dynamic-icon';
import { TechLogo } from '@/components/ui/tech-logos';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/animations/motion-primitives';
import type { SkillCategory, SkillItem } from '@/types/database';

interface SkillsSectionProps {
  categories: SkillCategory[];
  skills: SkillItem[];
  compact?: boolean;
}

export function SkillsSection({ categories, skills, compact = false }: SkillsSectionProps) {
  const enabledCategories = categories.filter((c) => c.is_enabled);
  const publishedSkills = skills.filter((s) => s.is_published);
  const [selectedSlug, setSelectedSlug] = useState<string>('all');

  if (publishedSkills.length === 0) {
    return null;
  }

  const activeCategory = enabledCategories.find((c) => c.slug === selectedSlug);
  const filteredSkills =
    selectedSlug === 'all'
      ? compact
        ? publishedSkills.filter((s) => s.is_featured).slice(0, 15)
        : publishedSkills
      : publishedSkills.filter((s) => s.category_id === activeCategory?.id);

  return (
    <section aria-labelledby="skills-heading" className="border-t border-[var(--border-color)]/70 bg-[var(--bg-secondary)]/35 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              Technical Capabilities
            </p>
            <h2 id="skills-heading" className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Technologies &amp; Systems Architecture
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Practical full-stack engineering across modern web interfaces, relational databases, mobile apps, and business operations software.
            </p>
          </div>

          {compact ? (
            <Button asChild variant="outline" size="sm">
              <Link href="/skills">
                Explore All Skills
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          ) : null}
        </Reveal>

        {/* Interactive Category Filters */}
        <div role="tablist" aria-label="Filter skills by category" className="mb-8 flex flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={selectedSlug === 'all'}
            onClick={() => setSelectedSlug('all')}
            className={cn(
              'rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer',
              selectedSlug === 'all'
                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-xs'
                : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/40 hover:text-[var(--text-primary)]'
            )}
          >
            {compact ? 'Featured Stack' : 'All Technologies'}
          </button>

          {enabledCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedSlug === cat.slug}
              onClick={() => setSelectedSlug(cat.slug)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer',
                selectedSlug === cat.slug
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-xs'
                  : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/40 hover:text-[var(--text-primary)]'
              )}
            >
              <DynamicIcon name={cat.icon_name} className="h-3.5 w-3.5" />
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Responsive Skill Grid */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/45 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-color)]/70 bg-[var(--bg-secondary)] transition-transform duration-200 group-hover:scale-105">
                  {skill.icon_url ? (
                    <Image
                      src={skill.icon_url}
                      alt={skill.name}
                      width={22}
                      height={22}
                      className="h-5 w-5 object-contain"
                    />
                  ) : (
                    <TechLogo name={skill.name} fallbackIcon={skill.icon_name} />
                  )}
                </div>

                {skill.experience_level ? (
                  <Badge variant="outline" className="px-2 py-0.5 text-[10px]">
                    {skill.experience_level}
                  </Badge>
                ) : null}
              </div>

              <div className="mt-3.5">
                <h3 className="font-heading text-sm font-semibold text-[var(--text-primary)]">
                  {skill.name}
                </h3>

                {/* Only show proficiency bar when explicitly enabled & configured by admin */}
                {skill.show_proficiency && typeof skill.proficiency_percent === 'number' ? (
                  <div className="mt-2.5 space-y-1">
                    <div className="flex justify-between font-mono text-[10px] text-[var(--text-muted)]">
                      <span>Proficiency</span>
                      <span>{skill.proficiency_percent}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                      <div
                        className="h-full rounded-full bg-[var(--accent-primary)]"
                        style={{ width: `${skill.proficiency_percent}%` }}
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
