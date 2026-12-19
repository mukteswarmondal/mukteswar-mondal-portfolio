export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || '';
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() || '';
  const secretKey = process.env.SUPABASE_SECRET_KEY?.trim() || '';

  return {
    url,
    publishableKey,
    secretKey,
    isConfigured: Boolean(url && publishableKey && url.startsWith('https://')),
    hasAdminKey: Boolean(url && secretKey && url.startsWith('https://')),
  };
}

export function isLocalPreviewMode(): boolean {
  const { isConfigured } = getSupabaseConfig();
  if (isConfigured) return false;
  // Preview mode is strictly for local development when Supabase credentials are not set.
  return process.env.VERCEL_ENV !== 'production';
}

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl) return envUrl.replace(/\/+$/, '');
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'http://localhost:3000';
}
