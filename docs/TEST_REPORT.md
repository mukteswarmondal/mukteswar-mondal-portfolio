# QA, Build & Test Report

**Project**: `mukteswar-mondal-portfolio`  
**Framework**: Next.js `16.5.3` (Turbopack, Cache Components + Partial Prefetching enabled)  
**Test Date**: 2026-12-19

---

## 1. Automated Code Quality & Unit/Component Tests

| Check | Command | Result | Details |
|---|---|---|---|
| ESLint | `npm run lint` | **Passed** | 0 errors, 0 warnings |
| TypeScript Strict Check | `npm run typecheck` | **Passed** | `tsc --noEmit` exited with code 0 |
| Unit & Component Tests | `npm run test` | **Passed** | 4 test files, **15/15 tests passed** (`tests/validations.test.ts`, `tests/sanitize.test.ts`, `tests/utils-seo.test.ts`, `tests/components.test.tsx`) |
| Production Build | `npm run build` | **Passed** | Compiled in 16.4s, TypeScript in 17.8s, 52/52 static/partial pages generated cleanly |

---

## 2. Live Production Server (`next start`) Route & Security Verification

Verified against the compiled production build running on `127.0.0.1:3011` in Local Preview Mode (no Supabase credentials configured):

| Route / Endpoint | Method | Observed Status | Latency | Notes |
|---|---|---|---|---|
| `/` | GET | `200` | 41ms | 79,924B; CSP, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, JSON-LD (`Person`, `WebSite`, `ProfilePage`) present |
| `/about` | GET | `200` | 23ms | 67,309B |
| `/experience` | GET | `200` | 22ms | 43,551B; verified work history, education, certifications, and achievements |
| `/skills` | GET | `200` | 22ms | 40,969B |
| `/projects` | GET | `200` | 26ms | 41,772B |
| `/projects/real-estate-crm-web-mobile` | GET | `200` | — | 58,139B |
| `/images/mukteswar-mondal.jpg` | GET | `200` | 32ms | Original unmodified portrait photograph served |
| `/services` | GET | `200` | 50ms | 41,008B |
| `/services/custom-software-development` | GET | `200` | 131ms | 57,219B |
| `/blog` | GET | `200` | 99ms | 38,088B |
| `/blog/designing-clean-data-models-for-custom-erp-systems` | GET | `200` | 391ms | 57,712B; sanitized HTML, TOC headings, syntax-highlighted code block |
| `/contact` | GET | `200` | 163ms | 89,388B |
| `/resume` | GET | `200` | 52ms | 41,821B |
| `/privacy-policy` | GET | `200` | 24ms | 39,035B |
| `/terms` | GET | `200` | 26ms | 38,212B |
| `/sitemap.xml` | GET | `200` | 70ms | 1,825B dynamic XML sitemap |
| `/robots.txt` | GET | `200` | 5ms | 107B disallowing `/admin/` and `/api/admin/` |
| `/rss.xml` | GET | `200` | 15ms | 451B RSS 2.0 feed |
| `/api/og` | GET | `200` | 1,009ms | 335,985B generated PNG Open Graph image |
| `/admin/login` | GET | `200` | 28ms | 18,436B |
| `/non-existent-route-404` | GET | `404` | 22ms | Custom 404 page rendered |
| `/admin/dashboard` (unauthenticated) | GET | `307` | — | Redirects to `/admin/login?next=%2Fadmin%2Fdashboard`; `X-Robots-Tag: noindex, nofollow, noarchive` |
| `/api/admin/enquiries/export` (unauthenticated) | GET | `401` | — | Unauthorized request rejected |
| `/api/contact` (invalid payload) | POST | `400` | — | Zod server-side validation rejected invalid input |
| `/api/contact` (valid payload without Supabase) | POST | `503` | — | Correctly refuses to fake form success when DB is unconfigured |

---

## 3. Checks Requiring External Credentials (Not Executed Live)

The following end-to-end checks are fully implemented in code and SQL migrations, but could not be executed live because no external Supabase project or Resend API key was supplied in this environment:

1. **Live Supabase PostgreSQL Migrations & RLS Enforcement**: Execution of `supabase/migrations/202612190001_initial_schema.sql`, `supabase/migrations/202612190002_rls_and_storage.sql`, and `supabase/seed.sql` against a live Supabase instance.
2. **Live Admin Authentication & MFA**: Signing in at `/admin/login` against Supabase Auth, password reset email delivery, and TOTP MFA QR enrollment in `/admin/security`.
3. **Live Admin CRUD & Supabase Storage Uploads**: Persisting edits, uploading images/PDFs to the 7 storage buckets, and downloading an uploaded PDF CV via `/api/resume/download`.
4. **Live Contact Submission + Resend Email Delivery**: Writing to `contact_enquiries` and dispatching admin notification & client acknowledgement emails via Resend.
5. **External Lighthouse / PageSpeed Insights Audit**: Not executed against a live deployed URL; run Google Lighthouse on the deployed Vercel URL after connecting Supabase and custom media assets.
