import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CalendarCheck, Mail, MapPin, Phone } from 'lucide-react';
import { WhatsAppBrandIcon } from '@/components/ui/brand-icons';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbSchema } from '@/lib/seo/structured-data';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { ContactForm } from '@/components/forms/contact-form';
import { DynamicIcon } from '@/components/ui/dynamic-icon';
import { formatWhatsAppUrl } from '@/lib/utils/cn';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPortfolioBundle();
  return buildPageMetadata({
    bundle,
    slug: '/contact',
    fallbackTitle: 'Contact Mukteswar Mondal | Start a Software Project',
    fallbackDescription:
      'Get in touch with Mukteswar Mondal for custom software development, web applications, ERP/CRM solutions, or technical consultation.',
  });
}

async function ContactFormLoader({
  searchParams,
  services,
  isPreviewMode,
}: {
  searchParams: Promise<{ service?: string }>;
  services: Array<{ title: string; slug: string }>;
  isPreviewMode: boolean;
}) {
  const resolved = await searchParams;
  return (
    <ContactForm
      services={services}
      defaultService={resolved?.service}
      sourcePage="/contact"
      isPreviewMode={isPreviewMode}
    />
  );
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const bundle = await getPublicPortfolioBundle();
  const waUrl = formatWhatsAppUrl(
    bundle.profile.whatsapp_number || bundle.settings.whatsapp_number,
    bundle.settings.whatsapp_prefill_message
  );
  const linkedinLink = bundle.socialLinks.find(
    (s) => s.platform === 'LinkedIn' && s.is_enabled && s.url
  );

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Contact' }]} />

        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            Contact &amp; Enquiries
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s Build Something Great Together.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Have a software product, corporate website, ERP/CRM platform, or engineering role in mind? Share a few details below and I will respond promptly.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Form Card */}
          <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8 lg:col-span-7 shadow-xs">
            <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-[var(--bg-secondary)]" />}>
              <ContactFormLoader
                searchParams={searchParams}
                services={bundle.services.map((s) => ({ title: s.title, slug: s.slug }))}
                isPreviewMode={bundle.isPreviewMode}
              />
            </Suspense>
          </div>

          {/* Direct Channels */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 sm:p-8 space-y-5">
              <h2 className="font-heading text-xl font-bold">Direct Channels</h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Prefer reaching out directly? Use any configured channel below.
              </p>

              <div className="space-y-3">
                {bundle.profile.email ? (
                  <a
                    href={`mailto:${bundle.profile.email}`}
                    className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-color)] p-4 transition-colors hover:border-[var(--accent-primary)]/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">Email</p>
                      <p className="text-sm font-medium">{bundle.profile.email}</p>
                    </div>
                  </a>
                ) : null}

                {bundle.profile.phone ? (
                  <a
                    href={`tel:${bundle.profile.phone}`}
                    className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-color)] p-4 transition-colors hover:border-[var(--accent-primary)]/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">Call</p>
                      <p className="text-sm font-medium">{bundle.profile.phone}</p>
                    </div>
                  </a>
                ) : null}

                {waUrl ? (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-4 transition-colors hover:border-emerald-500/60"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      <WhatsAppBrandIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">WhatsApp Chat</p>
                      <p className="text-sm font-medium">Start instant WhatsApp conversation</p>
                    </div>
                  </a>
                ) : null}

                {linkedinLink ? (
                  <a
                    href={linkedinLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-color)] p-4 transition-colors hover:border-[var(--accent-primary)]/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <DynamicIcon name={linkedinLink.icon_name} className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">LinkedIn</p>
                      <p className="text-sm font-medium">Connect on LinkedIn</p>
                    </div>
                  </a>
                ) : null}

                {bundle.settings.booking_url ? (
                  <a
                    href={bundle.settings.booking_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-color)] p-4 transition-colors hover:border-[var(--accent-primary)]/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                      <CalendarCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">Schedule Call</p>
                      <p className="text-sm font-medium">Book a 1:1 Discovery Meeting</p>
                    </div>
                  </a>
                ) : null}

                {bundle.profile.location ? (
                  <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/50 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-card)] text-[var(--accent-primary)]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">Location</p>
                      <p className="text-sm font-medium">{bundle.profile.location}</p>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
