import { z } from 'zod';

const optionalUrlSchema = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((val) => (val === '' ? null : val ?? null))
  .refine(
    (val) => !val || val.startsWith('https://') || val.startsWith('http://') || val.startsWith('/'),
    'Must be a valid HTTP/HTTPS URL or relative path'
  );

const optionalEmailSchema = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((val) => (val === '' ? null : val ?? null))
  .refine((val) => !val || z.string().email().safeParse(val).success, 'Must be a valid email address');

export const contactEnquirySchema = z.object({
  full_name: z.string().trim().min(2, 'Please enter your full name').max(120, 'Name is too long'),
  email: z.string().trim().email('Please enter a valid email address').max(180),
  phone: z.string().trim().max(40, 'Phone number is too long').optional().nullable(),
  company_name: z.string().trim().max(150).optional().nullable(),
  service_required: z.string().trim().max(150).optional().nullable(),
  estimated_budget: z.string().trim().max(100).optional().nullable(),
  project_timeline: z.string().trim().max(100).optional().nullable(),
  message: z
    .string()
    .trim()
    .min(15, 'Please provide at least 15 characters describing your project or enquiry')
    .max(4000, 'Message must be under 4000 characters'),
  privacy_consent: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the privacy policy to submit an enquiry',
  }),
  website_honeypot: z.string().max(0).optional(),
  source_page: z.string().trim().max(200).optional(),
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;

export const enquiryStatusUpdateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Converted', 'Closed', 'Spam']),
});

export const enquiryNoteSchema = z.object({
  enquiry_id: z.string().uuid(),
  note: z.string().trim().min(1, 'Note cannot be empty').max(2000),
});

export const personalProfileSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  designation: z.string().trim().min(2).max(200),
  short_intro: z.string().trim().min(10).max(600),
  biography: z.string().trim().max(8000).optional().nullable(),
  profile_photo_url: optionalUrlSchema,
  cover_image_url: optionalUrlSchema,
  location: z.string().trim().max(160).optional().nullable(),
  email: optionalEmailSchema,
  phone: z.string().trim().max(40).optional().nullable(),
  whatsapp_number: z.string().trim().max(40).optional().nullable(),
  company_name: z.string().trim().max(160).optional().nullable(),
  company_designation: z.string().trim().max(160).optional().nullable(),
  company_website: optionalUrlSchema,
  company_logo_url: optionalUrlSchema,
  company_intro: z.string().trim().max(2000).optional().nullable(),
  company_responsibilities: z.array(z.string().trim().min(1)).default([]),
  availability_status: z.boolean(),
  availability_text: z.string().trim().min(2).max(120),
  languages: z.array(z.string().trim().min(1)).default([]),
  is_published: z.boolean().default(true),
});

export const heroSectionSchema = z.object({
  greeting_text: z.string().trim().min(1).max(80),
  headline_first: z.string().trim().min(1).max(80),
  headline_second: z.string().trim().min(1).max(80),
  description: z.string().trim().min(10).max(600),
  primary_cta_label: z.string().trim().min(1).max(60),
  primary_cta_href: z.string().trim().min(1).max(200),
  secondary_cta_label: z.string().trim().min(1).max(60),
  tertiary_cta_label: z.string().trim().min(1).max(60),
  tertiary_cta_href: z.string().trim().min(1).max(200),
  portrait_image_url: optionalUrlSchema,
  show_availability_badge: z.boolean(),
  show_floating_icons: z.boolean(),
  show_scroll_indicator: z.boolean(),
  is_published: z.boolean().default(true),
});

export const professionalRoleSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2).max(100),
  is_enabled: z.boolean().default(true),
  display_order: z.number().int().min(0).default(0),
});

export const aboutSectionSchema = z.object({
  short_introduction: z.string().trim().min(10).max(800),
  detailed_biography: z.string().trim().max(10000).optional().nullable(),
  professional_journey: z.string().trim().max(6000).optional().nullable(),
  career_objectives: z.string().trim().max(4000).optional().nullable(),
  core_values: z.array(z.string().trim().min(1)).default([]),
  personal_interests: z.array(z.string().trim().min(1)).default([]),
  current_position: z.string().trim().max(200).optional().nullable(),
  about_image_url: optionalUrlSchema,
  show_company_association: z.boolean().default(false),
  is_published: z.boolean().default(true),
});

export const statisticSchema = z.object({
  id: z.string().uuid().optional(),
  label: z.string().trim().min(2).max(100),
  value: z.number().int().min(0).max(1000000),
  suffix: z.string().trim().max(10).optional().nullable(),
  icon_name: z.string().trim().max(60).optional().nullable(),
  is_enabled: z.boolean().default(false),
  display_order: z.number().int().min(0).default(0),
});

export const experienceSchema = z.object({
  id: z.string().uuid().optional(),
  company_name: z.string().trim().min(2).max(160),
  company_logo_url: optionalUrlSchema,
  company_website: optionalUrlSchema,
  designation: z.string().trim().min(2).max(160),
  employment_type: z.enum(['Full-Time', 'Part-Time', 'Contract', 'Freelance', 'Internship', 'Entrepreneurship']),
  location: z.string().trim().max(160).optional().nullable(),
  start_date: z.string().min(4),
  end_date: z.string().optional().nullable().transform((v) => (v === '' ? null : v ?? null)),
  is_current: z.boolean().default(false),
  summary: z.string().trim().max(3000).optional().nullable(),
  responsibilities: z.array(z.string().trim().min(1)).default([]),
  achievements: z.array(z.string().trim().min(1)).default([]),
  technologies: z.array(z.string().trim().min(1)).default([]),
  is_published: z.boolean().default(false),
  display_order: z.number().int().min(0).default(0),
});

export const educationSchema = z.object({
  id: z.string().uuid().optional(),
  institution_name: z.string().trim().min(2).max(180),
  institution_logo_url: optionalUrlSchema,
  degree: z.string().trim().min(2).max(180),
  field_of_study: z.string().trim().max(180).optional().nullable(),
  location: z.string().trim().max(160).optional().nullable(),
  start_date: z.string().optional().nullable().transform((v) => (v === '' ? null : v ?? null)),
  end_date: z.string().optional().nullable().transform((v) => (v === '' ? null : v ?? null)),
  is_current: z.boolean().default(false),
  grade: z.string().trim().max(60).optional().nullable(),
  description: z.string().trim().max(3000).optional().nullable(),
  highlights: z.array(z.string().trim().min(1)).default([]),
  is_published: z.boolean().default(false),
  display_order: z.number().int().min(0).default(0),
});

export const certificationSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2).max(180),
  issuing_organization: z.string().trim().min(2).max(180),
  issue_date: z.string().optional().nullable().transform((v) => (v === '' ? null : v ?? null)),
  expiration_date: z.string().optional().nullable().transform((v) => (v === '' ? null : v ?? null)),
  credential_id: z.string().trim().max(120).optional().nullable(),
  credential_url: optionalUrlSchema,
  certificate_file_path: z.string().trim().max(500).optional().nullable(),
  description: z.string().trim().max(2000).optional().nullable(),
  is_published: z.boolean().default(false),
  display_order: z.number().int().min(0).default(0),
});

export const achievementSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2).max(180),
  issuer: z.string().trim().max(180).optional().nullable(),
  achieved_date: z.string().optional().nullable().transform((v) => (v === '' ? null : v ?? null)),
  category: z.string().trim().max(100).optional().nullable(),
  description: z.string().trim().max(2000).optional().nullable(),
  url: optionalUrlSchema,
  is_published: z.boolean().default(false),
  display_order: z.number().int().min(0).default(0),
});

export const skillSchema = z.object({
  id: z.string().uuid().optional(),
  category_id: z.string().uuid(),
  name: z.string().trim().min(1).max(100),
  icon_name: z.string().trim().max(60).optional().nullable(),
  icon_url: optionalUrlSchema,
  experience_level: z.enum(['Core', 'Advanced', 'Intermediate', 'Familiar']).optional().nullable(),
  proficiency_percent: z.number().int().min(0).max(100).optional().nullable(),
  show_proficiency: z.boolean().default(false),
  years_used: z.number().min(0).max(50).optional().nullable(),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(true),
  display_order: z.number().int().min(0).default(0),
});

export const projectSchema = z.object({
  id: z.string().uuid().optional(),
  category_id: z.string().uuid().optional().nullable(),
  title: z.string().trim().min(2).max(180),
  slug: z.string().trim().min(2).max(180).regex(/^[a-z0-9-]+$/, 'Slug must contain lowercase letters, numbers, and hyphens only'),
  short_description: z.string().trim().min(10).max(500),
  overview: z.string().trim().max(6000).optional().nullable(),
  business_challenges: z.string().trim().max(4000).optional().nullable(),
  proposed_solution: z.string().trim().max(4000).optional().nullable(),
  features: z.array(z.string().trim().min(1)).default([]),
  development_process: z.array(z.string().trim().min(1)).default([]),
  results_impact: z.string().trim().max(4000).optional().nullable(),
  project_duration: z.string().trim().max(100).optional().nullable(),
  my_role: z.string().trim().max(160).optional().nullable(),
  client_name: z.string().trim().max(160).optional().nullable(),
  show_client_name: z.boolean().default(false),
  status: z.enum(['Draft', 'In Progress', 'Completed', 'Private', 'Archived']).default('Draft'),
  featured_image_url: optionalUrlSchema,
  live_url: optionalUrlSchema,
  github_url: optionalUrlSchema,
  is_private: z.boolean().default(false),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(false),
  meta_title: z.string().trim().max(160).optional().nullable(),
  meta_description: z.string().trim().max(320).optional().nullable(),
  display_order: z.number().int().min(0).default(0),
  technologies: z.array(z.string().trim().min(1)).default([]),
});

export const serviceSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2).max(180),
  slug: z.string().trim().min(2).max(180).regex(/^[a-z0-9-]+$/),
  icon_name: z.string().trim().min(1).max(60).default('Layers'),
  short_description: z.string().trim().min(10).max(500),
  detailed_description: z.string().trim().max(8000).optional().nullable(),
  benefits: z.array(z.string().trim().min(1)).default([]),
  technologies: z.array(z.string().trim().min(1)).default([]),
  starting_price: z.string().trim().max(80).optional().nullable(),
  show_price: z.boolean().default(false),
  is_featured: z.boolean().default(false),
  is_enabled: z.boolean().default(true),
  meta_title: z.string().trim().max(160).optional().nullable(),
  meta_description: z.string().trim().max(320).optional().nullable(),
  display_order: z.number().int().min(0).default(0),
  features: z
    .array(z.object({ title: z.string().trim().min(1), description: z.string().trim().optional().nullable() }))
    .default([]),
  faqs: z
    .array(z.object({ question: z.string().trim().min(1), answer: z.string().trim().min(1) }))
    .default([]),
});

export const testimonialSchema = z.object({
  id: z.string().uuid().optional(),
  client_name: z.string().trim().min(2).max(140),
  client_photo_url: optionalUrlSchema,
  company_name: z.string().trim().max(160).optional().nullable(),
  designation: z.string().trim().max(160).optional().nullable(),
  review: z.string().trim().min(10).max(2000),
  rating: z.number().int().min(1).max(5).default(5),
  project_id: z.string().uuid().optional().nullable(),
  is_approved: z.boolean().default(false),
  is_featured: z.boolean().default(false),
  display_order: z.number().int().min(0).default(0),
});

export const blogPostSchema = z.object({
  id: z.string().uuid().optional(),
  category_id: z.string().uuid().optional().nullable(),
  title: z.string().trim().min(3).max(220),
  slug: z.string().trim().min(2).max(220).regex(/^[a-z0-9-]+$/),
  excerpt: z.string().trim().max(600).optional().nullable(),
  content_html: z.string().min(10, 'Article content is required'),
  cover_image_url: optionalUrlSchema,
  cover_image_alt: z.string().trim().max(220).optional().nullable(),
  author_name: z.string().trim().min(2).max(120).default('Mukteswar Mondal'),
  status: z.enum(['draft', 'published', 'scheduled', 'archived']).default('draft'),
  scheduled_for: z.string().optional().nullable().transform((v) => (v === '' ? null : v ?? null)),
  is_featured: z.boolean().default(false),
  meta_title: z.string().trim().max(160).optional().nullable(),
  meta_description: z.string().trim().max(320).optional().nullable(),
  og_image_url: optionalUrlSchema,
  canonical_url: optionalUrlSchema,
  tags: z.array(z.string().trim().min(1)).default([]),
});

export const socialLinkSchema = z.object({
  id: z.string().uuid().optional(),
  platform: z.enum(['LinkedIn', 'GitHub', 'Facebook', 'Instagram', 'X', 'YouTube', 'WhatsApp', 'Website', 'Other']),
  label: z.string().trim().min(1).max(80),
  url: z.string().trim().url('Must be a valid URL'),
  icon_name: z.string().trim().min(1).max(60),
  is_enabled: z.boolean().default(false),
  display_order: z.number().int().min(0).default(0),
});

export const pageSeoSchema = z.object({
  id: z.string().uuid().optional(),
  page_slug: z.string().trim().min(1).max(200),
  page_name: z.string().trim().min(1).max(120),
  meta_title: z.string().trim().min(3).max(180),
  meta_description: z.string().trim().min(10).max(360),
  keywords: z.array(z.string().trim().min(1)).default([]),
  og_title: z.string().trim().max(180).optional().nullable(),
  og_description: z.string().trim().max(360).optional().nullable(),
  og_image_url: optionalUrlSchema,
  canonical_url: optionalUrlSchema,
  robots_index: z.boolean().default(true),
  robots_follow: z.boolean().default(true),
});

export const siteSettingsSchema = z.object({
  site_name: z.string().trim().min(2).max(120),
  site_tagline: z.string().trim().min(2).max(220),
  logo_url: optionalUrlSchema,
  logo_dark_url: optionalUrlSchema,
  favicon_url: optionalUrlSchema,
  primary_color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid hex color'),
  accent_color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid hex color'),
  default_theme: z.enum(['light', 'dark', 'system']),
  footer_text: z.string().trim().max(300),
  copyright_text: z.string().trim().max(200),
  whatsapp_button_visible: z.boolean(),
  whatsapp_number: z.string().trim().max(40).optional().nullable(),
  whatsapp_prefill_message: z.string().trim().max(300).optional().nullable(),
  maintenance_mode: z.boolean(),
  maintenance_message: z.string().trim().max(500).optional().nullable(),
  booking_url: optionalUrlSchema,
  ga_measurement_id: z.string().trim().max(60).optional().nullable(),
  gtm_container_id: z.string().trim().max(60).optional().nullable(),
  clarity_project_id: z.string().trim().max(60).optional().nullable(),
  gsc_verification_code: z.string().trim().max(160).optional().nullable(),
});

export const categorySchema = z.object({
  id: z.string().uuid().optional(),
  type: z.enum(['project', 'blog', 'skill']),
  name: z.string().trim().min(2).max(100),
  slug: z.string().trim().min(2).max(100).regex(/^[a-z0-9-]+$/),
  description: z.string().trim().max(400).optional().nullable(),
  is_enabled: z.boolean().default(true),
  display_order: z.number().int().min(0).default(0),
});

export const resumeSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2).max(160),
  file_name: z.string().trim().max(220).optional().nullable(),
  file_path: z.string().trim().max(500).optional().nullable(),
  file_url: optionalUrlSchema,
  file_size_bytes: z.number().int().min(0).optional().nullable(),
  professional_summary: z.string().trim().max(3000).optional().nullable(),
  languages: z.array(z.string().trim().min(1)).default([]),
  highlights: z.array(z.string().trim().min(1)).default([]),
  version_label: z.string().trim().max(40).optional().nullable(),
  is_active: z.boolean().default(true),
});
