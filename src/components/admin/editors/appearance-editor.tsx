'use client';

import { useState } from 'react';
import { ArrowDown, ArrowUp, Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { saveHomepageSectionsAction, saveSiteSettingsAction } from '@/actions/admin';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Textarea } from '@/components/ui/input';
import { Label, Switch } from '@/components/ui/form-controls';
import { ImageUploadField } from '@/components/admin/image-upload-field';
import type { HomepageSectionConfig, SiteSettings, ThemeMode } from '@/types/database';

export function AppearanceEditor({
  initialSettings,
  initialSections,
  mode = 'appearance',
}: {
  initialSettings: SiteSettings;
  initialSections: HomepageSectionConfig[];
  mode?: 'appearance' | 'settings';
}) {
  const [settings, setSettings] = useState(initialSettings);
  const [sections, setSections] = useState(initialSections);
  const [saving, setSaving] = useState(false);

  const saveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await saveSiteSettingsAction(settings);
      if (!res.success) {
        toast.error(res.error || 'Failed to save settings');
        return;
      }
      if (mode === 'appearance' && sections.length > 0) {
        await saveHomepageSectionsAction(
          sections.map((s, idx) => ({
            id: s.id,
            is_visible: s.is_visible,
            display_order: idx + 1,
          }))
        );
      }
      toast.success('Settings saved');
    } finally {
      setSaving(false);
    }
  };

  const moveSection = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= sections.length) return;
    const copy = [...sections];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setSections(copy);
  };

  return (
    <form onSubmit={saveAll} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">
            {mode === 'appearance' ? 'Appearance & Homepage Layout' : 'Site Settings & Integrations'}
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {mode === 'appearance'
              ? 'Customize branding assets, theme colors, maintenance mode, and homepage section order.'
              : 'Configure site metadata, booking links, Google Search Console, GA4, GTM, and Microsoft Clarity.'}
          </p>
        </div>
        <Button type="submit" disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Changes
        </Button>
      </div>

      {mode === 'appearance' ? (
        <>
          <Card>
            <CardHeader><CardTitle className="text-base">Brand Assets &amp; Colors</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <ImageUploadField label="Website Logo" bucket="media" value={settings.logo_url} onChange={(url) => setSettings({ ...settings, logo_url: url })} />
                <ImageUploadField label="Favicon" bucket="media" value={settings.favicon_url} onChange={(url) => setSettings({ ...settings, favicon_url: url })} />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label>Primary Color</Label>
                  <Input value={settings.primary_color} onChange={(e) => setSettings({ ...settings, primary_color: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Accent Color</Label>
                  <Input value={settings.accent_color} onChange={(e) => setSettings({ ...settings, accent_color: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Default Theme</Label>
                  <select
                    value={settings.default_theme}
                    onChange={(e) => setSettings({ ...settings, default_theme: e.target.value as ThemeMode })}
                    className="flex h-10 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 text-sm"
                  >
                    <option value="system">System</option>
                    <option value="dark">Dark</option>
                    <option value="light">Light</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Footer Description</Label>
                  <Input value={settings.footer_text} onChange={(e) => setSettings({ ...settings, footer_text: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Copyright Line</Label>
                  <Input value={settings.copyright_text} onChange={(e) => setSettings({ ...settings, copyright_text: e.target.value })} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">WhatsApp &amp; Maintenance Mode</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-4">
                <div>
                  <p className="text-sm font-medium">Floating WhatsApp Button</p>
                  <p className="text-xs text-[var(--text-secondary)]">Display floating WhatsApp quick-chat button on public pages</p>
                </div>
                <Switch
                  checked={settings.whatsapp_button_visible}
                  onCheckedChange={(v) => setSettings({ ...settings, whatsapp_button_visible: v })}
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>WhatsApp Number</Label>
                  <Input value={settings.whatsapp_number ?? ''} onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value || null })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Prefill Message</Label>
                  <Input value={settings.whatsapp_prefill_message ?? ''} onChange={(e) => setSettings({ ...settings, whatsapp_prefill_message: e.target.value || null })} />
                </div>
              </div>

              <label className="flex items-center justify-between rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
                <div>
                  <p className="text-sm font-medium">Maintenance Mode</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Hides public site behind maintenance page. Authenticated admins remain unaffected.
                  </p>
                </div>
                <Switch
                  checked={settings.maintenance_mode}
                  onCheckedChange={(v) => setSettings({ ...settings, maintenance_mode: v })}
                />
              </label>

              {settings.maintenance_mode ? (
                <div className="space-y-1.5">
                  <Label>Maintenance Message</Label>
                  <Textarea
                    rows={2}
                    value={settings.maintenance_message ?? ''}
                    onChange={(e) => setSettings({ ...settings, maintenance_message: e.target.value || null })}
                  />
                </div>
              ) : null}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Homepage Sections Order &amp; Visibility</CardTitle></CardHeader>
            <CardContent className="divide-y divide-[var(--border-color)]">
              {sections.map((sec, idx) => (
                <div key={sec.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex items-center gap-3">
                    <Switch
                      checked={sec.is_visible}
                      onCheckedChange={(v) =>
                        setSections(sections.map((s) => (s.id === sec.id ? { ...s, is_visible: v } : s)))
                      }
                    />
                    <div>
                      <p className="text-sm font-medium">{sec.title}</p>
                      <p className="font-mono text-[11px] text-[var(--text-muted)]">{sec.section_key}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button type="button" variant="ghost" size="icon" onClick={() => moveSection(idx, -1)} disabled={idx === 0}>
                      <ArrowUp className="h-3.5 w-3.5" />
                    </Button>
                    <Button type="button" variant="ghost" size="icon" onClick={() => moveSection(idx, 1)} disabled={idx === sections.length - 1}>
                      <ArrowDown className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </>
      ) : (
        <Card>
          <CardHeader><CardTitle className="text-base">General, Analytics &amp; Verification</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Site Name</Label>
                <Input value={settings.site_name} onChange={(e) => setSettings({ ...settings, site_name: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Site Tagline</Label>
                <Input value={settings.site_tagline} onChange={(e) => setSettings({ ...settings, site_tagline: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Meeting Booking URL (Calendly / Cal.com)</Label>
                <Input value={settings.booking_url ?? ''} onChange={(e) => setSettings({ ...settings, booking_url: e.target.value || null })} placeholder="https://cal.com/..." />
              </div>
              <div className="space-y-1.5">
                <Label>Google Search Console Verification Code</Label>
                <Input value={settings.gsc_verification_code ?? ''} onChange={(e) => setSettings({ ...settings, gsc_verification_code: e.target.value || null })} />
              </div>
              <div className="space-y-1.5">
                <Label>Google Analytics 4 Measurement ID</Label>
                <Input value={settings.ga_measurement_id ?? ''} onChange={(e) => setSettings({ ...settings, ga_measurement_id: e.target.value || null })} placeholder="G-XXXXXXXXXX" />
              </div>
              <div className="space-y-1.5">
                <Label>Google Tag Manager Container ID</Label>
                <Input value={settings.gtm_container_id ?? ''} onChange={(e) => setSettings({ ...settings, gtm_container_id: e.target.value || null })} placeholder="GTM-XXXXXXX" />
              </div>
              <div className="space-y-1.5">
                <Label>Microsoft Clarity Project ID</Label>
                <Input value={settings.clarity_project_id ?? ''} onChange={(e) => setSettings({ ...settings, clarity_project_id: e.target.value || null })} />
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </form>
  );
}
