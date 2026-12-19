import { getAdminDb } from '@/lib/data/admin';
import { PREVIEW_PORTFOLIO_BUNDLE } from '@/lib/data/preview-data';
import { AppearanceEditor } from '@/components/admin/editors/appearance-editor';
import type { HomepageSectionConfig, SiteSettings } from '@/types/database';

export default async function AdminAppearancePage() {
  const { db } = await getAdminDb();
  const [settingsRes, sectionsRes] = await Promise.all([
    db.from('site_settings').select('*').limit(1).maybeSingle<SiteSettings>(),
    db.from('homepage_sections').select('*').order('display_order', { ascending: true }),
  ]);

  return (
    <AppearanceEditor
      initialSettings={settingsRes.data ?? PREVIEW_PORTFOLIO_BUNDLE.settings}
      initialSections={(sectionsRes.data as HomepageSectionConfig[]) ?? []}
      mode="appearance"
    />
  );
}
