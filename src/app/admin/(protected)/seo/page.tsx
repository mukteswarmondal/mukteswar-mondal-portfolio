import { getAdminDb } from '@/lib/data/admin';
import { SeoEditor } from '@/components/admin/editors/seo-editor';
import type { PageSeoRecord } from '@/types/database';

export default async function AdminSeoPage() {
  const { db } = await getAdminDb();
  const { data } = await db.from('page_seo').select('*').order('page_slug', { ascending: true });

  return <SeoEditor initialRecords={(data as PageSeoRecord[]) ?? []} />;
}
