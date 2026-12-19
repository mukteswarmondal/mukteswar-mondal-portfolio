import { getAdminDb } from '@/lib/data/admin';
import { PREVIEW_PORTFOLIO_BUNDLE } from '@/lib/data/preview-data';
import { AppearanceEditor } from '@/components/admin/editors/appearance-editor';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { SiteSettings } from '@/types/database';

export default async function AdminSettingsPage() {
  const { db } = await getAdminDb();
  const { data } = await db.from('site_settings').select('*').limit(1).maybeSingle<SiteSettings>();

  const envChecks = [
    { name: 'Supabase URL & Publishable Key', configured: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) },
    { name: 'Supabase Secret Key (Server)', configured: Boolean(process.env.SUPABASE_SECRET_KEY) },
    { name: 'Resend API Key', configured: Boolean(process.env.RESEND_API_KEY) },
    { name: 'Contact Receiver Email', configured: Boolean(process.env.CONTACT_RECEIVER_EMAIL) },
  ];

  return (
    <div className="space-y-6">
      <AppearanceEditor
        initialSettings={data ?? PREVIEW_PORTFOLIO_BUNDLE.settings}
        initialSections={[]}
        mode="settings"
      />

      <Card>
        <CardHeader><CardTitle className="text-base">Environment &amp; Integration Status</CardTitle></CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {envChecks.map((check) => (
            <div key={check.name} className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3.5 text-sm">
              <span>{check.name}</span>
              <Badge variant={check.configured ? 'success' : 'warning'}>
                {check.configured ? 'Configured' : 'Missing'}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
