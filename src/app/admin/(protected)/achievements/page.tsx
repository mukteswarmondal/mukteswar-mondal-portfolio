import { getAdminDb } from '@/lib/data/admin';
import { AchievementsEditor } from '@/components/admin/editors/credentials-editors';
import type { AchievementItem } from '@/types/database';

export default async function AdminAchievementsPage() {
  const { db } = await getAdminDb();
  const { data } = await db
    .from('achievements')
    .select('*')
    .is('deleted_at', null)
    .order('display_order', { ascending: true });

  return <AchievementsEditor initial={(data as AchievementItem[]) ?? []} />;
}
