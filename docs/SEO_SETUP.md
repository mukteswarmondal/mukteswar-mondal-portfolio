# SEO, Sitemap & Analytics Setup Guide

## Built-In Technical SEO

- **Dynamic Metadata**: Every public route, project case study, service detail page, and blog article emits unique `<title>`, `<meta name="description">`, canonical URL, Open Graph tags, and Twitter Cards.
- **Dynamic OG Images**: `/api/og?title=...` generates 1200×630 social preview cards automatically when no custom OG image is uploaded.
- **XML Sitemap**: `/sitemap.xml` dynamically lists all public routes, published projects, enabled services, and published blog posts while excluding `/admin/*`.
- **Robots.txt**: `/robots.txt` disallows `/admin/` and `/api/admin/`.
- **RSS Feed**: `/rss.xml` serves published blog articles.
- **Structured Data (JSON-LD)**: `Person`, `WebSite`, `ProfilePage`, `BreadcrumbList`, `Service`, `CreativeWork`, and `Article` schemas generated strictly from verified, visible content.

## Google Search Console Setup

1. Open [Google Search Console](https://search.google.com/search-console) and add your domain property.
2. Copy the HTML tag verification code (`content="..."`) or verify via DNS TXT record.
3. Paste the verification code into `/admin/settings` → **Google Search Console Verification Code** (or `NEXT_PUBLIC_GSC_VERIFICATION`).
4. Once verified, open **Sitemaps** in Search Console and submit `sitemap.xml`.

## Analytics Setup (GA4 / GTM / Microsoft Clarity)

Tracking scripts are **not loaded** until an ID is configured via `/admin/settings` or environment variables:

- **GA4**: Enter `G-XXXXXXXXXX`
- **GTM**: Enter `GTM-XXXXXXX`
- **Microsoft Clarity**: Enter your Clarity Project ID

All custom events (`generate_lead`, `contact_form_submit`, `resume_download`, `whatsapp_click`, `project_view`, etc.) intentionally omit personal contact form fields (PII).
