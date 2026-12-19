import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Briefcase, Download, Globe, Languages, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/animations/motion-primitives';
import { MonogramLogo } from '@/components/layout/monogram-logo';
import type { AboutSection as AboutData, PersonalProfile, ResumeRecord } from '@/types/database';

interface AboutSectionProps {
  about: AboutData;
  profile: PersonalProfile;
  resume: ResumeRecord | null;
  compact?: boolean;
}

export function AboutSection({ about, profile, resume, compact = false }: AboutSectionProps) {
  const imageUrl = about.about_image_url || profile.profile_photo_url;
  const resumeHref = resume?.file_url ? '/api/resume/download' : '/resume';

  return (
    <section aria-labelledby="about-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Portrait + Key Metadata */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-3 shadow-sm">
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl bg-[var(--bg-secondary)] flex items-center justify-center">
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={profile.full_name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-3 p-8 text-center">
                    <MonogramLogo size="xl" />
                    <span className="font-heading text-lg font-semibold">{profile.full_name}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 space-y-4">
              <div className="grid gap-3.5 text-sm">
                {profile.location ? (
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Location</p>
                      <p className="font-medium text-[var(--text-primary)]">{profile.location}</p>
                    </div>
                  </div>
                ) : null}

                {(about.current_position || profile.designation) ? (
                  <div className="flex items-start gap-3">
                    <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Focus</p>
                      <p className="font-medium text-[var(--text-primary)]">
                        {about.current_position || profile.designation}
                      </p>
                    </div>
                  </div>
                ) : null}

                {profile.languages && profile.languages.length > 0 ? (
                  <div className="flex items-start gap-3">
                    <Languages className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Languages</p>
                      <p className="font-medium text-[var(--text-primary)]">{profile.languages.join(', ')}</p>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="pt-2 flex flex-wrap gap-2.5">
                <Button asChild size="sm" className="w-full sm:w-auto">
                  <Link href={resumeHref}>
                    <Download className="h-3.5 w-3.5" />
                    Download Resume
                  </Link>
                </Button>
                {compact ? (
                  <Button asChild variant="outline" size="sm" className="w-full sm:w-auto">
                    <Link href="/about">
                      Full Biography
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                ) : null}
              </div>
            </div>
          </Reveal>

          {/* Right Editorial Narrative */}
          <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                About Me
              </p>
              <h2 id="about-heading" className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                Engineering clarity into digital products and business operations.
              </h2>
            </div>

            <p className="text-lg font-medium leading-relaxed text-[var(--text-primary)]">
              {about.short_introduction}
            </p>

            {about.detailed_biography ? (
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {about.detailed_biography}
              </p>
            ) : null}

            {!compact && about.professional_journey ? (
              <div className="space-y-2 border-l-2 border-[var(--accent-primary)]/40 pl-5">
                <h3 className="font-heading text-base font-semibold text-[var(--text-primary)]">
                  Professional Journey
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {about.professional_journey}
                </p>
              </div>
            ) : null}

            {!compact && about.career_objectives ? (
              <div className="space-y-2">
                <h3 className="font-heading text-base font-semibold text-[var(--text-primary)]">
                  Career Objectives
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {about.career_objectives}
                </p>
              </div>
            ) : null}

            {/* Core Values & Interests */}
            <div className="grid gap-6 sm:grid-cols-2 pt-2">
              {about.core_values && about.core_values.length > 0 ? (
                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/60 p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                    Core Values
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {about.core_values.map((val) => (
                      <Badge key={val} variant="secondary">
                        {val}
                      </Badge>
                    ))}
                  </div>
                </div>
              ) : null}

              {about.personal_interests && about.personal_interests.length > 0 ? (
                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)]/60 p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                    Interests &amp; Focus
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {about.personal_interests.map((item) => (
                      <Badge key={item} variant="outline">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Optional Unbroken Technologies Association — shown only when enabled by admin */}
            {about.show_company_association && profile.company_name ? (
              <div className="rounded-2xl border border-[var(--accent-primary)]/25 bg-gradient-to-br from-[var(--bg-card)] to-[var(--accent-soft)] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    {profile.company_logo_url ? (
                      <Image
                        src={profile.company_logo_url}
                        alt={profile.company_name}
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded-xl border border-[var(--border-color)] bg-white object-contain p-1"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] font-heading font-bold text-[var(--accent-primary)]">
                        UT
                      </div>
                    )}
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-[var(--text-primary)]">
                        {profile.company_name}
                      </h3>
                      {profile.company_designation ? (
                        <p className="text-xs font-medium text-[var(--accent-primary)]">
                          {profile.company_designation}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {profile.company_website ? (
                    <Button asChild variant="outline" size="sm">
                      <a href={profile.company_website} target="_blank" rel="noopener noreferrer">
                        <Globe className="h-3.5 w-3.5" />
                        Company Website
                      </a>
                    </Button>
                  ) : null}
                </div>

                {profile.company_intro ? (
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {profile.company_intro}
                  </p>
                ) : null}

                {profile.company_responsibilities && profile.company_responsibilities.length > 0 ? (
                  <ul className="grid gap-1.5 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
                    {profile.company_responsibilities.map((resp) => (
                      <li key={resp} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
