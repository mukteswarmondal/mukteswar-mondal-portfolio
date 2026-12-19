import 'server-only';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';
import { requireAdmin } from '@/lib/auth/admin';

export async function getAdminDb() {
  const admin = await requireAdmin();
  const db = createAdminSupabaseClient();
  if (!db) {
    throw new Error('SUPABASE_SECRET_KEY is required for admin operations.');
  }
  return { admin, db };
}

export async function getAdminDashboardData() {
  const { admin, db } = await getAdminDb();

  const [
    projectsRes,
    blogsRes,
    enquiriesRes,
    recentEnquiriesRes,
    logsRes,
    servicesRes,
    skillsRes,
  ] = await Promise.all([
    db.from('projects').select('id, is_published', { count: 'exact' }).is('deleted_at', null),
    db.from('blog_posts').select('id, status', { count: 'exact' }).is('deleted_at', null),
    db.from('contact_enquiries').select('id, status', { count: 'exact' }).is('deleted_at', null),
    db
      .from('contact_enquiries')
      .select('*')
      .is('deleted_at', null)
      .order('created_at', { ascending: false })
      .limit(6),
    db.from('activity_logs').select('*').order('created_at', { ascending: false }).limit(8),
    db.from('services').select('id, is_enabled', { count: 'exact' }).is('deleted_at', null),
    db.from('skills').select('id', { count: 'exact' }),
  ]);

  const enquiries = enquiriesRes.data ?? [];
  const convertedCount = enquiries.filter((e) => e.status === 'Converted').length;
  const newCount = enquiries.filter((e) => e.status === 'New').length;
  const publishedBlogs = (blogsRes.data ?? []).filter((b) => b.status === 'published').length;
  const publishedProjects = (projectsRes.data ?? []).filter((p) => p.is_published).length;

  return {
    admin,
    stats: {
      totalProjects: projectsRes.count ?? 0,
      publishedProjects,
      publishedBlogs,
      totalBlogs: blogsRes.count ?? 0,
      totalEnquiries: enquiriesRes.count ?? 0,
      newEnquiries: newCount,
      convertedEnquiries: convertedCount,
      conversionRate:
        enquiries.length > 0 ? Math.round((convertedCount / enquiries.length) * 100) : 0,
      enabledServices: (servicesRes.data ?? []).filter((s) => s.is_enabled).length,
      totalSkills: skillsRes.count ?? 0,
    },
    recentEnquiries: recentEnquiriesRes.data ?? [],
    recentActivities: logsRes.data ?? [],
  };
}
