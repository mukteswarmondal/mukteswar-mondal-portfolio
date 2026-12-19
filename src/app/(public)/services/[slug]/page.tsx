import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { WhatsAppBrandIcon } from '@/components/ui/brand-icons';
import { getPublicPortfolioBundle, getPublishedServiceBySlug } from '@/lib/data/portfolio';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbSchema, buildServiceSchema } from '@/lib/seo/structured-data';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { DynamicIcon } from '@/components/ui/dynamic-icon';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatWhatsAppUrl } from '@/lib/utils/cn';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [bundle, service] = await Promise.all([
    getPublicPortfolioBundle(),
    getPublishedServiceBySlug(slug),
  ]);

  if (!service) {
    return { title: 'Service Not Found' };
  }

  return buildPageMetadata({
    bundle,
    slug: `/services/${service.slug}`,
    fallbackTitle: `${service.title} | Mukteswar Mondal`,
    fallbackDescription: service.short_description,
    override: {
      meta_title: service.meta_title || undefined,
      meta_description: service.meta_description || undefined,
    },
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [bundle, service] = await Promise.all([
    getPublicPortfolioBundle(),
    getPublishedServiceBySlug(slug),
  ]);

  if (!service) {
    notFound();
  }

  const waUrl = formatWhatsAppUrl(
    bundle.profile.whatsapp_number || bundle.settings.whatsapp_number,
    `Hello Mukteswar, I would like to enquire about ${service.title}.`
  );

  const relatedProjects = bundle.projects.slice(0, 2);

  const jsonLd = [
    buildServiceSchema(service, bundle.profile.full_name),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: service.title, path: `/services/${service.slug}` },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Services', href: '/services' },
            { name: service.title },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <header className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                  <DynamicIcon name={service.icon_name} className="h-7 w-7" />
                </div>
                {service.show_price && service.starting_price ? (
                  <Badge>Starting from {service.starting_price}</Badge>
                ) : null}
              </div>

              <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
                {service.title}
              </h1>

              <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {service.short_description}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button asChild size="lg">
                  <Link href={`/contact?service=${encodeURIComponent(service.title)}`}>
                    Request Quotation
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>

                {waUrl ? (
                  <Button asChild variant="outline" size="lg">
                    <a href={waUrl} target="_blank" rel="noopener noreferrer">
                      <WhatsAppBrandIcon className="h-4 w-4 text-emerald-500" />
                      WhatsApp Enquiry
                    </a>
                  </Button>
                ) : null}
              </div>
            </header>

            {service.detailed_description ? (
              <section className="space-y-3">
                <h2 className="font-heading text-2xl font-bold">Overview</h2>
                <p className="whitespace-pre-line text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {service.detailed_description}
                </p>
              </section>
            ) : null}

            {service.features && service.features.length > 0 ? (
              <section className="space-y-4">
                <h2 className="font-heading text-2xl font-bold">Key Deliverables &amp; Features</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {service.features.map((feat) => (
                    <div
                      key={feat.id}
                      className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5"
                    >
                      <h3 className="font-heading text-base font-semibold">{feat.title}</h3>
                      {feat.description ? (
                        <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{feat.description}</p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {service.benefits && service.benefits.length > 0 ? (
              <section className="space-y-4">
                <h2 className="font-heading text-2xl font-bold">Business Benefits</h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/50 p-3.5 text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {service.development_process && service.development_process.length > 0 ? (
              <section className="space-y-4">
                <h2 className="font-heading text-2xl font-bold">Development Process</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {service.development_process.map((step) => (
                    <div
                      key={step.step}
                      className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5"
                    >
                      <span className="font-mono text-xs font-bold text-[var(--accent-primary)]">
                        STEP {step.step}
                      </span>
                      <h3 className="mt-1 font-heading text-base font-bold">{step.title}</h3>
                      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{step.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {service.faqs && service.faqs.length > 0 ? (
              <section className="space-y-4">
                <h2 className="font-heading text-2xl font-bold">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {service.faqs.map((faq) => (
                    <details
                      key={faq.id}
                      className="group rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5"
                    >
                      <summary className="cursor-pointer font-heading text-base font-semibold text-[var(--text-primary)]">
                        {faq.question}
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            {service.technologies && service.technologies.length > 0 ? (
              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 space-y-4">
                <h2 className="font-heading text-base font-bold">Core Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="rounded-2xl border border-[var(--border-color)] bg-gradient-to-br from-[var(--bg-card)] to-[var(--accent-soft)] p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold">Discuss Your Requirements</h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Share your goals and timeline to receive a tailored technical plan and quotation.
              </p>
              <Button asChild className="w-full">
                <Link href={`/contact?service=${encodeURIComponent(service.title)}`}>
                  Request Quotation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            {relatedProjects.length > 0 ? (
              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 space-y-4">
                <h2 className="font-heading text-base font-bold">Related Work</h2>
                <div className="space-y-3">
                  {relatedProjects.map((proj) => (
                    <Link
                      key={proj.id}
                      href={`/projects/${proj.slug}`}
                      className="block rounded-xl border border-[var(--border-color)] p-3.5 hover:border-[var(--accent-primary)]/45 transition-colors"
                    >
                      <p className="font-heading text-sm font-semibold">{proj.title}</p>
                      <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-2">
                        {proj.short_description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>

        <div className="mt-12">
          <Button asChild variant="ghost" size="sm">
            <Link href="/services">
              <ArrowLeft className="h-4 w-4" />
              Back to All Services
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
