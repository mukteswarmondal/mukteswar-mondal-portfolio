import 'server-only';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';
import type { AdminUser } from '@/types/database';

export interface AuthenticatedAdmin {
  userId: string;
  email: string;
  adminRecord: AdminUser;
}

export async function getCurrentAdmin(): Promise<AuthenticatedAdmin | null> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) return null;

  const adminClient = createAdminSupabaseClient() ?? supabase;
  const { data: adminRecord, error: dbError } = await adminClient
    .from('admin_users')
    .select('*')
    .eq('user_id', user.id)
    .eq('is_active', true)
    .maybeSingle<AdminUser>();

  if (dbError || !adminRecord) return null;

  return {
    userId: user.id,
    email: user.email ?? adminRecord.email,
    adminRecord,
  };
}

export async function requireAdmin(): Promise<AuthenticatedAdmin> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect('/admin/login');
  }
  return admin;
}

export async function assertAdminApi(): Promise<AuthenticatedAdmin> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    throw new Error('UNAUTHORIZED_ADMIN');
  }
  return admin;
}

export async function logAdminActivity(params: {
  actorUserId?: string | null;
  actorEmail?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  details?: Record<string, unknown>;
  ipAddress?: string | null;
}) {
  try {
    const adminClient = createAdminSupabaseClient();
    if (!adminClient) return;
    await adminClient.from('activity_logs').insert({
      actor_user_id: params.actorUserId ?? null,
      actor_email: params.actorEmail ?? null,
      action: params.action,
      entity_type: params.entityType,
      entity_id: params.entityId ?? null,
      details: params.details ?? {},
      ip_address: params.ipAddress ?? null,
    });
  } catch {
    // Logging should never crash primary mutation
  }
}
