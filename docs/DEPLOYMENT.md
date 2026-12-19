# Vercel Deployment & Production Checklist

## 1. Push to GitHub

Ensure `.env.local` is not tracked (`.gitignore` already excludes `.env*` except `.env.example`).

```bash
git add .
git commit -m "Initial production release of mukteswar-mondal-portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mukteswar-mondal-portfolio.git
git push -u origin main
```

## 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your GitHub repository.
2. Framework Preset is automatically detected as **Next.js**.
3. Add all Environment Variables from `.env.example` in **Project Settings → Environment Variables** (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `RESEND_API_KEY`, `CONTACT_RECEIVER_EMAIL`, `EMAIL_FROM`, etc.).
4. Click **Deploy**.

## 3. Connect a Custom Domain

1. In Vercel → **Project Settings → Domains**, add your domain (e.g., `mukteswarmondal.com` and `www.mukteswarmondal.com`).
2. Add the DNS A / CNAME records shown by Vercel at your domain registrar.
3. Update `NEXT_PUBLIC_SITE_URL` in Vercel to `https://mukteswarmondal.com` and redeploy.
4. In Supabase → **Authentication → URL Configuration**, set **Site URL** to `https://mukteswarmondal.com` and add `https://mukteswarmondal.com/admin/reset-password` to **Redirect URLs**.

## 4. Configure Resend Email Delivery

1. In [Resend](https://resend.com), add and verify your sending domain via SPF & DKIM DNS records.
2. Set `EMAIL_FROM` to an address on that verified domain (e.g., `Mukteswar Mondal <hello@mukteswarmondal.com>`).
3. Test the `/contact` form and verify delivery inside `/admin/activity-logs`.

## 5. Free-Tier Limitations & Commercial Notes

- **Vercel Hobby Plan**: Free for personal, non-commercial portfolios; commercial agency/SaaS usage requires Vercel Pro.
- **Supabase Free Plan**: 500MB database, 1GB file storage, 50,000 MAUs; pauses after 7 days of inactivity unless upgraded to Pro.
- **Resend Free Plan**: 3,000 emails/month, 100 emails/day, 1 verified domain.
