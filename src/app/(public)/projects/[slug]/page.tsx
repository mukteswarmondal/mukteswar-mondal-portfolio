import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, ExternalLink, Lock, User } from 'lucide-react';
import { GitHubBrandIcon } from '@/components/ui/brand-icons';
import { getPublicPortfolioBundle, getPublishedProjectBySlug } from '@/lib/data/portfolio';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbSchema, buildCreativeWorkSchema } from '@/lib/seo/structured-data';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ProjectGallery } from '@/components/portfolio/project-gallery';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [bundle, project] = await Promise.all([
    getPublicPortfolioBundle(),
    getPublishedProjectBySlug(slug),
  ]);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return buildPageMetadata({
    bundle,
    slug: `/projects/${project.slug}`,
    fallbackTitle: `${project.title} | Case Study`,
    fallbackDescription: project.short_description,
    override: {
      meta_title: project.meta_title || undefined,
      meta_description: project.meta_description || undefined,
      og_image_url: project.featured_image_url || undefined,
    },
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [bundle, project] = await Promise.all([
    getPublicPortfolioBundle(),
    getPublishedProjectBySlug(slug),
  ]);

  if (!project) {
    notFound();
  }

  const related = bundle.projects
    .filter((p) => p.id !== project.id && (p.category_id === project.category_id || p.is_featured))
    .slice(0, 2);

  const jsonLd = [
    buildCreativeWorkSchema(project, bundle.profile.full_name),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
      { name: project.title, path: `/projects/${project.slug}` },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Projects', href: '/projects' },
            { name: project.title },
          ]}
        />

        {/* Header */}
        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.category ? <Badge>{project.category.name}</Badge> : null}
            <Badge variant={project.status === 'Completed' ? 'success' : 'secondary'}>
              {project.status}
            </Badge>
            {project.is_private ? (
              <Badge variant="outline">
                <Lock className="h-3 w-3" />
                Confidential / Private Source
              </Badge>
            ) : null}
          </div>

          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
            {project.title}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.short_description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.live_url && !project.is_private ? (
              <Button asChild>
                <a href={project.live_url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  Live Website
                </a>
              </Button>
            ) : null}

            {project.github_url && !project.is_private ? (
              <Button asChild variant="outline">
                <a href={project.github_url} target="_blank" rel="noopener noreferrer">
                  <GitHubBrandIcon className="h-4 w-4" />
                  Source Code
                </a>
              </Button>
            ) : null}

            <Button asChild variant={project.live_url && !project.is_private ? 'ghost' : 'default'}>
              <Link href={`/contact?service=${encodeURIComponent(project.category?.name || 'Custom Software Development')}`}>
                Start a Similar Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </header>

        {/* Banner */}
        {project.featured_image_url ? (
          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)] shadow-lg">
            <Image
              src={project.featured_image_url}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover"
            />
          </div>
        ) : null}

        {/* Metadata Strip */}
        {(project.project_duration || project.my_role || (project.show_client_name && project.client_name)) ? (
          <div className="mt-10 grid gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:grid-cols-3">
            {project.my_role ? (
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-4 w-4 text-[var(--accent-primary)]" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">My Role</p>
                  <p className="text-sm font-semibold">{project.my_role}</p>
                </div>
              </div>
            ) : null}
            {project.project_duration ? (
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 text-[var(--accent-primary)]" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Duration</p>
                  <p className="text-sm font-semibold">{project.project_duration}</p>
                </div>
              </div>
            ) : null}
            {project.show_client_name && project.client_name ? (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Client</p>
                <p className="text-sm font-semibold">{project.client_name}</p>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Case Study Details */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {project.overview ? (
              <section className="space-y-3">
                <h2 className="font-heading text-2xl font-bold">Project Overview</h2>
                <p className="whitespace-pre-line text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {project.overview}
                </p>
              </section>
            ) : null}

            {(project.business_challenges || project.proposed_solution) ? (
              <div className="grid gap-6 sm:grid-cols-2">
                {project.business_challenges ? (
                  <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 space-y-2.5">
                    <h2 className="font-heading text-lg font-bold">Business Challenges</h2>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.business_challenges}
                    </p>
                  </section>
                ) : null}

                {project.proposed_solution ? (
                  <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 space-y-2.5">
                    <h2 className="font-heading text-lg font-bold">Proposed Solution</h2>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.proposed_solution}
                    </p>
                  </section>
                ) : null}
              </div>
            ) : null}

            {project.features && project.features.length > 0 ? (
              <section className="space-y-4">
                <h2 className="font-heading text-2xl font-bold">Key Features</h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/50 p-3.5 text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {project.development_process && project.development_process.length > 0 ? (
              <section className="space-y-4">
                <h2 className="font-heading text-2xl font-bold">Development Process</h2>
                <ol className="grid gap-3 sm:grid-cols-2">
                  {project.development_process.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 text-sm"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] font-mono text-xs font-bold text-[var(--accent-primary)]">
                        0{i + 1}
                      </span>
                      <span className="font-medium">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {project.results_impact ? (
              <section className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-6 space-y-2">
                <h2 className="font-heading text-lg font-bold">Results &amp; Impact</h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.results_impact}
                </p>
              </section>
            ) : null}

            {project.images && project.images.length > 0 ? (
              <ProjectGallery images={project.images} projectTitle={project.title} />
            ) : null}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            {project.technologies && project.technologies.length > 0 ? (
              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 space-y-4">
                <h2 className="font-heading text-base font-bold">Technology Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech.id} variant="secondary">
                      {tech.name}
                    </Badge>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="rounded-2xl border border-[var(--border-color)] bg-gradient-to-br from-[var(--bg-card)] to-[var(--accent-soft)] p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold">Need a similar solution?</h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Let&apos;s discuss architecture, timeline, and custom requirements tailored to your business.
              </p>
              <Button asChild className="w-full">
                <Link href={`/contact?service=${encodeURIComponent(project.category?.name || 'Custom Software Development')}`}>
                  Start a Similar Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </aside>
        </div>

        {/* Related Projects */}
        {related.length > 0 ? (
          <section className="mt-16 border-t border-[var(--border-color)] pt-12">
            <h2 className="font-heading text-2xl font-bold mb-6">Related Projects</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className="group rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 transition-all hover:border-[var(--accent-primary)]/45"
                >
                  <p className="font-mono text-xs text-[var(--accent-primary)]">
                    {item.category?.name || 'Project'}
                  </p>
                  <h3 className="mt-1.5 font-heading text-lg font-bold group-hover:text-[var(--accent-primary)] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] line-clamp-2">
                    {item.short_description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-12">
          <Button asChild variant="ghost" size="sm">
            <Link href="/projects">
              <ArrowLeft className="h-4 w-4" />
              Back to All Projects
            </Link>
          </Button>
        </div>
      </article>
    </>
  );
}
