'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Cpu,
  Database,
  Download,
  Globe,
  MessageSquare,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DynamicIcon } from '@/components/ui/dynamic-icon';
import { MonogramLogo } from '@/components/layout/monogram-logo';
import { MagneticButton } from '@/components/animations/motion-primitives';
import { trackAnalyticsEvent } from '@/lib/analytics/events';
import type {
  HeroSection as HeroData,
  PersonalProfile,
  ProfessionalRole,
  ResumeRecord,
  SocialLink,
} from '@/types/database';

interface HeroSectionProps {
  hero: HeroData;
  profile: PersonalProfile;
  roles: ProfessionalRole[];
  socialLinks: SocialLink[];
  resume: ResumeRecord | null;
}

export function HeroSection({
  hero,
  profile,
  roles,
  socialLinks,
  resume,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const enabledRoles = roles.filter((r) => r.is_enabled);
  const [roleIndex, setRoleIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (enabledRoles.length <= 1) return;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % enabledRoles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [enabledRoles.length]);

  const portraitUrl = hero.portrait_image_url || profile.profile_photo_url;
  const enabledSocials = socialLinks.filter((s) => s.is_enabled && s.url);
  const resumeHref = resume?.file_url ? '/api/resume/download' : '/resume';
  const currentRole = enabledRoles[roleIndex]?.title ?? profile.designation;

  return (
    <section
      aria-label="Hero introduction"
      onMouseMove={(e) => {
        if (prefersReducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ x: nx * 14, y: ny * 14 });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative overflow-hidden border-b border-[var(--border-color)]/70"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-35 dark:opacity-25" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-[-8%] h-[440px] w-[440px] rounded-full bg-[var(--accent-primary)]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-[-10%] h-[360px] w-[360px] rounded-full bg-[var(--accent-secondary)]/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {hero.show_availability_badge && profile.availability_status ? (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>{profile.availability_text || 'Available for Opportunities'}</span>
              </motion.div>
            ) : null}

            <div className="space-y-3">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="font-mono text-sm font-medium uppercase tracking-widest text-[var(--accent-primary)]"
              >
                {hero.greeting_text}
              </motion.p>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-heading text-5xl font-bold leading-[0.98] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl"
              >
                <span className="block">{hero.headline_first}</span>
                <span className="block text-[var(--accent-primary)]">{hero.headline_second}</span>
              </motion.h1>

              {/* Animated Role Ticker */}
              <div className="min-h-[2.25rem] pt-1 flex items-center">
                <span className="mr-2.5 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  {'//'}
                </span>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentRole}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                    className="font-heading text-lg font-medium text-[var(--text-primary)] sm:text-xl"
                  >
                    {currentRole}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {hero.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <MagneticButton>
                <Button asChild size="lg" className="shadow-md shadow-[var(--accent-primary)]/15">
                  <Link href={hero.primary_cta_href}>
                    <span>{hero.primary_cta_label}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </MagneticButton>

              <Button
                asChild
                variant="outline"
                size="lg"
                onClick={() => trackAnalyticsEvent('resume_download', { source: 'hero' })}
              >
                <Link href={resumeHref}>
                  <Download className="h-4 w-4" />
                  <span>{hero.secondary_cta_label}</span>
                </Link>
              </Button>

              <Button asChild variant="ghost" size="lg">
                <Link href={hero.tertiary_cta_href}>
                  <MessageSquare className="h-4 w-4" />
                  <span>{hero.tertiary_cta_label}</span>
                </Link>
              </Button>
            </motion.div>

            {/* Configured Social Icons */}
            {enabledSocials.length > 0 ? (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap items-center gap-2.5 pt-2"
              >
                <span className="mr-1 font-mono text-xs text-[var(--text-muted)]">Connect:</span>
                {enabledSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    onClick={() =>
                      trackAnalyticsEvent('social_link_click', { platform: social.platform, location: 'hero' })
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]/80 text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)]"
                  >
                    <DynamicIcon name={social.icon_name} className="h-4 w-4" />
                  </a>
                ))}
              </motion.div>
            ) : null}
          </div>

          {/* Right Column: Portrait / Architectural Orbital Stage */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              animate={prefersReducedMotion ? undefined : { x: tilt.x, y: tilt.y }}
              transition={{ type: 'spring', stiffness: 140, damping: 20 }}
              className="relative flex h-[340px] w-[300px] items-center justify-center sm:h-[420px] sm:w-[370px] lg:h-[460px] lg:w-[400px]"
            >
              {/* Thin orbital rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-full border border-[var(--accent-primary)]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-9 rounded-full border border-dashed border-[var(--accent-secondary)]/25"
              />
              {/* Ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-12 rounded-full bg-gradient-to-tr from-[var(--accent-primary)]/20 via-transparent to-[var(--accent-secondary)]/20 blur-2xl"
              />

              {/* Portrait Frame — preserves exact identity of uploaded photograph without artificial face alteration */}
              <div className="relative z-10 flex h-[280px] w-[240px] items-center justify-center overflow-hidden rounded-[2rem] border border-[var(--border-color)] bg-[var(--bg-card)]/90 shadow-2xl backdrop-blur-sm sm:h-[360px] sm:w-[310px]">
                {portraitUrl ? (
                  <Image
                    src={portraitUrl}
                    alt={`${profile.full_name} — ${profile.designation}`}
                    fill
                    priority
                    sizes="(max-width: 640px) 240px, 310px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
                    <MonogramLogo size="xl" />
                    <div className="space-y-1">
                      <p className="font-heading text-base font-semibold text-[var(--text-primary)]">
                        {profile.full_name}
                      </p>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        Portrait Configurable in Admin
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Minimal floating technology icons */}
              {hero.show_floating_icons ? (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute left-2 top-12 z-20 flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]/90 text-[var(--accent-primary)] shadow-lg backdrop-blur-md"
                  >
                    <Code2 className="h-5 w-5" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute right-2 top-20 z-20 flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]/90 text-[var(--accent-secondary)] shadow-lg backdrop-blur-md"
                  >
                    <Globe className="h-5 w-5" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute bottom-14 left-4 z-20 flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]/90 text-[var(--accent-primary)] shadow-lg backdrop-blur-md"
                  >
                    <Database className="h-5 w-5" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute bottom-10 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]/90 text-[var(--text-primary)] shadow-lg backdrop-blur-md"
                  >
                    <Cpu className="h-5 w-5" />
                  </div>
                </>
              ) : null}
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        {hero.show_scroll_indicator ? (
          <div className="mt-10 flex justify-center lg:mt-14">
            <a
              href="#main-sections"
              aria-label="Scroll down to portfolio sections"
              className="group inline-flex flex-col items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <span>Scroll</span>
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
