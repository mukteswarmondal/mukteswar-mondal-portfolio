-- ==============================================================================
-- Safe, Idempotent Seed File for mukteswar-mondal-portfolio
-- Populated with verified details from Mukteswar Mondal's resume, certificates,
-- portrait photograph, and verified social/website links.
-- ==============================================================================

-- 1. Site Settings
INSERT INTO public.site_settings (
  site_name,
  site_tagline,
  primary_color,
  accent_color,
  default_theme,
  footer_text,
  copyright_text,
  whatsapp_button_visible,
  whatsapp_number,
  maintenance_mode
)
SELECT
  'Mukteswar Mondal',
  'Full Stack Developer | Digital Solutions Specialist',
  '#3B82F6',
  '#22D3EE',
  'system',
  'Designing resilient software architecture and practical digital solutions across web, mobile, ERP, and CRM platforms.',
  'Mukteswar Mondal. All rights reserved.',
  TRUE,
  '+917439741446',
  FALSE
WHERE NOT EXISTS (SELECT 1 FROM public.site_settings);

-- 2. Personal Profile (verified details from resume & uploads)
INSERT INTO public.personal_profiles (
  full_name,
  designation,
  short_intro,
  biography,
  profile_photo_url,
  location,
  email,
  phone,
  whatsapp_number,
  company_name,
  company_website,
  company_intro,
  availability_status,
  availability_text,
  languages,
  is_published
)
SELECT
  'Mukteswar Mondal',
  'Full Stack Developer | Software Developer | Digital Solutions Specialist',
  'Full Stack Developer with 10+ years of experience designing, developing, and deploying scalable web and mobile applications across CRM, ERP, real estate, financial services, and travel booking platforms.',
  'Full Stack Developer with 10+ years of experience in designing, developing, and deploying scalable web and mobile applications. Specialized in React.js, Next.js, React Native, Node.js, TypeScript, PHP, Laravel, Supabase, and PostgreSQL. Delivered 30+ web application projects for clients across India, United Kingdom, Cyprus, Liberia, and the United States.',
  '/images/mukteswar-mondal.jpg',
  'Kolkata, West Bengal, 700158, India',
  'mukteswarmondal722@gmail.com',
  '+91-7439741446',
  '+917439741446',
  'Unbroken Technologies',
  'https://www.unbroken-tech.in',
  'Software development and digital solutions showcase (unbroken-tech.in) focused on custom web platforms, mobile apps, ERP, and CRM engineering.',
  TRUE,
  'Available for Opportunities',
  ARRAY['Bengali', 'Hindi', 'English'],
  TRUE
WHERE NOT EXISTS (SELECT 1 FROM public.personal_profiles);

-- 3. Hero Section
INSERT INTO public.hero_sections (
  greeting_text,
  headline_first,
  headline_second,
  description,
  primary_cta_label,
  primary_cta_href,
  secondary_cta_label,
  tertiary_cta_label,
  tertiary_cta_href,
  portrait_image_url,
  show_availability_badge,
  show_floating_icons,
  show_scroll_indicator,
  is_published
)
SELECT
  'Hello, I''m',
  'Mukteswar',
  'Mondal.',
  'Full Stack Developer with 10+ years of experience transforming complex business challenges into scalable web, mobile, CRM, and ERP solutions.',
  'View My Work',
  '/projects',
  'Download CV',
  'Let''s Talk',
  '/contact',
  '/images/mukteswar-mondal.jpg',
  TRUE,
  TRUE,
  TRUE,
  TRUE
WHERE NOT EXISTS (SELECT 1 FROM public.hero_sections);

-- 4. Professional Roles
INSERT INTO public.professional_roles (title, is_enabled, display_order)
SELECT v.title, TRUE, v.ord
FROM (VALUES
  ('Full Stack Developer', 1),
  ('Senior Software Developer', 2),
  ('System & Database Architect', 3),
  ('Digital Solutions Specialist', 4)
) AS v(title, ord)
WHERE NOT EXISTS (SELECT 1 FROM public.professional_roles);

-- 5. About Section
INSERT INTO public.about_sections (
  short_introduction,
  detailed_biography,
  professional_journey,
  career_objectives,
  core_values,
  personal_interests,
  current_position,
  about_image_url,
  show_company_association,
  is_published
)
SELECT
  'Full Stack Developer with 10+ years of experience in designing, developing, and deploying scalable web and mobile applications.',
  'Specialized in React.js, Next.js, React Native, Node.js, TypeScript, PHP, Laravel, Supabase, and PostgreSQL. Experienced in system architecture, database design, API integration, Role-Based Access Control (RBAC), and end-to-end software delivery across CRM, ERP, real estate, financial services, and travel booking platforms.',
  'Started as a Web Developer Intern at Nabadiganta Trust in 2015, spent over a decade delivering 30+ web application projects for clients across 5 countries as an independent developer, and currently serve as Senior Full Stack Developer at Phoenix Wanderlust Pvt Ltd leading a team of three developers.',
  'Architecting scalable web platforms, mobile applications, and custom enterprise CRM/ERP software while mentoring developers and delivering high-craft user experiences.',
  ARRAY['System Reliability', 'Clean Architecture', 'Security & RBAC', 'Technical Mentoring'],
  ARRAY['System Design', 'Database Optimization', 'CRM & ERP Platforms', 'Cross-Platform Mobile Apps'],
  'Senior Full Stack Developer at Phoenix Wanderlust Pvt Ltd',
  '/images/mukteswar-mondal.jpg',
  TRUE,
  TRUE
WHERE NOT EXISTS (SELECT 1 FROM public.about_sections);

-- 6. Verified Statistics (strictly from resume)
INSERT INTO public.statistics (label, value, suffix, icon_name, is_enabled, display_order)
SELECT v.label, v.value, v.suffix, v.icon_name, TRUE, v.ord
FROM (VALUES
  ('Years of Experience', 10, '+', 'Clock', 1),
  ('Projects Delivered', 30, '+', 'FolderKanban', 2),
  ('Countries Served', 5, '', 'Globe', 3)
) AS v(label, value, suffix, icon_name, ord)
WHERE NOT EXISTS (SELECT 1 FROM public.statistics);

-- 7. Verified Professional Experience
INSERT INTO public.experiences (
  company_name, designation, employment_type, location, start_date, end_date, is_current, summary, responsibilities, achievements, technologies, is_published, display_order
)
SELECT * FROM (VALUES
  (
    'Phoenix Wanderlust Pvt Ltd',
    'Senior Full Stack Developer',
    'Full-Time',
    'Salt Lake, Sector V, Kolkata - 700091, WB',
    DATE '2025-11-01',
    NULL::date,
    TRUE,
    'Leading a team of three developers to design, architect, and deliver enterprise web and mobile applications across Real Estate and B2B/B2C Travel Booking platforms.',
    ARRAY[
      'Led a team of three developers to deliver enterprise web and mobile applications.',
      'Plan project architecture and allocate development tasks across the complete SDLC.',
      'Gather business requirements and transform them into scalable technical solutions.',
      'Design enterprise-level system architecture and PostgreSQL databases.',
      'Develop scalable backend services using Supabase and Supabase Edge Functions.',
      'Build responsive applications using React.js, Next.js, and React Native.',
      'Implement secure authentication and Role-Based Access Control (RBAC).',
      'Developed and integrated REST APIs supporting Real Estate and Travel Booking platforms.',
      'Optimize database performance, conduct code reviews, and mentor junior developers.',
      'Manage deployments, production support, bug fixing, and feature enhancements.'
    ],
    ARRAY[
      'Real Estate Website & Real Estate CRM (Web & Mobile)',
      'B2B Travel Booking Portal & B2B Travel Booking CRM (Web & Mobile)',
      'B2C Travel Booking Portal & B2C Travel Booking CRM (Web & Mobile)'
    ],
    ARRAY['React', 'Next.js', 'React Native', 'TypeScript', 'JavaScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'REST APIs', 'Edge Functions', 'Git', 'GitHub', 'Vercel'],
    TRUE,
    1
  ),
  (
    'Independent / Freelance',
    'Freelance Web Developer',
    'Freelance',
    'India (Clients across India, UK, Cyprus, Liberia, USA)',
    DATE '2015-09-01',
    DATE '2025-10-31',
    FALSE,
    'Successfully delivered 30+ web application projects for clients across India, United Kingdom, Cyprus, Liberia, and the United States across Shuttle Booking, E-commerce, Finance, Cryptocurrency, Gaming, Logistics, Investment ROI, ERP Solutions, Consultancy, and Education.',
    ARRAY[
      'Requirement Analysis, Wireframing, and UI/UX Development',
      'Database Design, Backend Development, and REST API Development',
      'Payment Gateway Integration, Testing, and Production Deployment',
      'Client Communication, Maintenance, and Ongoing Support'
    ],
    ARRAY[
      'Successfully delivered 30+ client web applications across 5 countries (India, UK, Cyprus, Liberia, USA).',
      'Designed architecture for CRM and ERP systems and built Real Estate CRM from scratch.',
      'Major Clients: Rydon, Smart Aquarium & Flower Decoration, Algoradex (USA), Digital Heaven, CoinForex (USA), Bandhu Micro Service Foundation, Influitive Digital Trading Pvt Ltd, Bandhu Trust, TradexSports (UK), Boma Agric Ltd. (Cyprus), Intelligent Tracking Ltd. (UK), Zip Solutions Ltd. (Liberia), Kashipur Nabadiganta Consumer Store, Intelligent Computing Group, and Birendranath Sasmal Primary Teachers Training Institute.'
    ],
    ARRAY['PHP', 'Laravel', 'CodeIgniter', 'React.js', 'Next.js', 'Node.js', 'MySQL', 'PostgreSQL', 'REST API'],
    TRUE,
    2
  ),
  (
    'Nabadiganta Trust',
    'Web Developer Intern',
    'Internship',
    'Kashipur, Habra - 743271, WB',
    DATE '2015-07-01',
    DATE '2016-01-31',
    FALSE,
    'Designed and developed a financial services website with Core PHP, MySQL database integration, and responsive Bootstrap frontend.',
    ARRAY[
      'Designed and developed a financial services website.',
      'Planned database architecture and integrated MySQL database.',
      'Developed modules using Core PHP and responsive frontend using Bootstrap.'
    ],
    ARRAY[]::text[],
    ARRAY['Core PHP', 'MySQL', 'jQuery', 'AJAX', 'Bootstrap', 'HTML5', 'CSS3'],
    TRUE,
    3
  )
) AS v(company_name, designation, employment_type, location, start_date, end_date, is_current, summary, responsibilities, achievements, technologies, is_published, display_order)
WHERE NOT EXISTS (SELECT 1 FROM public.experiences);

-- 8. Verified Education
INSERT INTO public.education (
  institution_name, degree, field_of_study, location, end_date, grade, description, is_published, display_order
)
SELECT * FROM (VALUES
  ('Mahatma Gandhi University (MGU), Meghalaya', 'Bachelor of Computer Applications (BCA)', 'Computer Applications', 'Meghalaya, India', DATE '2015-06-01', 'First Division', 'Bachelor of Computer Application (BCA), Division: First. Convocation held in 2016.', TRUE, 1),
  ('Mohanpur High School (WBCHSE)', 'Higher Secondary Examination (10+2)', NULL, 'West Bengal, India', DATE '2012-06-04', 'Grade C+', 'West Bengal Council of Higher Secondary Education (WBCHSE), 2012.', TRUE, 2),
  ('Purunda Ramkrishna Siksha Sadan (WBBSE)', 'Madhyamik Pariksha (Secondary Examination)', NULL, 'West Bengal, India', DATE '2010-05-26', NULL, 'West Bengal Board of Secondary Education (WBBSE), 2010.', TRUE, 3)
) AS v(institution_name, degree, field_of_study, location, end_date, grade, description, is_published, display_order)
WHERE NOT EXISTS (SELECT 1 FROM public.education);

-- 9. Verified Certifications
INSERT INTO public.certifications (
  title, issuing_organization, issue_date, credential_id, description, is_published, display_order
)
SELECT * FROM (VALUES
  ('NCVT National Certificate — Computer Fundamentals, MS-Office & Internet (ICT101)', 'National Council For Vocational Training (NCVT), Govt. of India', DATE '2014-04-17', 'KOL-01125973', 'National Certificate in Modular Employable Skills (ICT Sector).', TRUE, 1),
  ('NCVT National Certificate — Tally (ICT102)', 'National Council For Vocational Training (NCVT), Govt. of India', DATE '2014-09-18', 'KOL-01783912', 'National Certificate in Modular Employable Skills (Tally).', TRUE, 2),
  ('NSDC Certified Training', 'National Skill Development Corporation (NSDC)', NULL::date, NULL, NULL, TRUE, 3),
  ('Executive Diploma in Finance Management', 'Finance Management Certification', NULL::date, NULL, NULL, TRUE, 4),
  ('Leadership Development Certification', 'Leadership Development Program', NULL::date, NULL, NULL, TRUE, 5),
  ('SEBI — Investor Awareness Certification', 'Securities and Exchange Board of India (SEBI)', NULL::date, NULL, NULL, TRUE, 6)
) AS v(title, issuing_organization, issue_date, credential_id, description, is_published, display_order)
WHERE NOT EXISTS (SELECT 1 FROM public.certifications);

-- 10. Verified Achievements
INSERT INTO public.achievements (title, issuer, category, description, is_published, display_order)
SELECT * FROM (VALUES
  ('Delivered 30+ Web Application Projects Across 5 Countries', 'Global & Domestic Client Portfolio', 'Software Delivery', 'Delivered production platforms across India, United Kingdom, Cyprus, Liberia, and the United States.', TRUE, 1),
  ('Led Engineering Team for Enterprise Real Estate & Travel Platforms', 'Phoenix Wanderlust Pvt Ltd', 'Technical Leadership', 'Led a three-developer team building Real Estate CRM, B2B/B2C Travel Booking Portals, and RBAC-secured enterprise backends.', TRUE, 2)
) AS v(title, issuer, category, description, is_published, display_order)
WHERE NOT EXISTS (SELECT 1 FROM public.achievements);

-- 11. Navigation Items
INSERT INTO public.navigation_items (label, href, is_enabled, display_order)
VALUES
  ('Home', '/', TRUE, 1),
  ('About', '/about', TRUE, 2),
  ('Experience', '/experience', TRUE, 3),
  ('Skills', '/skills', TRUE, 4),
  ('Projects', '/projects', TRUE, 5),
  ('Services', '/services', TRUE, 6),
  ('Blog', '/blog', TRUE, 7),
  ('Contact', '/contact', TRUE, 8)
ON CONFLICT (href) DO NOTHING;

-- 12. Homepage Sections
INSERT INTO public.homepage_sections (section_key, title, subtitle, is_visible, display_order)
VALUES
  ('hero', 'Hero', 'Primary introduction and portrait', TRUE, 1),
  ('statistics', 'Professional Statistics', 'Key milestones and metrics', TRUE, 2),
  ('about', 'About Me', 'Background and engineering philosophy', TRUE, 3),
  ('skills', 'Technical Skills', 'Core technologies and tools', TRUE, 4),
  ('projects', 'Featured Projects', 'Selected engineering work', TRUE, 5),
  ('services', 'Professional Services', 'How I help businesses build and scale', TRUE, 6),
  ('testimonials', 'Client Testimonials', 'Verified client feedback', TRUE, 7),
  ('blog', 'Latest Articles', 'Writing on software engineering and business systems', TRUE, 8),
  ('contact', 'Contact CTA', 'Start a conversation', TRUE, 9)
ON CONFLICT (section_key) DO NOTHING;

-- 13. Skill Categories & Skills
INSERT INTO public.skill_categories (name, slug, description, icon_name, is_enabled, display_order)
VALUES
  ('Frontend Development', 'frontend-development', 'Modern reactive interfaces, design systems, and accessible web applications.', 'Layout', TRUE, 1),
  ('Backend Development', 'backend-development', 'APIs, server architecture, authentication, and business logic.', 'Server', TRUE, 2),
  ('Database', 'database', 'Relational and document data modeling, indexing, and integrity.', 'Database', TRUE, 3),
  ('Mobile Development', 'mobile-development', 'Cross-platform mobile apps built for speed and usability.', 'Smartphone', TRUE, 4),
  ('Cloud and Deployment', 'cloud-and-deployment', 'Edge hosting, serverless functions, and production deployment.', 'Cloud', TRUE, 5),
  ('Tools', 'tools', 'Version control, validation, testing, and system architecture.', 'Wrench', TRUE, 6),
  ('Business Software', 'business-software', 'Operational systems tailored to real-world workflows.', 'Building2', TRUE, 7)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.skills (category_id, name, icon_name, experience_level, show_proficiency, is_featured, is_published, display_order)
SELECT sc.id, s.name, s.icon, s.lvl, FALSE, s.feat, TRUE, s.ord
FROM (VALUES
  ('frontend-development', 'React.js', 'Atom', 'Core', TRUE, 1),
  ('frontend-development', 'Next.js', 'Globe', 'Core', TRUE, 2),
  ('frontend-development', 'TypeScript', 'FileCode', 'Core', TRUE, 3),
  ('frontend-development', 'JavaScript (ES6+)', 'FileCode2', 'Core', TRUE, 4),
  ('frontend-development', 'HTML5', 'Code2', 'Core', FALSE, 5),
  ('frontend-development', 'CSS3', 'Palette', 'Core', FALSE, 6),
  ('frontend-development', 'Tailwind CSS', 'Wind', 'Core', TRUE, 7),
  ('frontend-development', 'Bootstrap', 'Layout', 'Core', FALSE, 8),
  ('frontend-development', 'jQuery', 'Code', 'Core', FALSE, 9),
  ('frontend-development', 'AJAX', 'Workflow', 'Core', FALSE, 10),
  ('frontend-development', 'shadcn/ui', 'Layers', 'Core', TRUE, 11),
  ('frontend-development', 'Framer Motion', 'Sparkles', 'Advanced', FALSE, 12),
  ('frontend-development', 'TanStack Query', 'DatabaseZap', 'Core', FALSE, 13),
  ('frontend-development', 'React Hook Form', 'FileCode', 'Core', FALSE, 14),
  ('frontend-development', 'Zod', 'ShieldCheck', 'Core', FALSE, 15),
  ('backend-development', 'Node.js', 'Server', 'Core', TRUE, 1),
  ('backend-development', 'Express.js', 'Workflow', 'Core', FALSE, 2),
  ('backend-development', 'NestJS', 'Boxes', 'Advanced', FALSE, 3),
  ('backend-development', 'PHP', 'Terminal', 'Core', TRUE, 4),
  ('backend-development', 'Laravel', 'Code', 'Core', TRUE, 5),
  ('backend-development', 'CodeIgniter', 'Flame', 'Core', FALSE, 6),
  ('backend-development', 'Supabase Edge Functions', 'DatabaseZap', 'Core', TRUE, 7),
  ('backend-development', 'RESTful APIs', 'Webhook', 'Core', TRUE, 8),
  ('backend-development', 'JWT', 'Shield', 'Core', FALSE, 9),
  ('backend-development', 'OAuth', 'ShieldCheck', 'Core', FALSE, 10),
  ('backend-development', 'Role-Based Access Control (RBAC)', 'Shield', 'Core', TRUE, 11),
  ('database', 'PostgreSQL', 'Database', 'Core', TRUE, 1),
  ('database', 'Supabase', 'DatabaseZap', 'Core', TRUE, 2),
  ('database', 'MySQL', 'Table2', 'Core', TRUE, 3),
  ('database', 'SQL', 'Code2', 'Core', FALSE, 4),
  ('database', 'SQL Query Optimization', 'HardDrive', 'Core', FALSE, 5),
  ('mobile-development', 'React Native', 'TabletSmartphone', 'Core', TRUE, 1),
  ('mobile-development', 'Flutter', 'Smartphone', 'Advanced', TRUE, 2),
  ('mobile-development', 'Dart', 'Code', 'Advanced', FALSE, 3),
  ('cloud-and-deployment', 'Vercel', 'Triangle', 'Core', TRUE, 1),
  ('cloud-and-deployment', 'Netlify', 'Cloud', 'Core', FALSE, 2),
  ('cloud-and-deployment', 'Supabase Auth & Cloud', 'ShieldCheck', 'Core', TRUE, 3),
  ('tools', 'Git', 'GitBranch', 'Core', FALSE, 1),
  ('tools', 'GitHub', 'Github', 'Core', TRUE, 2),
  ('tools', 'VS Code', 'CodeSquare', 'Core', FALSE, 3),
  ('tools', 'Postman', 'Send', 'Core', FALSE, 4),
  ('tools', 'npm', 'PackageCheck', 'Core', FALSE, 5),
  ('tools', 'Chrome DevTools', 'Globe', 'Core', FALSE, 6),
  ('business-software', 'CRM Systems', 'Users', 'Core', TRUE, 1),
  ('business-software', 'ERP Systems', 'Layers', 'Core', TRUE, 2),
  ('business-software', 'Travel Booking Portals', 'Globe', 'Core', TRUE, 3),
  ('business-software', 'Real Estate Platforms', 'Building2', 'Core', FALSE, 4),
  ('business-software', 'Payment Gateway Integration', 'Receipt', 'Core', FALSE, 5)
) AS s(cat_slug, name, icon, lvl, feat, ord)
JOIN public.skill_categories sc ON sc.slug = s.cat_slug
ON CONFLICT (category_id, name) DO NOTHING;

-- 14. Project Categories & Draft Projects
INSERT INTO public.project_categories (name, slug, is_enabled, display_order)
VALUES
  ('Website Development', 'website-development', TRUE, 1),
  ('Web Applications', 'web-applications', TRUE, 2),
  ('Mobile Applications', 'mobile-applications', TRUE, 3),
  ('ERP Software', 'erp-software', TRUE, 4),
  ('CRM Software', 'crm-software', TRUE, 5),
  ('E-Commerce', 'e-commerce', TRUE, 6),
  ('Business Automation', 'business-automation', TRUE, 7),
  ('Custom Software', 'custom-software', TRUE, 8)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.projects (
  category_id, title, slug, short_description, overview, status, is_private, is_featured, is_published, display_order
)
SELECT pc.id, p.title, p.slug, p.short_desc, p.overview, p.status, TRUE, p.feat, p.pub, p.ord
FROM (VALUES
  ('website-development', 'Real Estate Website', 'real-estate-website', 'Enterprise real estate web platform with responsive property search, lead capture, and PostgreSQL/Supabase integration.', 'Built using React.js, Next.js, Tailwind CSS, and Supabase with optimized database queries and CRM synchronization.', 'Completed', TRUE, TRUE, 1),
  ('crm-software', 'Real Estate CRM (Web & Mobile)', 'real-estate-crm-web-mobile', 'Enterprise real estate CRM built from scratch across web and mobile with RBAC, PostgreSQL, and Supabase Edge Functions.', 'Designed and led development of a Real Estate CRM supporting lead pipelines, property inventory, agent workflows, and RBAC.', 'Completed', TRUE, TRUE, 2),
  ('web-applications', 'B2B Travel Booking Portal (Web & Mobile)', 'b2b-travel-booking-portal', 'Enterprise B2B travel agent booking portal across web and React Native mobile with third-party REST APIs.', 'Engineered scalable B2B travel booking workflows supporting agent onboarding, inventory search, and RBAC.', 'Completed', TRUE, TRUE, 3),
  ('crm-software', 'B2B Travel Booking CRM (Web & Mobile)', 'b2b-travel-booking-crm', 'Dedicated B2B travel CRM for partner relationship tracking, booking follow-ups, and team operations.', 'Integrated B2B Travel CRM enabling operations teams to track agency leads and booking statuses on web and mobile.', 'Completed', FALSE, TRUE, 4),
  ('mobile-applications', 'B2C Travel Booking Portal (Web & Mobile)', 'b2c-travel-booking-portal', 'Consumer-facing travel booking portal across web and mobile with REST API integrations and responsive UI.', 'Built consumer travel discovery and booking journeys with React.js, Next.js, React Native, and PostgreSQL.', 'Completed', TRUE, TRUE, 5),
  ('crm-software', 'B2C Travel Booking CRM (Web & Mobile)', 'b2c-travel-booking-crm', 'Customer travel CRM managing enquiries, itineraries, support workflows, and role-based permissions.', 'Enterprise B2C CRM connecting customer enquiries and booking records with internal support teams on web and mobile.', 'Completed', FALSE, TRUE, 6),
  ('erp-software', 'Custom ERP, Logistics & Multi-Country Web Systems', 'custom-erp-multi-industry-systems', '30+ freelance web platforms across India, UK, Cyprus, Liberia, and USA covering ERP, Shuttle Booking, E-Commerce, Logistics, and Education.', 'End-to-end delivery of custom ERP, shuttle booking, e-commerce, and logistics web platforms.', 'Completed', FALSE, TRUE, 7),
  ('custom-software', 'Financial Services Web Platform', 'financial-services-web-platform', 'Financial services web application with structured database architecture, Core PHP backend, and responsive Bootstrap UI.', 'Designed and developed a financial services website with MySQL database architecture for Nabadiganta Trust.', 'Completed', FALSE, TRUE, 8)
) AS p(cat_slug, title, slug, short_desc, overview, status, feat, pub, ord)
JOIN public.project_categories pc ON pc.slug = p.cat_slug
ON CONFLICT (slug) DO NOTHING;

-- 15. Professional Services (12 services)
INSERT INTO public.services (
  title, slug, icon_name, short_description, detailed_description, benefits, technologies, show_price, is_featured, is_enabled, display_order
)
VALUES
  ('Website Design and Development', 'website-design-and-development', 'Globe', 'High-converting, responsive corporate and personal brand websites engineered for speed, accessibility, and search visibility.', 'Crafted with semantic markup, Core Web Vitals optimization, and clean editorial UI.', ARRAY['Fast load times', 'Technical SEO architecture', 'Responsive layouts'], ARRAY['Next.js', 'React', 'TypeScript', 'Tailwind CSS'], FALSE, TRUE, TRUE, 1),
  ('Custom Software Development', 'custom-software-development', 'Code2', 'Tailored software platforms engineered around your exact operational workflows and business rules.', 'Full data ownership, role-based security, and scalable PostgreSQL architecture.', ARRAY['Tailored workflows', 'RBAC security', 'Scalable backend'], ARRAY['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Supabase'], FALSE, TRUE, TRUE, 2),
  ('ERP Software Development', 'erp-software-development', 'Layers', 'Unified enterprise resource planning systems connecting inventory, billing, procurement, and reporting.', 'Consolidate disconnected tools into a single source of truth.', ARRAY['Multi-branch visibility', 'Automated invoicing', 'Granular RBAC'], ARRAY['PostgreSQL', 'Next.js', 'Node.js', 'Laravel'], FALSE, TRUE, TRUE, 3),
  ('CRM Software Development', 'crm-software-development', 'Users', 'Custom customer relationship management platforms designed to streamline lead pipelines and client retention.', 'Equip sales and service teams with tailored web & mobile CRM workflows.', ARRAY['Lead pipeline visibility', 'Follow-up reminders', 'Client history'], ARRAY['Next.js', 'React Native', 'PostgreSQL', 'Supabase'], FALSE, TRUE, TRUE, 4),
  ('Mobile Application Development', 'mobile-application-development', 'Smartphone', 'Cross-platform Android and iOS mobile applications built with React Native and Flutter.', 'Deliver native-feeling mobile experiences connected to secure cloud backends.', ARRAY['Single codebase for Android & iOS', 'Smooth UI', 'Cloud sync'], ARRAY['React Native', 'Flutter', 'Dart', 'Supabase'], FALSE, FALSE, TRUE, 5),
  ('E-Commerce Development', 'e-commerce-development', 'ShoppingBag', 'Fast online storefronts with streamlined product discovery, inventory sync, and payment gateway integration.', 'Bespoke e-commerce platforms built for conversion and reliability.', ARRAY['Conversion-focused UX', 'Inventory sync', 'Payment gateways'], ARRAY['Next.js', 'TypeScript', 'PostgreSQL', 'Laravel'], FALSE, FALSE, TRUE, 6),
  ('API Development and Integration', 'api-development-and-integration', 'Webhook', 'Secure RESTful APIs, Edge Functions, RBAC, and payment/third-party integrations.', 'Connect web, mobile, and external SaaS platforms reliably.', ARRAY['JWT, OAuth & RBAC', 'Payment integrations', 'Clean API contracts'], ARRAY['Node.js', 'NestJS', 'Supabase Edge Functions', 'PostgreSQL'], FALSE, FALSE, TRUE, 7),
  ('Database Design and Management', 'database-design-and-management', 'Database', 'Normalized PostgreSQL and MySQL schemas, SQL query optimization, and Row Level Security.', 'Relational schemas built for integrity and scale.', ARRAY['Normalized schemas', 'Row Level Security', 'Query optimization'], ARRAY['PostgreSQL', 'Supabase', 'MySQL'], FALSE, FALSE, TRUE, 8),
  ('Business Automation', 'business-automation', 'Zap', 'Automate operational workflows, notifications, reporting, and approval pipelines.', 'Eliminate repetitive manual tasks with traceable execution.', ARRAY['Reduced manual effort', 'Automated triggers', 'Audit logs'], ARRAY['Node.js', 'TypeScript', 'Supabase', 'Resend'], FALSE, TRUE, TRUE, 9),
  ('Website Maintenance and Support', 'website-maintenance-and-support', 'ShieldCheck', 'Ongoing production support, performance tuning, security updates, and feature enhancements.', 'Keep production apps fast, secure, and reliable.', ARRAY['Performance tuning', 'Security updates', 'Priority fixes'], ARRAY['Next.js', 'Vercel', 'Supabase', 'GitHub'], FALSE, FALSE, TRUE, 10),
  ('UI/UX Design', 'ui-ux-design', 'Figma', 'Modern editorial interfaces and responsive design systems crafted for usability.', 'Balanced typography, dark/light themes, and accessible components.', ARRAY['Visual hierarchy', 'Design systems', 'Accessible contrast'], ARRAY['shadcn/ui', 'Tailwind CSS', 'Framer Motion'], FALSE, FALSE, TRUE, 11),
  ('Technical Consultation', 'technical-consultation', 'Compass', 'System design reviews, stack selection, team mentoring, and MVP architecture.', 'Confident architectural decisions before committing engineering resources.', ARRAY['Architecture blueprints', 'Database & API planning', 'Code reviews'], ARRAY['System Design', 'PostgreSQL', 'Next.js'], FALSE, FALSE, TRUE, 12)
ON CONFLICT (slug) DO NOTHING;

-- 16. Blog Categories
INSERT INTO public.blog_categories (name, slug, description, is_enabled, display_order)
VALUES
  ('Web Development', 'web-development', 'Modern frontend, Next.js, TypeScript, and web performance.', TRUE, 1),
  ('Software Development', 'software-development', 'Clean architecture, testing, and maintainable engineering.', TRUE, 2),
  ('Artificial Intelligence', 'artificial-intelligence', 'Practical AI tooling and developer workflows.', TRUE, 3),
  ('Technology', 'technology', 'Industry trends, infrastructure, and engineering perspectives.', TRUE, 4),
  ('ERP and CRM', 'erp-and-crm', 'Designing operational business software and data pipelines.', TRUE, 5),
  ('Business Automation', 'business-automation', 'Streamlining workflows and eliminating manual bottlenecks.', TRUE, 6),
  ('Programming Tutorials', 'programming-tutorials', 'Step-by-step guides and production patterns.', TRUE, 7),
  ('Entrepreneurship', 'entrepreneurship', 'Building digital products and technology businesses.', TRUE, 8)
ON CONFLICT (slug) DO NOTHING;

-- 17. Verified Social Links
INSERT INTO public.social_links (platform, label, url, icon_name, is_enabled, display_order)
VALUES
  ('LinkedIn', 'LinkedIn', 'https://www.linkedin.com/in/mukteswarmondal722', 'Linkedin', TRUE, 1),
  ('GitHub', 'GitHub', 'https://github.com/mukteswarmondal', 'Github', TRUE, 2),
  ('Facebook', 'Facebook', 'https://www.facebook.com/mukteswarmondal722', 'Facebook', TRUE, 3),
  ('Website', 'Unbroken Technologies', 'https://www.unbroken-tech.in', 'Globe', TRUE, 4),
  ('Instagram', 'Instagram', 'https://instagram.com', 'Instagram', FALSE, 5),
  ('X', 'X (Twitter)', 'https://x.com', 'Twitter', FALSE, 6),
  ('YouTube', 'YouTube', 'https://youtube.com', 'Youtube', FALSE, 7),
  ('WhatsApp', 'WhatsApp', 'https://wa.me/917439741446', 'WhatsApp', TRUE, 8)
ON CONFLICT (platform) DO UPDATE SET
  url = EXCLUDED.url,
  icon_name = EXCLUDED.icon_name,
  is_enabled = EXCLUDED.is_enabled,
  label = EXCLUDED.label;

-- 18. Default Page SEO
INSERT INTO public.page_seo (page_slug, page_name, meta_title, meta_description, keywords, robots_index, robots_follow)
VALUES
  ('/', 'Home', 'Mukteswar Mondal | Full Stack Developer & Software Architect', 'Portfolio of Mukteswar Mondal — Full Stack Developer with 10+ years of experience building React, Next.js, React Native, Node.js, Supabase, PostgreSQL, CRM, and ERP solutions.', ARRAY['Mukteswar Mondal', 'Mukteswar Mondal Portfolio', 'Full Stack Developer Kolkata', 'React Next.js Developer', 'CRM ERP Developer'], TRUE, TRUE),
  ('/about', 'About Me', 'About Mukteswar Mondal | Full Stack Developer', 'Learn about Mukteswar Mondal, a Full Stack Developer with 10+ years of experience across web, mobile, CRM, and ERP platforms.', ARRAY['Mukteswar Mondal', 'About Mukteswar Mondal', 'Unbroken Technologies'], TRUE, TRUE),
  ('/experience', 'Experience & Credentials', 'Experience, Education & Certifications | Mukteswar Mondal', 'Verified timeline of Mukteswar Mondal: Phoenix Wanderlust Pvt Ltd, 30+ global freelance projects, BCA (MGU), and NCVT/NSDC/SEBI certifications.', ARRAY['Mukteswar Mondal Experience', 'Full Stack Developer Experience'], TRUE, TRUE),
  ('/skills', 'Technical Skills', 'Technical Skills & Stack | Mukteswar Mondal', 'React.js, Next.js, React Native, Node.js, TypeScript, PHP, Laravel, PostgreSQL, Supabase, RBAC, and ERP/CRM engineering.', ARRAY['React Next.js Developer', 'Supabase PostgreSQL Architect'], TRUE, TRUE),
  ('/projects', 'Portfolio Projects', 'Projects & Case Studies | Mukteswar Mondal', 'Real Estate CRM, B2B & B2C Travel Booking Portals, and custom enterprise software solutions by Mukteswar Mondal.', ARRAY['Mukteswar Mondal Projects', 'Real Estate CRM', 'Travel Booking Portal'], TRUE, TRUE),
  ('/services', 'Professional Services', 'Software & Web Development Services | Mukteswar Mondal', 'Custom software, ERP, CRM, mobile apps, and Next.js web development services by Mukteswar Mondal.', ARRAY['Custom Software Developer', 'ERP Software Development', 'CRM Development'], TRUE, TRUE),
  ('/blog', 'Blog', 'Engineering Blog & Insights | Mukteswar Mondal', 'Articles on web development, software architecture, ERP & CRM systems, and PostgreSQL.', ARRAY['Software Engineering Blog', 'ERP Architecture'], TRUE, TRUE),
  ('/contact', 'Contact', 'Contact Mukteswar Mondal | Start a Software Project', 'Get in touch with Mukteswar Mondal in Kolkata for full-stack software development, CRM/ERP systems, or engineering opportunities.', ARRAY['Contact Mukteswar Mondal', 'Hire Full Stack Developer'], TRUE, TRUE),
  ('/resume', 'Online Resume', 'Resume & Curriculum Vitae | Mukteswar Mondal', 'ATS-friendly online resume of Mukteswar Mondal — Full Stack Developer with 10+ years of experience.', ARRAY['Mukteswar Mondal Resume', 'Mukteswar Mondal CV'], TRUE, TRUE),
  ('/privacy-policy', 'Privacy Policy', 'Privacy Policy | Mukteswar Mondal', 'Privacy policy detailing how personal and enquiry information is collected, stored, and protected.', ARRAY['Privacy Policy'], TRUE, TRUE),
  ('/terms', 'Terms and Conditions', 'Terms and Conditions | Mukteswar Mondal', 'Terms and conditions governing the use of this portfolio website and digital services.', ARRAY['Terms and Conditions'], TRUE, TRUE)
ON CONFLICT (page_slug) DO NOTHING;

-- 19. Resume Record
INSERT INTO public.resumes (
  title,
  professional_summary,
  languages,
  highlights,
  is_active,
  version_label
)
SELECT
  'Mukteswar Mondal - Full Stack Developer CV',
  'Full Stack Developer with 10+ years of experience in designing, developing, and deploying scalable web and mobile applications. Specialized in React.js, Next.js, React Native, Node.js, TypeScript, PHP, Laravel, Supabase, and PostgreSQL. Delivered 30+ client projects across five countries and led a team of three developers across CRM, ERP, real estate, financial services, and travel booking platforms.',
  ARRAY['Bengali', 'Hindi', 'English'],
  ARRAY[
    '10+ years of experience across React.js, Next.js, React Native, Node.js, TypeScript, PHP, Laravel, Supabase, and PostgreSQL',
    'Delivered 30+ web application projects across India, UK, Cyprus, Liberia, and the United States',
    'Led a team of three developers building Real Estate CRM and B2B/B2C Travel Booking Portals & CRMs'
  ],
  TRUE,
  'v1.0'
WHERE NOT EXISTS (SELECT 1 FROM public.resumes);
