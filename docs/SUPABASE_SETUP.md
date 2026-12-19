# Supabase Database, Storage & Authentication Setup

## 1. Create a Supabase Project

1. Sign in to [supabase.com](https://supabase.com) and click **New Project**.
2. Choose a strong database password and select the region closest to your audience (e.g., Mumbai `ap-south-1`).
3. Wait for project provisioning to complete.

## 2. Apply Database Migrations (Safe & Idempotent)

Open **SQL Editor** in your Supabase Dashboard and execute the migration files in order:

1. `supabase/migrations/202612190001_initial_schema.sql` — Creates all 35 tables, UUID primary keys, foreign keys, indexes, validation constraints, and automatic `updated_at` triggers.
2. `supabase/migrations/202612190002_rls_and_storage.sql` — Enables Row Level Security on every table, creates `public.is_admin()`, defines strict public vs. admin policies, and creates all 7 Storage buckets (`profile-images`, `project-images`, `blog-images`, `company-logos`, `certificates`, `resumes`, `media`) with MIME/size policies.
3. `supabase/seed.sql` — Safely inserts initial draft profile, hero, roles, 12 services, 8 blog categories, suggested skill categories/skills, and 8 unpublished draft projects (using `WHERE NOT EXISTS` and `ON CONFLICT DO NOTHING` so existing data is never overwritten).

Alternatively, using the Supabase CLI:
```bash
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

## 3. Storage Buckets Overview

- **Public-read buckets** (admin-only write/delete): `profile-images`, `project-images`, `blog-images`, `company-logos`, `resumes`, `media`
- **Private bucket** (admin-only read/write/delete): `certificates`

## 4. Configure Authentication & Create the First Administrator

Public administrator registration is disabled by design. To create your first administrator account:

1. In Supabase Dashboard → **Authentication → Providers → Email**, ensure Email provider is enabled and **Disable signups** (or leave public signup blocked at the app layer via `admin_users`).
2. Go to **Authentication → Users → Add User → Create New User**.
3. Enter Mukteswar Mondal's email and a strong password (check **Auto Confirm User**).
4. Copy the newly created user's **UUID** from the Users table.
5. In **SQL Editor**, insert the user into `public.admin_users`:

```sql
INSERT INTO public.admin_users (user_id, email, full_name, role, is_active)
VALUES (
  'PASTE-AUTH-USER-UUID-HERE',
  'your-admin-email@example.com',
  'Mukteswar Mondal',
  'super_admin',
  TRUE
);
```

6. Visit `/admin/login` and sign in!
7. Optional: Enable TOTP Two-Factor Authentication inside `/admin/security`.
