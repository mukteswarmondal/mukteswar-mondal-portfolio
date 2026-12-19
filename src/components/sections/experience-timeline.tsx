import Image from 'next/image';
import { Award, Briefcase, ExternalLink, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/animations/motion-primitives';
import { formatDateRange, formatReadableDate } from '@/lib/utils/cn';
import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
} from '@/types/database';

interface ExperienceTimelineProps {
  experiences: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
}

export function ExperienceTimeline({
  experiences,
  education,
  certifications,
  achievements,
}: ExperienceTimelineProps) {
  const hasAny =
    experiences.length > 0 ||
    education.length > 0 ||
    certifications.length > 0 ||
    achievements.length > 0;

  if (!hasAny) {
    return (
      <div className="rounded-3xl border border-dashed border-[var(--border-color)] bg-[var(--bg-card)] p-10 text-center">
        <Briefcase className="mx-auto mb-3 h-8 w-8 text-[var(--accent-primary)]" />
        <h2 className="font-heading text-xl font-semibold">Verified Timeline Pending</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[var(--text-secondary)]">
          No employment history, academic credentials, or awards are published yet. Verified records added from the admin dashboard will appear here automatically in chronological order.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      {/* 1. Professional Experience */}
      {experiences.length > 0 ? (
        <section aria-labelledby="exp-section-heading">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <h2 id="exp-section-heading" className="font-heading text-2xl font-bold">
                Professional Experience
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">Chronological work &amp; engineering history</p>
            </div>
          </div>

          <div className="relative space-y-8 border-l-2 border-[var(--border-color)] pl-6 sm:pl-8">
            {experiences.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.05} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] sm:-left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-primary)]"
                />
                <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 shadow-xs">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      {exp.company_logo_url ? (
                        <Image
                          src={exp.company_logo_url}
                          alt={exp.company_name}
                          width={44}
                          height={44}
                          className="h-11 w-11 rounded-xl border border-[var(--border-color)] bg-white object-contain p-1"
                        />
                      ) : null}
                      <div>
                        <h3 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                          {exp.designation}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 text-sm text-[var(--text-secondary)]">
                          {exp.company_website ? (
                            <a
                              href={exp.company_website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-[var(--accent-primary)] hover:underline"
                            >
                              {exp.company_name}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ) : (
                            <span className="font-medium text-[var(--text-primary)]">{exp.company_name}</span>
                          )}
                          <span>·</span>
                          <Badge variant="secondary">{exp.employment_type}</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="text-right text-xs text-[var(--text-secondary)]">
                      <p className="font-mono font-medium text-[var(--text-primary)]">
                        {formatDateRange(exp.start_date, exp.end_date, exp.is_current)}
                      </p>
                      {exp.location ? (
                        <p className="mt-1 inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {exp.location}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {exp.summary ? (
                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">{exp.summary}</p>
                  ) : null}

                  {exp.responsibilities && exp.responsibilities.length > 0 ? (
                    <div className="mt-4">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                        Responsibilities
                      </p>
                      <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                        {exp.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {exp.achievements && exp.achievements.length > 0 ? (
                    <div className="mt-4">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                        Key Achievements
                      </p>
                      <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                        {exp.achievements.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {exp.technologies && exp.technologies.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-color)]/60">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {/* 2. Education */}
      {education.length > 0 ? (
        <section aria-labelledby="edu-section-heading">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h2 id="edu-section-heading" className="font-heading text-2xl font-bold">
                Education
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">Academic qualifications</p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {education.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.05} className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-lg font-bold">{edu.degree}</h3>
                    {edu.field_of_study ? (
                      <p className="text-sm font-medium text-[var(--accent-primary)]">{edu.field_of_study}</p>
                    ) : null}
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{edu.institution_name}</p>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {formatDateRange(edu.start_date, edu.end_date, edu.is_current)}
                  </span>
                </div>
                {edu.grade ? (
                  <p className="mt-3 font-mono text-xs text-[var(--text-secondary)]">Grade: {edu.grade}</p>
                ) : null}
                {edu.description ? (
                  <p className="mt-3 text-sm text-[var(--text-secondary)]">{edu.description}</p>
                ) : null}
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {/* 3. Certifications */}
      {certifications.length > 0 ? (
        <section aria-labelledby="cert-section-heading">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 id="cert-section-heading" className="font-heading text-2xl font-bold">
                Certifications
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">Verified technical credentials</p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {certifications.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.05} className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
                <h3 className="font-heading text-base font-bold">{cert.title}</h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{cert.issuing_organization}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                  {cert.issue_date ? <span>Issued {formatReadableDate(cert.issue_date)}</span> : null}
                  {cert.credential_id ? <span className="font-mono">ID: {cert.credential_id}</span> : null}
                </div>
                {cert.credential_url ? (
                  <a
                    href={cert.credential_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    Verify Credential
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : null}
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {/* 4. Awards & Achievements */}
      {achievements.length > 0 ? (
        <section aria-labelledby="ach-section-heading">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h2 id="ach-section-heading" className="font-heading text-2xl font-bold">
                Awards &amp; Achievements
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">Recognitions and milestones</p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {achievements.map((ach, idx) => (
              <Reveal key={ach.id} delay={idx * 0.05} className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-heading text-base font-bold">{ach.title}</h3>
                  {ach.achieved_date ? (
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {formatReadableDate(ach.achieved_date)}
                    </span>
                  ) : null}
                </div>
                {ach.issuer ? <p className="mt-1 text-sm text-[var(--accent-primary)]">{ach.issuer}</p> : null}
                {ach.description ? <p className="mt-2.5 text-sm text-[var(--text-secondary)]">{ach.description}</p> : null}
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
