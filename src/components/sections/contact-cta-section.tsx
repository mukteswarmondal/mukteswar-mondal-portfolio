'use client';

import Link from 'next/link';
import { ArrowRight, CalendarCheck, Mail } from 'lucide-react';
import { WhatsAppBrandIcon } from '@/components/ui/brand-icons';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/animations/motion-primitives';
import { formatWhatsAppUrl } from '@/lib/utils/cn';
import { trackAnalyticsEvent } from '@/lib/analytics/events';
import type { PersonalProfile, SiteSettings } from '@/types/database';

export function ContactCtaSection({
  profile,
  settings,
}: {
  profile: PersonalProfile;
  settings: SiteSettings;
}) {
  const waUrl = formatWhatsAppUrl(
    profile.whatsapp_number || settings.whatsapp_number,
    settings.whatsapp_prefill_message
  );

  return (
    <section aria-labelledby="cta-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-gradient-to-br from-[var(--bg-card)] via-[var(--bg-card)] to-[var(--accent-soft)] p-8 sm:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--accent-primary)]/15 blur-3xl"
          />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                Start a Conversation
              </p>
              <h2 id="cta-heading" className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                Let&apos;s Build Something Great Together.
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Looking to launch a custom web platform, streamline operations with ERP/CRM software, or collaborate on an engineering role? Let&apos;s discuss your goals.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/contact">
                  Start a Project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              {waUrl ? (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  onClick={() => trackAnalyticsEvent('whatsapp_click', { location: 'cta_banner' })}
                >
                  <a href={waUrl} target="_blank" rel="noopener noreferrer">
                    <WhatsAppBrandIcon className="h-4 w-4 text-emerald-500" />
                    WhatsApp
                  </a>
                </Button>
              ) : null}

              {profile.email ? (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  onClick={() => trackAnalyticsEvent('email_click', { location: 'cta_banner' })}
                >
                  <a href={`mailto:${profile.email}`}>
                    <Mail className="h-4 w-4" />
                    Email Directly
                  </a>
                </Button>
              ) : null}

              {settings.booking_url ? (
                <Button
                  asChild
                  variant="ghost"
                  size="lg"
                  onClick={() => trackAnalyticsEvent('book_meeting_click', { location: 'cta_banner' })}
                >
                  <a href={settings.booking_url} target="_blank" rel="noopener noreferrer">
                    <CalendarCheck className="h-4 w-4" />
                    Book a Meeting
                  </a>
                </Button>
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
