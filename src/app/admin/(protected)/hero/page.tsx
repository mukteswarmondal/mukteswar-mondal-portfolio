import { getAdminDb } from '@/lib/data/admin';
import { PREVIEW_PORTFOLIO_BUNDLE } from '@/lib/data/preview-data';
import { HeroEditor } from '@/components/admin/editors/hero-editor';
import type { HeroSection, ProfessionalRole } from '@/types/database';

export default async function AdminHeroPage() {
  const { db } = await getAdminDb();
  const [heroRes, rolesRes] = await Promise.all([
    db.from('hero_sections').select('*').limit(1).maybeSingle<HeroSection>(),
    db.from('professional_roles').select('*').order('display_order', { ascending: true }),
  ]);

  return (
    <HeroEditor
      initialHero={heroRes.data ?? PREVIEW_PORTFOLIO_BUNDLE.hero}
      initialRoles={(rolesRes.data as ProfessionalRole[]) ?? []}
    />
  );
}
