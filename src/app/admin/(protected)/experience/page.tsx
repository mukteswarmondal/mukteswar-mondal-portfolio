import { getAdminDb } from '@/lib/data/admin';
import { ExperienceEditor } from '@/components/admin/editors/credentials-editors';
import type { ExperienceItem } from '@/types/database';

export default async function AdminExperiencePage() {
  const { db } = await getAdminDb();
  const { data } = await db
    .from('experiences')
    .select('*')
    .is('deleted_at', null)
    .order('display_order', { ascending: true })
    .order('start_date', { ascending: false });

  return <ExperienceEditor initial={(data as ExperienceItem[]) ?? []} />;
}
