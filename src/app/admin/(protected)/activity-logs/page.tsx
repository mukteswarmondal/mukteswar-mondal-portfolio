import { getAdminDb } from '@/lib/data/admin';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatReadableDate } from '@/lib/utils/cn';
import type { ActivityLog, EmailLog } from '@/types/database';

export default async function AdminActivityLogsPage() {
  const { db } = await getAdminDb();
  const [activityRes, emailRes] = await Promise.all([
    db.from('activity_logs').select('*').order('created_at', { ascending: false }).limit(50),
    db.from('email_logs').select('*').order('created_at', { ascending: false }).limit(30),
  ]);

  const activities = (activityRes.data as ActivityLog[]) ?? [];
  const emails = (emailRes.data as EmailLog[]) ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Activity &amp; Email Delivery Logs</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Audit trail of administrative actions and Resend email dispatch records.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Admin Audit Trail</CardTitle></CardHeader>
          <CardContent className="p-0 divide-y divide-[var(--border-color)]">
            {activities.map((log) => (
              <div key={log.id} className="flex items-center justify-between gap-3 px-6 py-3 text-xs">
                <div>
                  <p className="font-medium">
                    <span className="font-mono text-[var(--accent-primary)]">{log.action}</span> · {log.entity_type}
                  </p>
                  <p className="text-[var(--text-muted)]">{log.actor_email || 'System'}</p>
                </div>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {formatReadableDate(log.created_at)}
                </span>
              </div>
            ))}
            {activities.length === 0 ? (
              <p className="p-6 text-center text-sm text-[var(--text-secondary)]">No activity recorded yet.</p>
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Email Delivery Logs</CardTitle></CardHeader>
          <CardContent className="p-0 divide-y divide-[var(--border-color)]">
            {emails.map((em) => (
              <div key={em.id} className="flex items-center justify-between gap-3 px-6 py-3 text-xs">
                <div className="min-w-0">
                  <p className="truncate font-medium">{em.subject}</p>
                  <p className="truncate text-[var(--text-muted)]">
                    To: {em.recipient_email} ({em.email_type})
                  </p>
                  {em.error_message ? (
                    <p className="text-red-500 mt-0.5">{em.error_message}</p>
                  ) : null}
                </div>
                <Badge variant={em.status === 'sent' ? 'success' : em.status === 'failed' ? 'destructive' : 'secondary'}>
                  {em.status}
                </Badge>
              </div>
            ))}
            {emails.length === 0 ? (
              <p className="p-6 text-center text-sm text-[var(--text-secondary)]">No email logs recorded yet.</p>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
