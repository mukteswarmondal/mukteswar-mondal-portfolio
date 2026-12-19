import { getAdminDb } from '@/lib/data/admin';
import { EducationEditor } from '@/components/admin/editors/credentials-editors';
import type { EducationItem } from '@/types/database';

export default async function AdminEducationPage() {
  const { db } = await getAdminDb();
  const { data } = await db
    .from('education')
    .select('*')
    .is('deleted_at', null)
    .order('display_order', { ascending: true });

  return <EducationEditor initial={(data as EducationItem[]) ?? []} />;
}
