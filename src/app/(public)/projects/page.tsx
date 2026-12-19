import type { Metadata } from 'next';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbSchema } from '@/lib/seo/structured-data';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { ProjectsSection } from '@/components/sections/projects-section';
import { ContactCtaSection } from '@/components/sections/contact-cta-section';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPortfolioBundle();
  return buildPageMetadata({
    bundle,
    slug: '/projects',
    fallbackTitle: 'Projects & Case Studies | Mukteswar Mondal',
    fallbackDescription:
      'Browse software engineering projects, web applications, ERP/CRM systems, and custom digital solutions by Mukteswar Mondal.',
  });
}

export default async function ProjectsPage() {
  const bundle = await getPublicPortfolioBundle();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Projects' }]} />
        {bundle.projects.length === 0 ? (
          <div className="my-10 rounded-3xl border border-dashed border-[var(--border-color)] bg-[var(--bg-card)] p-12 text-center">
            <h1 className="font-heading text-2xl font-bold">Portfolio Projects</h1>
            <p className="mx-auto mt-3 max-w-md text-sm text-[var(--text-secondary)]">
              No projects are currently published. Draft projects can be reviewed and published from the admin dashboard.
            </p>
          </div>
        ) : null}
      </div>
      <ProjectsSection projects={bundle.projects} categories={bundle.projectCategories} />
      <ContactCtaSection profile={bundle.profile} settings={bundle.settings} />
    </>
  );
}
