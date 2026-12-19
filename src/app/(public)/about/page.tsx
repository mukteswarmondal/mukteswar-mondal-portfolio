import type { Metadata } from 'next';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbSchema, buildPersonSchema } from '@/lib/seo/structured-data';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { AboutSection } from '@/components/sections/about-section';
import { ContactCtaSection } from '@/components/sections/contact-cta-section';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPortfolioBundle();
  return buildPageMetadata({
    bundle,
    slug: '/about',
    fallbackTitle: 'About Mukteswar Mondal | Software Developer & Digital Solutions Specialist',
    fallbackDescription:
      "Learn about Mukteswar Mondal's engineering philosophy, technical background, core values, and approach to building practical digital solutions.",
    ogType: 'profile',
  });
}

export default async function AboutPage() {
  const bundle = await getPublicPortfolioBundle();
  const jsonLd = [
    buildPersonSchema(bundle),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'About' }]} />
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            Personal Brand &amp; Background
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            About {bundle.profile.full_name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {bundle.profile.short_intro}
          </p>
        </div>
      </div>

      <AboutSection about={bundle.about} profile={bundle.profile} resume={bundle.resume} />
      <ContactCtaSection profile={bundle.profile} settings={bundle.settings} />
    </>
  );
}
