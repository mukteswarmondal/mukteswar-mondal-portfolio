import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getSupabaseConfig } from './env';

/**
 * Server-only privileged Supabase client using SUPABASE_SECRET_KEY.
 * Must NEVER be imported from client components or exposed to the browser.
 */
export function createAdminSupabaseClient(): SupabaseClient | null {
  const { url, secretKey, hasAdminKey } = getSupabaseConfig();
  if (!hasAdminKey) return null;

  return createClient(url, secretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
