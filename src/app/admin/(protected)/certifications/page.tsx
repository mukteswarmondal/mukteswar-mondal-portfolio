import { getAdminDb } from '@/lib/data/admin';
import { CertificationsEditor } from '@/components/admin/editors/credentials-editors';
import type { CertificationItem } from '@/types/database';

export default async function AdminCertificationsPage() {
  const { db } = await getAdminDb();
  const { data } = await db
    .from('certifications')
    .select('*')
    .is('deleted_at', null)
    .order('display_order', { ascending: true });

  return <CertificationsEditor initial={(data as CertificationItem[]) ?? []} />;
}
