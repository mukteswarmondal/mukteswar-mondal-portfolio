'use client';

import { createBrowserClient } from '@supabase/ssr';
import { getSupabaseConfig } from './env';

export function createBrowserSupabaseClient() {
  const { url, publishableKey, isConfigured } = getSupabaseConfig();
  if (!isConfigured) return null;
  return createBrowserClient(url, publishableKey);
}
