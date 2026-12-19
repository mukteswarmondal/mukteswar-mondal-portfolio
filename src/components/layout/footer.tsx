'use client';

import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { MonogramLogo } from './monogram-logo';
import { DynamicIcon } from '@/components/ui/dynamic-icon';
import { trackAnalyticsEvent } from '@/lib/analytics/events';
import type { NavigationItem, PersonalProfile, SiteSettings, SocialLink } from '@/types/database';

interface FooterProps {
  settings: SiteSettings;
  profile: PersonalProfile;
  navigationItems: NavigationItem[];
  socialLinks: SocialLink[];
  isPreviewMode: boolean;
}

export function Footer({
  settings,
  profile,
  navigationItems,
  socialLinks,
  isPreviewMode,
}: FooterProps) {
  const enabledSocials = socialLinks.filter((s) => s.is_enabled && s.url);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <MonogramLogo size="md" />
              <div>
                <p className="font-heading text-base font-semibold text-[var(--text-primary)]">
                  {profile.full_name}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {settings.site_tagline}
                </p>
              </div>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              {settings.footer_text}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
              {profile.location ? (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  {profile.location}
                </span>
              ) : null}
              {profile.email ? (
                <a
                  href={`mailto:${profile.email}`}
                  onClick={() => trackAnalyticsEvent('email_click', { location: 'footer' })}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  {profile.email}
                </a>
              ) : null}
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {navigationItems
                .filter((item) => item.is_enabled)
                .map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              <li>
                <Link
                  href="/resume"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Resume
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Connect */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Connect &amp; Legal
            </h2>
            {enabledSocials.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {enabledSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    onClick={() =>
                      trackAnalyticsEvent('social_link_click', { platform: social.platform, location: 'footer' })
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-all hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)]"
                  >
                    <DynamicIcon name={social.icon_name} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]">
              <Link href="/privacy-policy" className="hover:text-[var(--text-primary)] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[var(--text-primary)] transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 font-medium text-[var(--accent-primary)] hover:underline"
              >
                Start a Conversation
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-color)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {settings.copyright_text}
          </p>
          <div className="flex items-center gap-4">
            {isPreviewMode ? (
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-600 dark:text-amber-400">
                Local Preview Mode (Sample Content)
              </span>
            ) : null}
            <Link href="/rss.xml" className="hover:text-[var(--text-primary)] transition-colors">
              RSS Feed
            </Link>
            <Link href="/sitemap.xml" className="hover:text-[var(--text-primary)] transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
