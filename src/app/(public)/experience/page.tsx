import type { Metadata } from 'next';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbSchema } from '@/lib/seo/structured-data';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { ExperienceTimeline } from '@/components/sections/experience-timeline';
import { ContactCtaSection } from '@/components/sections/contact-cta-section';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPortfolioBundle();
  return buildPageMetadata({
    bundle,
    slug: '/experience',
    fallbackTitle: 'Experience & Qualifications | Mukteswar Mondal',
    fallbackDescription:
      "View Mukteswar Mondal's professional timeline, education, certifications, and verified milestones.",
  });
}

export default async function ExperiencePage() {
  const bundle = await getPublicPortfolioBundle();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Experience', path: '/experience' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Experience' }]} />
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            Timeline &amp; Credentials
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Professional Experience &amp; Milestones
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            A chronological record of verified engineering roles, education, certifications, and recognitions.
          </p>
        </div>

        <ExperienceTimeline
          experiences={bundle.experiences}
          education={bundle.education}
          certifications={bundle.certifications}
          achievements={bundle.achievements}
        />
      </div>

      <ContactCtaSection profile={bundle.profile} settings={bundle.settings} />
    </>
  );
}
