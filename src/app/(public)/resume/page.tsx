import type { Metadata } from 'next';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbSchema } from '@/lib/seo/structured-data';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { ResumeActions } from '@/components/portfolio/resume-actions';
import { formatDateRange } from '@/lib/utils/cn';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPortfolioBundle();
  return buildPageMetadata({
    bundle,
    slug: '/resume',
    fallbackTitle: 'Resume & Curriculum Vitae | Mukteswar Mondal',
    fallbackDescription:
      "View and download Mukteswar Mondal's ATS-friendly online resume, technical stack, and professional profile.",
  });
}

export default async function ResumePage() {
  const bundle = await getPublicPortfolioBundle();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Resume', path: '/resume' },
  ]);

  const summary =
    bundle.resume?.professional_summary || bundle.profile.short_intro;
  const languages =
    bundle.resume?.languages?.length ? bundle.resume.languages : bundle.profile.languages;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Resume' }]} />
          <ResumeActions resume={bundle.resume} />
        </div>

        {/* ATS-Friendly Print Sheet */}
        <article className="print-sheet rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-8 sm:p-12 shadow-sm space-y-8">
          {/* Header */}
          <header className="border-b border-[var(--border-color)] pb-6">
            <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              {bundle.profile.full_name}
            </h1>
            <p className="mt-1.5 text-base font-medium text-[var(--accent-primary)]">
              {bundle.profile.designation}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[var(--text-secondary)]">
              {bundle.profile.location ? <span>Location: {bundle.profile.location}</span> : null}
              {bundle.profile.email ? <span>Email: {bundle.profile.email}</span> : null}
              {bundle.profile.phone ? <span>Phone: {bundle.profile.phone}</span> : null}
              {bundle.socialLinks
                .filter((s) => s.is_enabled && s.url)
                .slice(0, 3)
                .map((s) => (
                  <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" className="underline">
                    {s.platform}
                  </a>
                ))}
            </div>
          </header>

          {/* Professional Summary */}
          <section className="space-y-2.5">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
              Professional Summary
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{summary}</p>
            {bundle.resume?.highlights && bundle.resume.highlights.length > 0 ? (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-secondary)]">
                {bundle.resume.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            ) : null}
          </section>

          {/* Technical Skills */}
          {bundle.skillCategories.length > 0 && bundle.skills.length > 0 ? (
            <section className="space-y-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                Technical Skills
              </h2>
              <div className="space-y-2 text-sm">
                {bundle.skillCategories.map((cat) => {
                  const catSkills = bundle.skills.filter(
                    (s) => s.category_id === cat.id && s.is_published
                  );
                  if (catSkills.length === 0) return null;
                  return (
                    <p key={cat.id} className="text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--text-primary)]">{cat.name}: </span>
                      {catSkills.map((s) => s.name).join(', ')}
                    </p>
                  );
                })}
              </div>
            </section>
          ) : null}

          {/* Work Experience */}
          {bundle.experiences.length > 0 ? (
            <section className="space-y-4">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                Work Experience
              </h2>
              <div className="space-y-5">
                {bundle.experiences.map((exp) => (
                  <div key={exp.id} className="space-y-1.5">
                    <div className="flex flex-wrap justify-between gap-2">
                      <div>
                        <h3 className="font-heading text-base font-bold">{exp.designation}</h3>
                        <p className="text-sm text-[var(--text-secondary)]">
                          {exp.company_name}
                          {exp.location ? ` · ${exp.location}` : ''}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {formatDateRange(exp.start_date, exp.end_date, exp.is_current)}
                      </span>
                    </div>
                    {exp.responsibilities.length > 0 ? (
                      <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--text-secondary)]">
                        {exp.responsibilities.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* Projects */}
          {bundle.projects.length > 0 ? (
            <section className="space-y-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                Selected Projects
              </h2>
              <div className="space-y-3">
                {bundle.projects.slice(0, 5).map((proj) => (
                  <div key={proj.id}>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {proj.title}{' '}
                      <span className="font-mono text-xs font-normal text-[var(--text-muted)]">
                        ({proj.status})
                      </span>
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">{proj.short_description}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* Education */}
          {bundle.education.length > 0 ? (
            <section className="space-y-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                Education
              </h2>
              <div className="space-y-2.5">
                {bundle.education.map((edu) => (
                  <div key={edu.id} className="flex flex-wrap justify-between gap-2 text-sm">
                    <div>
                      <p className="font-semibold">
                        {edu.degree}
                        {edu.field_of_study ? ` — ${edu.field_of_study}` : ''}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">{edu.institution_name}</p>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {formatDateRange(edu.start_date, edu.end_date, edu.is_current)}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* Certifications */}
          {bundle.certifications.length > 0 ? (
            <section className="space-y-2">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                Certifications
              </h2>
              <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--text-secondary)]">
                {bundle.certifications.map((c) => (
                  <li key={c.id}>
                    {c.title} — {c.issuing_organization}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* Languages */}
          {languages && languages.length > 0 ? (
            <section className="space-y-1.5">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-muted)]">
                Languages
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">{languages.join(' · ')}</p>
            </section>
          ) : null}
        </article>
      </div>
    </>
  );
}
