# mukteswar-mondal-portfolio

Production-ready personal portfolio website, content management system (CMS), lead management CRM, and technical blog platform for **Mukteswar Mondal**.

## Architecture & Technology Stack

- **Framework**: Next.js 16 (App Router, Cache Components, Server Actions, Route Handlers, `proxy.ts`)
- **UI & Styling**: React 19, TypeScript (strict), Tailwind CSS v4, Shadcn-pattern Radix UI primitives, Lucide React, Motion for React
- **Fonts**: `Space Grotesk` (headings), `Inter` (body), `JetBrains Mono` (technical metadata) via `next/font/google`
- **Backend & Database**: Supabase PostgreSQL (35 normalized tables, Row Level Security, triggers), Supabase Auth, Supabase Storage (7 public/private buckets)
- **Validation & Security**: Zod schemas, React Hook Form, `sanitize-html`, rate limiting, honeypot & duplicate-submission protection, CSP & security headers
- **Email & Analytics**: Resend email integration (admin alerts + client acknowledgements + delivery logs), configurable GA4 / GTM / Microsoft Clarity / Google Search Console
- **Deployment Target**: Vercel + Supabase (free-tier compatible)

## Quick Start (Local Development)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment template:
   ```bash
   cp .env.example .env.local
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

> **Local Preview Mode**: When Supabase environment variables are not configured locally, public routes automatically render in clearly labeled **Preview Mode** using sample draft content. Admin authentication and live contact form storage require Supabase credentials and are never bypassed.

## Key Scripts

- `npm run dev` — Start Next.js development server
- `npm run build` — Create production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript typechecking (`tsc --noEmit`)
- `npm run test` — Run Vitest unit and component tests

## Documentation

- [Installation Guide](docs/INSTALLATION.md)
- [Supabase Database & Storage Setup](docs/SUPABASE_SETUP.md)
- [Admin Dashboard User Guide](docs/ADMIN_GUIDE.md)
- [Vercel Deployment & Custom Domain Guide](docs/DEPLOYMENT.md)
- [SEO, Sitemap & Analytics Guide](docs/SEO_SETUP.md)
- [QA & Test Report](docs/TEST_REPORT.md)
