-- ==============================================================================
-- Migration 002: Row Level Security (RLS) & Supabase Storage Buckets/Policies
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- Admin verification helper (SECURITY DEFINER avoids recursive RLS checks)
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
      AND is_active = TRUE
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;

-- ------------------------------------------------------------------------------
-- Enable RLS on all 35 tables
-- ------------------------------------------------------------------------------
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.personal_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.professional_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.about_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.statistics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skill_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_post_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiry_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_library ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_seo ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.navigation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homepage_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_logs ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------------------------
-- 1. admin_users (Admin only; never public)
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Admins can view admin_users" ON public.admin_users;
CREATE POLICY "Admins can view admin_users"
  ON public.admin_users FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Super admins can manage admin_users" ON public.admin_users;
CREATE POLICY "Super admins can manage admin_users"
  ON public.admin_users FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_users
      WHERE user_id = auth.uid() AND is_active = TRUE AND role = 'super_admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.admin_users
      WHERE user_id = auth.uid() AND is_active = TRUE AND role = 'super_admin'
    )
  );

-- ------------------------------------------------------------------------------
-- 2. Private operational tables (Admin only; never exposed to anon)
--    contact_enquiries, enquiry_notes, activity_logs, email_logs, media_library
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Admins manage contact_enquiries" ON public.contact_enquiries;
CREATE POLICY "Admins manage contact_enquiries"
  ON public.contact_enquiries FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins manage enquiry_notes" ON public.enquiry_notes;
CREATE POLICY "Admins manage enquiry_notes"
  ON public.enquiry_notes FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins read activity_logs" ON public.activity_logs;
CREATE POLICY "Admins read activity_logs"
  ON public.activity_logs FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins insert activity_logs" ON public.activity_logs;
CREATE POLICY "Admins insert activity_logs"
  ON public.activity_logs FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins read email_logs" ON public.email_logs;
CREATE POLICY "Admins read email_logs"
  ON public.email_logs FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins manage media_library" ON public.media_library;
CREATE POLICY "Admins manage media_library"
  ON public.media_library FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- 3. Public-readable CMS tables (only published/enabled rows for public; full CRUD for admin)
-- ------------------------------------------------------------------------------

-- site_settings
DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
CREATE POLICY "Public read site_settings"
  ON public.site_settings FOR SELECT
  TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admins manage site_settings" ON public.site_settings;
CREATE POLICY "Admins manage site_settings"
  ON public.site_settings FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- personal_profiles
DROP POLICY IF EXISTS "Public read published personal_profiles" ON public.personal_profiles;
CREATE POLICY "Public read published personal_profiles"
  ON public.personal_profiles FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage personal_profiles" ON public.personal_profiles;
CREATE POLICY "Admins manage personal_profiles"
  ON public.personal_profiles FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- hero_sections
DROP POLICY IF EXISTS "Public read published hero_sections" ON public.hero_sections;
CREATE POLICY "Public read published hero_sections"
  ON public.hero_sections FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage hero_sections" ON public.hero_sections;
CREATE POLICY "Admins manage hero_sections"
  ON public.hero_sections FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- professional_roles
DROP POLICY IF EXISTS "Public read enabled professional_roles" ON public.professional_roles;
CREATE POLICY "Public read enabled professional_roles"
  ON public.professional_roles FOR SELECT
  TO anon, authenticated
  USING (is_enabled = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage professional_roles" ON public.professional_roles;
CREATE POLICY "Admins manage professional_roles"
  ON public.professional_roles FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- about_sections
DROP POLICY IF EXISTS "Public read published about_sections" ON public.about_sections;
CREATE POLICY "Public read published about_sections"
  ON public.about_sections FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage about_sections" ON public.about_sections;
CREATE POLICY "Admins manage about_sections"
  ON public.about_sections FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- statistics
DROP POLICY IF EXISTS "Public read enabled statistics" ON public.statistics;
CREATE POLICY "Public read enabled statistics"
  ON public.statistics FOR SELECT
  TO anon, authenticated
  USING (is_enabled = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage statistics" ON public.statistics;
CREATE POLICY "Admins manage statistics"
  ON public.statistics FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- experiences
DROP POLICY IF EXISTS "Public read published experiences" ON public.experiences;
CREATE POLICY "Public read published experiences"
  ON public.experiences FOR SELECT
  TO anon, authenticated
  USING ((is_published = TRUE AND deleted_at IS NULL) OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage experiences" ON public.experiences;
CREATE POLICY "Admins manage experiences"
  ON public.experiences FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- education
DROP POLICY IF EXISTS "Public read published education" ON public.education;
CREATE POLICY "Public read published education"
  ON public.education FOR SELECT
  TO anon, authenticated
  USING ((is_published = TRUE AND deleted_at IS NULL) OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage education" ON public.education;
CREATE POLICY "Admins manage education"
  ON public.education FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- skill_categories
DROP POLICY IF EXISTS "Public read enabled skill_categories" ON public.skill_categories;
CREATE POLICY "Public read enabled skill_categories"
  ON public.skill_categories FOR SELECT
  TO anon, authenticated
  USING (is_enabled = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage skill_categories" ON public.skill_categories;
CREATE POLICY "Admins manage skill_categories"
  ON public.skill_categories FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- skills
DROP POLICY IF EXISTS "Public read published skills" ON public.skills;
CREATE POLICY "Public read published skills"
  ON public.skills FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage skills" ON public.skills;
CREATE POLICY "Admins manage skills"
  ON public.skills FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- project_categories
DROP POLICY IF EXISTS "Public read enabled project_categories" ON public.project_categories;
CREATE POLICY "Public read enabled project_categories"
  ON public.project_categories FOR SELECT
  TO anon, authenticated
  USING (is_enabled = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage project_categories" ON public.project_categories;
CREATE POLICY "Admins manage project_categories"
  ON public.project_categories FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- projects
DROP POLICY IF EXISTS "Public read published projects" ON public.projects;
CREATE POLICY "Public read published projects"
  ON public.projects FOR SELECT
  TO anon, authenticated
  USING ((is_published = TRUE AND deleted_at IS NULL) OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage projects" ON public.projects;
CREATE POLICY "Admins manage projects"
  ON public.projects FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- project_images
DROP POLICY IF EXISTS "Public read published project_images" ON public.project_images;
CREATE POLICY "Public read published project_images"
  ON public.project_images FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_images.project_id
        AND p.is_published = TRUE
        AND p.deleted_at IS NULL
    )
    OR public.is_admin()
  );

DROP POLICY IF EXISTS "Admins manage project_images" ON public.project_images;
CREATE POLICY "Admins manage project_images"
  ON public.project_images FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- project_technologies
DROP POLICY IF EXISTS "Public read published project_technologies" ON public.project_technologies;
CREATE POLICY "Public read published project_technologies"
  ON public.project_technologies FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.projects p
      WHERE p.id = project_technologies.project_id
        AND p.is_published = TRUE
        AND p.deleted_at IS NULL
    )
    OR public.is_admin()
  );

DROP POLICY IF EXISTS "Admins manage project_technologies" ON public.project_technologies;
CREATE POLICY "Admins manage project_technologies"
  ON public.project_technologies FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- services
DROP POLICY IF EXISTS "Public read enabled services" ON public.services;
CREATE POLICY "Public read enabled services"
  ON public.services FOR SELECT
  TO anon, authenticated
  USING ((is_enabled = TRUE AND deleted_at IS NULL) OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage services" ON public.services;
CREATE POLICY "Admins manage services"
  ON public.services FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- service_features
DROP POLICY IF EXISTS "Public read service_features" ON public.service_features;
CREATE POLICY "Public read service_features"
  ON public.service_features FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.services s
      WHERE s.id = service_features.service_id
        AND s.is_enabled = TRUE
        AND s.deleted_at IS NULL
    )
    OR public.is_admin()
  );

DROP POLICY IF EXISTS "Admins manage service_features" ON public.service_features;
CREATE POLICY "Admins manage service_features"
  ON public.service_features FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- service_faqs
DROP POLICY IF EXISTS "Public read service_faqs" ON public.service_faqs;
CREATE POLICY "Public read service_faqs"
  ON public.service_faqs FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.services s
      WHERE s.id = service_faqs.service_id
        AND s.is_enabled = TRUE
        AND s.deleted_at IS NULL
    )
    OR public.is_admin()
  );

DROP POLICY IF EXISTS "Admins manage service_faqs" ON public.service_faqs;
CREATE POLICY "Admins manage service_faqs"
  ON public.service_faqs FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- testimonials
DROP POLICY IF EXISTS "Public read approved testimonials" ON public.testimonials;
CREATE POLICY "Public read approved testimonials"
  ON public.testimonials FOR SELECT
  TO anon, authenticated
  USING ((is_approved = TRUE AND deleted_at IS NULL) OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage testimonials" ON public.testimonials;
CREATE POLICY "Admins manage testimonials"
  ON public.testimonials FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- certifications
DROP POLICY IF EXISTS "Public read published certifications" ON public.certifications;
CREATE POLICY "Public read published certifications"
  ON public.certifications FOR SELECT
  TO anon, authenticated
  USING ((is_published = TRUE AND deleted_at IS NULL) OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage certifications" ON public.certifications;
CREATE POLICY "Admins manage certifications"
  ON public.certifications FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- achievements
DROP POLICY IF EXISTS "Public read published achievements" ON public.achievements;
CREATE POLICY "Public read published achievements"
  ON public.achievements FOR SELECT
  TO anon, authenticated
  USING ((is_published = TRUE AND deleted_at IS NULL) OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage achievements" ON public.achievements;
CREATE POLICY "Admins manage achievements"
  ON public.achievements FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- blog_categories
DROP POLICY IF EXISTS "Public read enabled blog_categories" ON public.blog_categories;
CREATE POLICY "Public read enabled blog_categories"
  ON public.blog_categories FOR SELECT
  TO anon, authenticated
  USING (is_enabled = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage blog_categories" ON public.blog_categories;
CREATE POLICY "Admins manage blog_categories"
  ON public.blog_categories FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- blog_posts
DROP POLICY IF EXISTS "Public read published blog_posts" ON public.blog_posts;
CREATE POLICY "Public read published blog_posts"
  ON public.blog_posts FOR SELECT
  TO anon, authenticated
  USING (
    (
      deleted_at IS NULL
      AND (
        status = 'published'
        OR (status = 'scheduled' AND scheduled_for <= NOW())
      )
    )
    OR public.is_admin()
  );

DROP POLICY IF EXISTS "Admins manage blog_posts" ON public.blog_posts;
CREATE POLICY "Admins manage blog_posts"
  ON public.blog_posts FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- blog_tags
DROP POLICY IF EXISTS "Public read blog_tags" ON public.blog_tags;
CREATE POLICY "Public read blog_tags"
  ON public.blog_tags FOR SELECT
  TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admins manage blog_tags" ON public.blog_tags;
CREATE POLICY "Admins manage blog_tags"
  ON public.blog_tags FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- blog_post_tags
DROP POLICY IF EXISTS "Public read blog_post_tags" ON public.blog_post_tags;
CREATE POLICY "Public read blog_post_tags"
  ON public.blog_post_tags FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.blog_posts bp
      WHERE bp.id = blog_post_tags.post_id
        AND bp.deleted_at IS NULL
        AND (bp.status = 'published' OR (bp.status = 'scheduled' AND bp.scheduled_for <= NOW()))
    )
    OR public.is_admin()
  );

DROP POLICY IF EXISTS "Admins manage blog_post_tags" ON public.blog_post_tags;
CREATE POLICY "Admins manage blog_post_tags"
  ON public.blog_post_tags FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- social_links
DROP POLICY IF EXISTS "Public read enabled social_links" ON public.social_links;
CREATE POLICY "Public read enabled social_links"
  ON public.social_links FOR SELECT
  TO anon, authenticated
  USING (is_enabled = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage social_links" ON public.social_links;
CREATE POLICY "Admins manage social_links"
  ON public.social_links FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- resumes
DROP POLICY IF EXISTS "Public read active resumes" ON public.resumes;
CREATE POLICY "Public read active resumes"
  ON public.resumes FOR SELECT
  TO anon, authenticated
  USING (is_active = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage resumes" ON public.resumes;
CREATE POLICY "Admins manage resumes"
  ON public.resumes FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- page_seo
DROP POLICY IF EXISTS "Public read page_seo" ON public.page_seo;
CREATE POLICY "Public read page_seo"
  ON public.page_seo FOR SELECT
  TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admins manage page_seo" ON public.page_seo;
CREATE POLICY "Admins manage page_seo"
  ON public.page_seo FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- navigation_items
DROP POLICY IF EXISTS "Public read enabled navigation_items" ON public.navigation_items;
CREATE POLICY "Public read enabled navigation_items"
  ON public.navigation_items FOR SELECT
  TO anon, authenticated
  USING (is_enabled = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage navigation_items" ON public.navigation_items;
CREATE POLICY "Admins manage navigation_items"
  ON public.navigation_items FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- homepage_sections
DROP POLICY IF EXISTS "Public read homepage_sections" ON public.homepage_sections;
CREATE POLICY "Public read homepage_sections"
  ON public.homepage_sections FOR SELECT
  TO anon, authenticated
  USING (is_visible = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage homepage_sections" ON public.homepage_sections;
CREATE POLICY "Admins manage homepage_sections"
  ON public.homepage_sections FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ==============================================================================
-- Storage Buckets & Policies
-- ==============================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('profile-images', 'profile-images', TRUE, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('project-images', 'project-images', TRUE, 8388608, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('blog-images', 'blog-images', TRUE, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('company-logos', 'company-logos', TRUE, 2097152, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']),
  ('certificates', 'certificates', FALSE, 10485760, ARRAY['application/pdf', 'image/jpeg', 'image/png', 'image/webp']),
  ('resumes', 'resumes', TRUE, 10485760, ARRAY['application/pdf']),
  ('media', 'media', TRUE, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml', 'application/pdf'])
ON CONFLICT (id) DO NOTHING;

-- Public read access for public buckets only (certificates remains private!)
DROP POLICY IF EXISTS "Public read public portfolio buckets" ON storage.objects;
CREATE POLICY "Public read public portfolio buckets"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (
    bucket_id IN (
      'profile-images',
      'project-images',
      'blog-images',
      'company-logos',
      'resumes',
      'media'
    )
  );

-- Admin full access on all 7 buckets including private certificates
DROP POLICY IF EXISTS "Admins read all portfolio storage" ON storage.objects;
CREATE POLICY "Admins read all portfolio storage"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins upload to portfolio storage" ON storage.objects;
CREATE POLICY "Admins upload to portfolio storage"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    public.is_admin()
    AND bucket_id IN (
      'profile-images',
      'project-images',
      'blog-images',
      'company-logos',
      'certificates',
      'resumes',
      'media'
    )
  );

DROP POLICY IF EXISTS "Admins update portfolio storage" ON storage.objects;
CREATE POLICY "Admins update portfolio storage"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins delete portfolio storage" ON storage.objects;
CREATE POLICY "Admins delete portfolio storage"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (public.is_admin());
