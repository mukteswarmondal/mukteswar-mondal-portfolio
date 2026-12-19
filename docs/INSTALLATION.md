# Installation Guide

## Prerequisites

- **Node.js**: `20.9+` (LTS recommended, e.g., Node 22 or 23)
- **npm**: `10+`
- **Git**
- A **Supabase** account (free tier works)
- A **Resend** account (free tier works for transactional email)
- A **Vercel** account (free Hobby tier works for personal portfolio)

## 1. Install Dependencies

```bash
npm install
```

## 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Where to Obtain | Required |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` locally; your live domain in production | Yes |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard → Project Settings → API → Project URL | For live DB/Auth |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase Dashboard → Project Settings → API → `anon` / Publishable key | For live DB/Auth |
| `SUPABASE_SECRET_KEY` | Supabase Dashboard → Project Settings → API → `service_role` / Secret key (server-only!) | For server mutations & enquiries |
| `RESEND_API_KEY` | [Resend Dashboard](https://resend.com/api-keys) → API Keys | For email alerts |
| `CONTACT_RECEIVER_EMAIL` | Your inbox where new enquiry alerts should arrive | For email alerts |
| `EMAIL_FROM` | Verified sender address in Resend (e.g. `Mukteswar Portfolio <hello@yourdomain.com>`) | For email alerts |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 (`G-XXXXXXXXXX`) | Optional |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager (`GTM-XXXXXXX`) | Optional |
| `NEXT_PUBLIC_CLARITY_ID` | Microsoft Clarity Project ID | Optional |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console HTML tag token | Optional |

## 3. Run Locally

```bash
npm run dev
```

Visit `http://localhost:3000`.
If `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` are blank, the site runs in **Local Preview Mode** with clearly marked sample content so you can inspect the design and pages before connecting Supabase.
