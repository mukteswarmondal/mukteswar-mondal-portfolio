import type { Metadata } from 'next';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPortfolioBundle();
  return buildPageMetadata({
    bundle,
    slug: '/terms',
    fallbackTitle: 'Terms and Conditions | Mukteswar Mondal',
    fallbackDescription:
      'Terms and conditions governing the use of this portfolio website and digital services.',
  });
}

export default async function TermsPage() {
  const bundle = await getPublicPortfolioBundle();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Terms & Conditions' }]} />
      <h1 className="font-heading text-4xl font-bold tracking-tight">Terms and Conditions</h1>
      <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
        Last updated: December 2026
      </p>

      <div className="article-prose mt-8 space-y-6">
        <p>
          By accessing and browsing this website operated for {bundle.profile.full_name}, you agree to these Terms and Conditions.
        </p>
        <h2>1. Intellectual Property</h2>
        <p>
          All original editorial copy, interface designs, case study materials, and visual assets published on this website remain the intellectual property of {bundle.profile.full_name} or respective credited owners unless explicitly stated otherwise.
        </p>
        <h2>2. Enquiries &amp; Quotations</h2>
        <p>
          Submitting an enquiry through the contact form does not constitute a binding contract. Project scope, timelines, deliverables, and commercial terms are governed exclusively by written agreements signed by both parties.
        </p>
        <h2>3. External Links</h2>
        <p>
          This website may link to external websites, repositories, or social profiles. We are not responsible for the content or privacy practices of third-party websites.
        </p>
        <h2>4. Limitation of Liability</h2>
        <p>
          Information on this website is provided &ldquo;as is&rdquo; for general informational and professional branding purposes without warranties of any kind.
        </p>
      </div>
    </div>
  );
}
