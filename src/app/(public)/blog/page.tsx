import type { Metadata } from 'next';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbSchema } from '@/lib/seo/structured-data';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { BlogExplorer } from '@/components/blog/blog-explorer';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPortfolioBundle();
  return buildPageMetadata({
    bundle,
    slug: '/blog',
    fallbackTitle: 'Engineering Blog & Insights | Mukteswar Mondal',
    fallbackDescription:
      'Articles and practical notes on web development, software architecture, ERP & CRM systems, and business automation.',
  });
}

export default async function BlogPage() {
  const bundle = await getPublicPortfolioBundle();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Blog' }]} />

        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            Journal &amp; Technical Writing
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Articles &amp; Engineering Notes
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Deep dives into full-stack web engineering, ERP &amp; CRM architecture, database modeling, and business automation.
          </p>
        </div>

        <BlogExplorer posts={bundle.blogPosts} categories={bundle.blogCategories} />
      </div>
    </>
  );
}
