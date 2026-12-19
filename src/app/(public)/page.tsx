import type { Metadata } from 'next';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { buildPageMetadata } from '@/lib/seo/metadata';
import {
  buildPersonSchema,
  buildProfilePageSchema,
  buildWebsiteSchema,
} from '@/lib/seo/structured-data';
import { HeroSection } from '@/components/sections/hero-section';
import { StatisticsSection } from '@/components/sections/statistics-section';
import { AboutSection } from '@/components/sections/about-section';
import { SkillsSection } from '@/components/sections/skills-section';
import { ProjectsSection } from '@/components/sections/projects-section';
import { ServicesSection } from '@/components/sections/services-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { BlogSection } from '@/components/sections/blog-section';
import { ContactCtaSection } from '@/components/sections/contact-cta-section';

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getPublicPortfolioBundle();
  return buildPageMetadata({
    bundle,
    slug: '/',
    fallbackTitle: 'Mukteswar Mondal | Software Developer & Technology Entrepreneur',
    fallbackDescription:
      "Explore Mukteswar Mondal's portfolio, software development projects, technical expertise, professional experience and custom digital solutions.",
    ogType: 'profile',
  });
}

export default async function HomePage() {
  const bundle = await getPublicPortfolioBundle();
  const visibleSections = bundle.homepageSections
    .filter((s) => s.is_visible)
    .sort((a, b) => a.display_order - b.display_order);

  const renderSection = (key: string) => {
    switch (key) {
      case 'hero':
        return (
          <HeroSection
            key="hero"
            hero={bundle.hero}
            profile={bundle.profile}
            roles={bundle.roles}
            socialLinks={bundle.socialLinks}
            resume={bundle.resume}
          />
        );
      case 'statistics':
        return <StatisticsSection key="statistics" statistics={bundle.statistics} />;
      case 'about':
        return (
          <AboutSection
            key="about"
            about={bundle.about}
            profile={bundle.profile}
            resume={bundle.resume}
            compact
          />
        );
      case 'skills':
        return (
          <SkillsSection
            key="skills"
            categories={bundle.skillCategories}
            skills={bundle.skills}
            compact
          />
        );
      case 'projects':
        return (
          <ProjectsSection
            key="projects"
            projects={bundle.projects}
            categories={bundle.projectCategories}
            compact
          />
        );
      case 'services':
        return <ServicesSection key="services" services={bundle.services} compact />;
      case 'testimonials':
        return <TestimonialsSection key="testimonials" testimonials={bundle.testimonials} />;
      case 'blog':
        return <BlogSection key="blog" posts={bundle.blogPosts} />;
      case 'contact':
        return <ContactCtaSection key="contact" profile={bundle.profile} settings={bundle.settings} />;
      default:
        return null;
    }
  };

  const jsonLd = [
    buildPersonSchema(bundle),
    buildWebsiteSchema(bundle),
    buildProfilePageSchema(bundle),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div id="main-sections">{visibleSections.map((section) => renderSection(section.section_key))}</div>
    </>
  );
}
