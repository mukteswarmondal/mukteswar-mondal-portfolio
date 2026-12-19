import { getAdminDb } from '@/lib/data/admin';
import { PREVIEW_PORTFOLIO_BUNDLE } from '@/lib/data/preview-data';
import { AboutStatsEditor } from '@/components/admin/editors/about-stats-editor';
import type { AboutSection, StatisticItem } from '@/types/database';

export default async function AdminAboutPage() {
  const { db } = await getAdminDb();
  const [aboutRes, statsRes] = await Promise.all([
    db.from('about_sections').select('*').limit(1).maybeSingle<AboutSection>(),
    db.from('statistics').select('*').order('display_order', { ascending: true }),
  ]);

  return (
    <AboutStatsEditor
      initialAbout={aboutRes.data ?? PREVIEW_PORTFOLIO_BUNDLE.about}
      initialStats={(statsRes.data as StatisticItem[]) ?? []}
    />
  );
}
