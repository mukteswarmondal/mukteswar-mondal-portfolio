import type { Metadata } from 'next';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPortfolioBundle();
  return buildPageMetadata({
    bundle,
    slug: '/privacy-policy',
    fallbackTitle: 'Privacy Policy | Mukteswar Mondal',
    fallbackDescription:
      'Privacy policy detailing how personal and enquiry information is collected, stored, and protected.',
  });
}

export default async function PrivacyPolicyPage() {
  const bundle = await getPublicPortfolioBundle();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Privacy Policy' }]} />
      <h1 className="font-heading text-4xl font-bold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
        Last updated: December 2026
      </p>

      <div className="article-prose mt-8 space-y-6">
        <p>
          This Privacy Policy explains how {bundle.profile.full_name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses, and protects information submitted through this website.
        </p>
        <h2>1. Information We Collect</h2>
        <p>
          When you submit a project enquiry or contact request, we collect the details you voluntarily provide: your name, email address, optional phone number, company name, service interest, budget range, timeline, and message content.
        </p>
        <h2>2. How We Use Information</h2>
        <p>
          Submitted contact details are used solely to review your request, respond to enquiries, prepare requested quotations, and maintain communication records. We never sell or rent personal contact details to third parties.
        </p>
        <h2>3. Data Storage &amp; Security</h2>
        <p>
          Enquiry records are stored securely in PostgreSQL with Row Level Security enabled so only authorized administrators can view or manage enquiries. Email notifications are dispatched via encrypted TLS transport.
        </p>
        <h2>4. Analytics &amp; Preferences</h2>
        <p>
          Theme preference (light/dark/system) is stored locally in your browser. Optional analytics tools, if enabled by the site administrator, collect anonymized usage events without transmitting personal form contents.
        </p>
        <h2>5. Contact &amp; Data Deletion</h2>
        <p>
          You may request access to, correction of, or deletion of your enquiry records at any time by reaching out through the Contact page{bundle.profile.email ? ` or emailing ${bundle.profile.email}` : ''}.
        </p>
      </div>
    </div>
  );
}
