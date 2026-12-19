import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getSupabaseConfig } from './env';

/**
 * Stateless anonymous Supabase client for public cached queries ('use cache').
 * Never accesses cookies() or secret keys.
 */
export function createPublicSupabaseClient(): SupabaseClient | null {
  const { url, publishableKey, isConfigured } = getSupabaseConfig();
  if (!isConfigured) return null;

  return createClient(url, publishableKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
