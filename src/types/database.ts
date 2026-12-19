export type ThemeMode = 'light' | 'dark' | 'system';

export type EnquiryStatus =
  | 'New'
  | 'Contacted'
  | 'Qualified'
  | 'Proposal Sent'
  | 'Converted'
  | 'Closed'
  | 'Spam';

export type EmailDeliveryStatus = 'pending' | 'sent' | 'failed' | 'skipped';

export type ProjectStatus = 'Draft' | 'In Progress' | 'Completed' | 'Private' | 'Archived';

export type BlogStatus = 'draft' | 'published' | 'scheduled' | 'archived';

export interface AdminUser {
  id: string;
  user_id: string;
  email: string;
  full_name: string;
  role: 'super_admin' | 'admin' | 'editor';
  is_active: boolean;
  mfa_enabled: boolean;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface SiteSettings {
  id: string;
  site_name: string;
  site_tagline: string;
  logo_url: string | null;
  logo_dark_url: string | null;
  favicon_url: string | null;
  primary_color: string;
  accent_color: string;
  default_theme: ThemeMode;
  footer_text: string;
  copyright_text: string;
  whatsapp_button_visible: boolean;
  whatsapp_number: string | null;
  whatsapp_prefill_message: string | null;
  maintenance_mode: boolean;
  maintenance_message: string | null;
  booking_url: string | null;
  ga_measurement_id: string | null;
  gtm_container_id: string | null;
  clarity_project_id: string | null;
  gsc_verification_code: string | null;
  created_at: string;
  updated_at: string;
}

export interface PersonalProfile {
  id: string;
  full_name: string;
  designation: string;
  short_intro: string;
  biography: string | null;
  profile_photo_url: string | null;
  cover_image_url: string | null;
  location: string | null;
  email: string | null;
  phone: string | null;
  whatsapp_number: string | null;
  company_name: string | null;
  company_designation: string | null;
  company_website: string | null;
  company_logo_url: string | null;
  company_intro: string | null;
  company_responsibilities: string[];
  availability_status: boolean;
  availability_text: string;
  languages: string[];
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface HeroSection {
  id: string;
  greeting_text: string;
  headline_first: string;
  headline_second: string;
  description: string;
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label: string;
  tertiary_cta_label: string;
  tertiary_cta_href: string;
  portrait_image_url: string | null;
  show_availability_badge: boolean;
  show_floating_icons: boolean;
  show_scroll_indicator: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProfessionalRole {
  id: string;
  title: string;
  is_enabled: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface AboutSection {
  id: string;
  short_introduction: string;
  detailed_biography: string | null;
  professional_journey: string | null;
  career_objectives: string | null;
  core_values: string[];
  personal_interests: string[];
  current_position: string | null;
  about_image_url: string | null;
  show_company_association: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface StatisticItem {
  id: string;
  label: string;
  value: number;
  suffix: string | null;
  icon_name: string | null;
  is_enabled: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface ExperienceItem {
  id: string;
  company_name: string;
  company_logo_url: string | null;
  company_website: string | null;
  designation: string;
  employment_type: 'Full-Time' | 'Part-Time' | 'Contract' | 'Freelance' | 'Internship' | 'Entrepreneurship';
  location: string | null;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  summary: string | null;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  is_published: boolean;
  display_order: number;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface EducationItem {
  id: string;
  institution_name: string;
  institution_logo_url: string | null;
  degree: string;
  field_of_study: string | null;
  location: string | null;
  start_date: string | null;
  end_date: string | null;
  is_current: boolean;
  grade: string | null;
  description: string | null;
  highlights: string[];
  is_published: boolean;
  display_order: number;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon_name: string | null;
  is_enabled: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface SkillItem {
  id: string;
  category_id: string;
  name: string;
  icon_name: string | null;
  icon_url: string | null;
  experience_level: 'Core' | 'Advanced' | 'Intermediate' | 'Familiar' | null;
  proficiency_percent: number | null;
  show_proficiency: boolean;
  years_used: number | null;
  is_featured: boolean;
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
  category?: SkillCategory | null;
}

export interface ProjectCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  is_enabled: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectImage {
  id: string;
  project_id: string;
  image_url: string;
  alt_text: string;
  caption: string | null;
  device_type: 'desktop' | 'mobile' | 'gallery' | 'banner';
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectTechnology {
  id: string;
  project_id: string;
  name: string;
  icon_name: string | null;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectItem {
  id: string;
  category_id: string | null;
  title: string;
  slug: string;
  short_description: string;
  overview: string | null;
  business_challenges: string | null;
  proposed_solution: string | null;
  features: string[];
  development_process: string[];
  results_impact: string | null;
  project_duration: string | null;
  my_role: string | null;
  client_name: string | null;
  show_client_name: boolean;
  status: ProjectStatus;
  featured_image_url: string | null;
  live_url: string | null;
  github_url: string | null;
  is_private: boolean;
  is_featured: boolean;
  is_published: boolean;
  meta_title: string | null;
  meta_description: string | null;
  display_order: number;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  category?: ProjectCategory | null;
  images?: ProjectImage[];
  technologies?: ProjectTechnology[];
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFeature {
  id: string;
  service_id: string;
  title: string;
  description: string | null;
  display_order: number;
}

export interface ServiceFaq {
  id: string;
  service_id: string;
  question: string;
  answer: string;
  display_order: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  icon_name: string;
  short_description: string;
  detailed_description: string | null;
  benefits: string[];
  development_process: ServiceProcessStep[];
  technologies: string[];
  starting_price: string | null;
  show_price: boolean;
  is_featured: boolean;
  is_enabled: boolean;
  meta_title: string | null;
  meta_description: string | null;
  display_order: number;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  features?: ServiceFeature[];
  faqs?: ServiceFaq[];
}

export interface TestimonialItem {
  id: string;
  client_name: string;
  client_photo_url: string | null;
  company_name: string | null;
  designation: string | null;
  review: string;
  rating: number;
  project_id: string | null;
  is_approved: boolean;
  is_featured: boolean;
  display_order: number;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  project?: { title: string; slug: string } | null;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuing_organization: string;
  issue_date: string | null;
  expiration_date: string | null;
  credential_id: string | null;
  credential_url: string | null;
  certificate_file_path: string | null;
  description: string | null;
  is_published: boolean;
  display_order: number;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string | null;
  achieved_date: string | null;
  category: string | null;
  description: string | null;
  url: string | null;
  is_published: boolean;
  display_order: number;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  is_enabled: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface BlogTag {
  id: string;
  name: string;
  slug: string;
  created_at: string;
  updated_at: string;
}

export interface BlogPost {
  id: string;
  category_id: string | null;
  title: string;
  slug: string;
  excerpt: string | null;
  content_html: string;
  cover_image_url: string | null;
  cover_image_alt: string | null;
  author_name: string;
  reading_time_minutes: number;
  status: BlogStatus;
  published_at: string | null;
  scheduled_for: string | null;
  is_featured: boolean;
  meta_title: string | null;
  meta_description: string | null;
  og_image_url: string | null;
  canonical_url: string | null;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  category?: BlogCategory | null;
  tags?: BlogTag[];
}

export interface ContactEnquiry {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  company_name: string | null;
  service_required: string | null;
  estimated_budget: string | null;
  project_timeline: string | null;
  message: string;
  privacy_consent: boolean;
  status: EnquiryStatus;
  email_delivery_status: EmailDeliveryStatus;
  email_error: string | null;
  acknowledgement_sent: boolean;
  ip_hash: string | null;
  user_agent: string | null;
  submission_fingerprint: string | null;
  source_page: string | null;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  notes?: EnquiryNote[];
}

export interface EnquiryNote {
  id: string;
  enquiry_id: string;
  author_user_id: string | null;
  author_name: string;
  note: string;
  created_at: string;
  updated_at: string;
}

export interface SocialLink {
  id: string;
  platform: 'LinkedIn' | 'GitHub' | 'Facebook' | 'Instagram' | 'X' | 'YouTube' | 'WhatsApp' | 'Website' | 'Other';
  label: string;
  url: string;
  icon_name: string;
  is_enabled: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface MediaLibraryItem {
  id: string;
  file_name: string;
  file_path: string;
  bucket_name: string;
  public_url: string | null;
  mime_type: string;
  file_size_bytes: number;
  alt_text: string;
  title: string | null;
  folder: string | null;
  uploaded_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface ResumeRecord {
  id: string;
  title: string;
  file_name: string | null;
  file_path: string | null;
  file_url: string | null;
  file_size_bytes: number | null;
  professional_summary: string | null;
  languages: string[];
  highlights: string[];
  is_active: boolean;
  version_label: string | null;
  created_at: string;
  updated_at: string;
}

export interface PageSeoRecord {
  id: string;
  page_slug: string;
  page_name: string;
  meta_title: string;
  meta_description: string;
  keywords: string[];
  og_title: string | null;
  og_description: string | null;
  og_image_url: string | null;
  canonical_url: string | null;
  robots_index: boolean;
  robots_follow: boolean;
  structured_data_json: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  is_enabled: boolean;
  open_in_new_tab: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface HomepageSectionConfig {
  id: string;
  section_key: string;
  title: string;
  subtitle: string | null;
  is_visible: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface ActivityLog {
  id: string;
  actor_user_id: string | null;
  actor_email: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  details: Record<string, unknown>;
  ip_address: string | null;
  created_at: string;
  updated_at: string;
}

export interface EmailLog {
  id: string;
  enquiry_id: string | null;
  recipient_email: string;
  subject: string;
  email_type: 'admin_notification' | 'client_acknowledgement' | 'system_test';
  provider: string;
  provider_message_id: string | null;
  status: 'pending' | 'sent' | 'failed';
  error_message: string | null;
  created_at: string;
  updated_at: string;
}

export interface PublicPortfolioBundle {
  isPreviewMode: boolean;
  settings: SiteSettings;
  profile: PersonalProfile;
  hero: HeroSection;
  roles: ProfessionalRole[];
  about: AboutSection;
  statistics: StatisticItem[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  skillCategories: SkillCategory[];
  skills: SkillItem[];
  projectCategories: ProjectCategory[];
  projects: ProjectItem[];
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  blogCategories: BlogCategory[];
  blogPosts: BlogPost[];
  socialLinks: SocialLink[];
  resume: ResumeRecord | null;
  navigationItems: NavigationItem[];
  homepageSections: HomepageSectionConfig[];
  pageSeo: PageSeoRecord[];
}
