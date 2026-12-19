import type { Metadata } from 'next';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbSchema } from '@/lib/seo/structured-data';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { ServicesSection } from '@/components/sections/services-section';
import { ContactCtaSection } from '@/components/sections/contact-cta-section';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPortfolioBundle();
  return buildPageMetadata({
    bundle,
    slug: '/services',
    fallbackTitle: 'Software & Web Development Services | Mukteswar Mondal',
    fallbackDescription:
      'Custom software development, website design, ERP/CRM systems, mobile apps, API integrations, and technical consultation by Mukteswar Mondal.',
  });
}

export default async function ServicesPage() {
  const bundle = await getPublicPortfolioBundle();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Services' }]} />
      </div>
      <ServicesSection services={bundle.services} />
      <ContactCtaSection profile={bundle.profile} settings={bundle.settings} />
    </>
  );
}
