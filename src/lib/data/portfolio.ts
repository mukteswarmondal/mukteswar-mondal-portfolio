import { cacheLife, cacheTag } from 'next/cache';
import { createPublicSupabaseClient } from '@/lib/supabase/public';
import { getSupabaseConfig, isLocalPreviewMode } from '@/lib/supabase/env';
import { PREVIEW_PORTFOLIO_BUNDLE } from './preview-data';
import type {
  AboutSection,
  AchievementItem,
  BlogCategory,
  BlogPost,
  BlogTag,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  HeroSection,
  HomepageSectionConfig,
  NavigationItem,
  PageSeoRecord,
  PersonalProfile,
  ProfessionalRole,
  ProjectCategory,
  ProjectItem,
  PublicPortfolioBundle,
  ResumeRecord,
  ServiceItem,
  SiteSettings,
  SkillCategory,
  SkillItem,
  SocialLink,
  StatisticItem,
  TestimonialItem,
} from '@/types/database';

export async function getPublicPortfolioBundle(): Promise<PublicPortfolioBundle> {
  'use cache';
  cacheTag('portfolio');
  cacheLife('hours');

  const { isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    if (isLocalPreviewMode()) {
      return PREVIEW_PORTFOLIO_BUNDLE;
    }
    return {
      ...PREVIEW_PORTFOLIO_BUNDLE,
      isPreviewMode: false,
      projects: [],
      blogPosts: [],
    };
  }

  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return PREVIEW_PORTFOLIO_BUNDLE;
  }

  const nowIso = new Date().toISOString();

  const [
    settingsRes,
    profileRes,
    heroRes,
    rolesRes,
    aboutRes,
    statsRes,
    expRes,
    eduRes,
    certRes,
    achRes,
    skillCatsRes,
    skillsRes,
    projCatsRes,
    projectsRes,
    servicesRes,
    testimonialsRes,
    blogCatsRes,
    blogPostsRes,
    socialRes,
    resumeRes,
    navRes,
    sectionsRes,
    seoRes,
  ] = await Promise.all([
    supabase.from('site_settings').select('*').limit(1).maybeSingle<SiteSettings>(),
    supabase.from('personal_profiles').select('*').eq('is_published', true).limit(1).maybeSingle<PersonalProfile>(),
    supabase.from('hero_sections').select('*').eq('is_published', true).limit(1).maybeSingle<HeroSection>(),
    supabase.from('professional_roles').select('*').eq('is_enabled', true).order('display_order', { ascending: true }),
    supabase.from('about_sections').select('*').eq('is_published', true).limit(1).maybeSingle<AboutSection>(),
    supabase.from('statistics').select('*').eq('is_enabled', true).order('display_order', { ascending: true }),
    supabase
      .from('experiences')
      .select('*')
      .eq('is_published', true)
      .is('deleted_at', null)
      .order('display_order', { ascending: true })
      .order('start_date', { ascending: false }),
    supabase
      .from('education')
      .select('*')
      .eq('is_published', true)
      .is('deleted_at', null)
      .order('display_order', { ascending: true })
      .order('start_date', { ascending: false }),
    supabase
      .from('certifications')
      .select('*')
      .eq('is_published', true)
      .is('deleted_at', null)
      .order('display_order', { ascending: true }),
    supabase
      .from('achievements')
      .select('*')
      .eq('is_published', true)
      .is('deleted_at', null)
      .order('display_order', { ascending: true }),
    supabase.from('skill_categories').select('*').eq('is_enabled', true).order('display_order', { ascending: true }),
    supabase.from('skills').select('*').eq('is_published', true).order('display_order', { ascending: true }),
    supabase.from('project_categories').select('*').eq('is_enabled', true).order('display_order', { ascending: true }),
    supabase
      .from('projects')
      .select('*, category:project_categories(*), images:project_images(*), technologies:project_technologies(*)')
      .eq('is_published', true)
      .is('deleted_at', null)
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: false }),
    supabase
      .from('services')
      .select('*, features:service_features(*), faqs:service_faqs(*)')
      .eq('is_enabled', true)
      .is('deleted_at', null)
      .order('display_order', { ascending: true }),
    supabase
      .from('testimonials')
      .select('*, project:projects(title, slug)')
      .eq('is_approved', true)
      .is('deleted_at', null)
      .order('display_order', { ascending: true }),
    supabase.from('blog_categories').select('*').eq('is_enabled', true).order('display_order', { ascending: true }),
    supabase
      .from('blog_posts')
      .select('*, category:blog_categories(*), blog_post_tags(tag:blog_tags(*))')
      .is('deleted_at', null)
      .or(`status.eq.published,and(status.eq.scheduled,scheduled_for.lte.${nowIso})`)
      .order('published_at', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false }),
    supabase.from('social_links').select('*').eq('is_enabled', true).order('display_order', { ascending: true }),
    supabase.from('resumes').select('*').eq('is_active', true).limit(1).maybeSingle<ResumeRecord>(),
    supabase.from('navigation_items').select('*').eq('is_enabled', true).order('display_order', { ascending: true }),
    supabase.from('homepage_sections').select('*').order('display_order', { ascending: true }),
    supabase.from('page_seo').select('*'),
  ]);

  const schemaMissing = [settingsRes.error, profileRes.error, expRes.error].some(
    (err) =>
      err &&
      (err.code === 'PGRST205' ||
        err.code === '42P01' ||
        err.message?.includes('Could not find the table'))
  );

  if (schemaMissing) {
    if (process.env.VERCEL_ENV !== 'production') {
      return PREVIEW_PORTFOLIO_BUNDLE;
    }
    return {
      ...PREVIEW_PORTFOLIO_BUNDLE,
      isPreviewMode: false,
      projects: [],
      blogPosts: [],
    };
  }

  const rawPosts = (blogPostsRes.data ?? []) as Array<
    BlogPost & { blog_post_tags?: Array<{ tag: BlogTag | null }> }
  >;

  const blogPosts: BlogPost[] = rawPosts.map((post) => ({
    ...post,
    tags: (post.blog_post_tags ?? [])
      .map((entry) => entry.tag)
      .filter((t): t is BlogTag => Boolean(t)),
  }));

  return {
    isPreviewMode: false,
    settings: settingsRes.data ?? PREVIEW_PORTFOLIO_BUNDLE.settings,
    profile: profileRes.data ?? PREVIEW_PORTFOLIO_BUNDLE.profile,
    hero: heroRes.data ?? PREVIEW_PORTFOLIO_BUNDLE.hero,
    roles: (rolesRes.data as ProfessionalRole[] | null) ?? PREVIEW_PORTFOLIO_BUNDLE.roles,
    about: aboutRes.data ?? PREVIEW_PORTFOLIO_BUNDLE.about,
    statistics: (statsRes.data as StatisticItem[] | null) ?? [],
    experiences: (expRes.data as ExperienceItem[] | null) ?? [],
    education: (eduRes.data as EducationItem[] | null) ?? [],
    certifications: (certRes.data as CertificationItem[] | null) ?? [],
    achievements: (achRes.data as AchievementItem[] | null) ?? [],
    skillCategories: (skillCatsRes.data as SkillCategory[] | null) ?? [],
    skills: (skillsRes.data as SkillItem[] | null) ?? [],
    projectCategories: (projCatsRes.data as ProjectCategory[] | null) ?? [],
    projects: (projectsRes.data as ProjectItem[] | null) ?? [],
    services: (servicesRes.data as ServiceItem[] | null) ?? [],
    testimonials: (testimonialsRes.data as TestimonialItem[] | null) ?? [],
    blogCategories: (blogCatsRes.data as BlogCategory[] | null) ?? [],
    blogPosts,
    socialLinks: (socialRes.data as SocialLink[] | null) ?? [],
    resume: resumeRes.data ?? null,
    navigationItems:
      (navRes.data as NavigationItem[] | null)?.length
        ? (navRes.data as NavigationItem[])
        : PREVIEW_PORTFOLIO_BUNDLE.navigationItems,
    homepageSections:
      (sectionsRes.data as HomepageSectionConfig[] | null)?.length
        ? (sectionsRes.data as HomepageSectionConfig[])
        : PREVIEW_PORTFOLIO_BUNDLE.homepageSections,
    pageSeo: (seoRes.data as PageSeoRecord[] | null) ?? [],
  };
}

export async function getPublishedProjectBySlug(slug: string): Promise<ProjectItem | null> {
  'use cache';
  cacheTag('portfolio', `project-${slug}`);
  cacheLife('hours');

  const bundle = await getPublicPortfolioBundle();
  return bundle.projects.find((p) => p.slug === slug) ?? null;
}

export async function getPublishedServiceBySlug(slug: string): Promise<ServiceItem | null> {
  'use cache';
  cacheTag('portfolio', `service-${slug}`);
  cacheLife('hours');

  const bundle = await getPublicPortfolioBundle();
  return bundle.services.find((s) => s.slug === slug) ?? null;
}

export async function getPublishedBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  'use cache';
  cacheTag('portfolio', `blog-${slug}`);
  cacheLife('hours');

  const bundle = await getPublicPortfolioBundle();
  return bundle.blogPosts.find((p) => p.slug === slug) ?? null;
}

export function getPageSeoBySlug(bundle: PublicPortfolioBundle, slug: string): PageSeoRecord | undefined {
  return bundle.pageSeo.find((item) => item.page_slug === slug);
}
