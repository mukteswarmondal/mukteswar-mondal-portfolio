import type { Metadata } from 'next';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbSchema } from '@/lib/seo/structured-data';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { SkillsSection } from '@/components/sections/skills-section';
import { ContactCtaSection } from '@/components/sections/contact-cta-section';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPortfolioBundle();
  return buildPageMetadata({
    bundle,
    slug: '/skills',
    fallbackTitle: 'Technical Skills & Stack | Mukteswar Mondal',
    fallbackDescription:
      "Explore Mukteswar Mondal's technical stack across frontend, backend, databases, mobile apps, cloud deployment, and business software.",
  });
}

export default async function SkillsPage() {
  const bundle = await getPublicPortfolioBundle();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Skills', path: '/skills' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Skills' }]} />
      </div>
      <SkillsSection categories={bundle.skillCategories} skills={bundle.skills} />
      <ContactCtaSection profile={bundle.profile} settings={bundle.settings} />
    </>
  );
}
