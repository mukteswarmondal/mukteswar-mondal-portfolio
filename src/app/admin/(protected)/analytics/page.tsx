import { getAdminDb } from '@/lib/data/admin';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ContactEnquiry, EmailLog, SiteSettings } from '@/types/database';

const TRACKED_EVENTS = [
  'generate_lead',
  'contact_form_submit',
  'whatsapp_click',
  'phone_click',
  'email_click',
  'resume_download',
  'project_view',
  'service_view',
  'social_link_click',
  'book_meeting_click',
];

export default async function AdminAnalyticsPage() {
  const { db } = await getAdminDb();
  const [enquiriesRes, emailLogsRes, settingsRes] = await Promise.all([
    db.from('contact_enquiries').select('id, status, service_required').is('deleted_at', null),
    db.from('email_logs').select('id, status'),
    db.from('site_settings').select('*').limit(1).maybeSingle<SiteSettings>(),
  ]);

  const enquiries = (enquiriesRes.data as Pick<ContactEnquiry, 'id' | 'status' | 'service_required'>[]) ?? [];
  const emailLogs = (emailLogsRes.data as Pick<EmailLog, 'id' | 'status'>[]) ?? [];
  const settings = settingsRes.data;

  const statusCounts = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Converted', 'Closed', 'Spam'].map(
    (status) => ({
      status,
      count: enquiries.filter((e) => e.status === status).length,
    })
  );

  const sentEmails = emailLogs.filter((e) => e.status === 'sent').length;
  const failedEmails = emailLogs.filter((e) => e.status === 'failed').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Lead Conversion &amp; Analytics</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Monitor lead funnel distribution, email delivery reliability, and configured telemetry providers.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <p className="text-xs text-[var(--text-secondary)]">Total Enquiries</p>
            <p className="mt-2 font-heading text-3xl font-bold">{enquiries.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-xs text-[var(--text-secondary)]">Emails Delivered</p>
            <p className="mt-2 font-heading text-3xl font-bold text-emerald-500">{sentEmails}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-xs text-[var(--text-secondary)]">Failed Email Deliveries</p>
            <p className="mt-2 font-heading text-3xl font-bold text-amber-500">{failedEmails}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Lead Pipeline Breakdown</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {statusCounts.map((item) => (
              <div key={item.status} className="flex items-center justify-between text-sm">
                <span>{item.status}</span>
                <Badge variant="secondary">{item.count}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Configured Tracking &amp; Events</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span>Google Analytics 4</span>
                <Badge variant={settings?.ga_measurement_id ? 'success' : 'secondary'}>
                  {settings?.ga_measurement_id || 'Not Configured'}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span>Google Tag Manager</span>
                <Badge variant={settings?.gtm_container_id ? 'success' : 'secondary'}>
                  {settings?.gtm_container_id || 'Not Configured'}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span>Microsoft Clarity</span>
                <Badge variant={settings?.clarity_project_id ? 'success' : 'secondary'}>
                  {settings?.clarity_project_id || 'Not Configured'}
                </Badge>
              </div>
            </div>

            <div className="border-t border-[var(--border-color)] pt-3">
              <p className="font-mono text-[11px] uppercase text-[var(--text-muted)] mb-2">
                PII-Safe Events Instrumented
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TRACKED_EVENTS.map((ev) => (
                  <span key={ev} className="rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[11px]">
                    {ev}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
