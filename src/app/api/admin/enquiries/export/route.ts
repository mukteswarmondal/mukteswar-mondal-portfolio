import { assertAdminApi, logAdminActivity } from '@/lib/auth/admin';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';
import { escapeCsvCell } from '@/lib/utils/cn';
import type { ContactEnquiry } from '@/types/database';

export async function GET() {
  try {
    const admin = await assertAdminApi();
    const adminClient = createAdminSupabaseClient();
    if (!adminClient) {
      return new Response('Database not configured', { status: 503 });
    }

    const { data, error } = await adminClient
      .from('contact_enquiries')
      .select('*')
      .is('deleted_at', null)
      .order('created_at', { ascending: false });

    if (error) {
      return new Response(error.message, { status: 500 });
    }

    const headers = [
      'ID',
      'Created At',
      'Full Name',
      'Email',
      'Phone',
      'Company',
      'Service Required',
      'Estimated Budget',
      'Timeline',
      'Status',
      'Email Delivery',
      'Message',
    ];

    const rows = ((data as ContactEnquiry[]) ?? []).map((item) =>
      [
        item.id,
        item.created_at,
        item.full_name,
        item.email,
        item.phone ?? '',
        item.company_name ?? '',
        item.service_required ?? '',
        item.estimated_budget ?? '',
        item.project_timeline ?? '',
        item.status,
        item.email_delivery_status,
        item.message,
      ]
        .map(escapeCsvCell)
        .join(',')
    );

    const csv = [headers.map(escapeCsvCell).join(','), ...rows].join('\r\n');

    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'export_csv',
      entityType: 'contact_enquiries',
      details: { count: rows.length },
    });

    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="portfolio-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  } catch (err) {
    if (err instanceof Error && err.message === 'UNAUTHORIZED_ADMIN') {
      return new Response('Unauthorized', { status: 401 });
    }
    return new Response('Export failed', { status: 500 });
  }
}
