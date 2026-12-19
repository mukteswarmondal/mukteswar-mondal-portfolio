'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ExternalLink, Lock, Monitor } from 'lucide-react';
import { GitHubBrandIcon } from '@/components/ui/brand-icons';
import { cn } from '@/lib/utils/cn';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/animations/motion-primitives';
import { trackAnalyticsEvent } from '@/lib/analytics/events';
import type { ProjectCategory, ProjectItem } from '@/types/database';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  categories: ProjectCategory[];
  compact?: boolean;
}

export function ProjectsSection({ projects, categories, compact = false }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleProjects = compact ? projects.filter((p) => p.is_featured).slice(0, 4) : projects;
  const filteredProjects =
    selectedCategory === 'all'
      ? visibleProjects
      : visibleProjects.filter((p) => p.category?.slug === selectedCategory);

  if (projects.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="projects-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              Selected Work
            </p>
            <h2 id="projects-heading" className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Software &amp; Digital Solutions Showcase
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Architectural case studies across custom web applications, ERP/CRM platforms, and scalable websites.
            </p>
          </div>

          {compact ? (
            <Button asChild variant="outline" size="sm">
              <Link href="/projects">
                All Projects
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          ) : null}
        </Reveal>

        {!compact && categories.length > 0 ? (
          <div role="tablist" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={cn(
                'rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer',
                selectedCategory === 'all'
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                  : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              All Projects
            </button>
            {categories
              .filter((c) => c.is_enabled)
              .map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.slug}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={cn(
                    'rounded-full border px-4 py-1.5 text-xs font-medium transition-all cursor-pointer',
                    selectedCategory === cat.slug
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                      : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {cat.name}
                </button>
              ))}
          </div>
        ) : null}

        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border-color)] p-10 text-center text-sm text-[var(--text-secondary)]">
            No projects published in this category yet.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project, idx) => (
              <Reveal
                key={project.id}
                delay={idx * 0.05}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] transition-all duration-300 hover:border-[var(--accent-primary)]/45 hover:shadow-xl"
              >
                {/* Device-inspired Showcase Frame */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
                  {project.featured_image_url ? (
                    <Image
                      src={project.featured_image_url}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-6 bg-architectural-grid">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          {project.category?.name || 'Software Architecture'}
                        </span>
                      </div>
                      <div className="flex items-center justify-center py-6">
                        <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]/90 px-5 py-3 shadow-sm">
                          <Monitor className="h-5 w-5 text-[var(--accent-primary)]" />
                          <span className="font-heading text-sm font-semibold text-[var(--text-primary)]">
                            {project.title}
                          </span>
                        </div>
                      </div>
                      <div className="h-2" />
                    </div>
                  )}

                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    {project.category ? (
                      <Badge variant="secondary" className="bg-[var(--bg-card)]/90 backdrop-blur-md">
                        {project.category.name}
                      </Badge>
                    ) : null}
                    <Badge
                      variant={
                        project.status === 'Completed'
                          ? 'success'
                          : project.status === 'Draft'
                          ? 'warning'
                          : 'outline'
                      }
                      className="bg-[var(--bg-card)]/90 backdrop-blur-md"
                    >
                      {project.status}
                    </Badge>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-heading text-xl font-bold tracking-tight text-[var(--text-primary)]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:text-[var(--accent-primary)] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.short_description}
                    </p>

                    {project.technologies && project.technologies.length > 0 ? (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 6).map((tech) => (
                          <span
                            key={tech.id}
                            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                          >
                            {tech.name}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-4 border-t border-[var(--border-color)]/60">
                    <Button
                      asChild
                      size="sm"
                      onClick={() =>
                        trackAnalyticsEvent('project_view', { project_slug: project.slug }, project.slug)
                      }
                    >
                      <Link href={`/projects/${project.slug}`}>
                        View Details
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>

                    {project.live_url && !project.is_private ? (
                      <Button asChild variant="outline" size="sm">
                        <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Preview
                        </a>
                      </Button>
                    ) : null}

                    {project.github_url && !project.is_private ? (
                      <Button asChild variant="ghost" size="sm">
                        <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                          <GitHubBrandIcon className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      </Button>
                    ) : project.is_private ? (
                      <span className="ml-auto inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                        <Lock className="h-3 w-3" />
                        Private / Proprietary
                      </span>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
