import { getAdminDb } from '@/lib/data/admin';
import { SecurityEditor } from '@/components/admin/editors/security-editor';

export default async function AdminSecurityPage() {
  const { admin } = await getAdminDb();
  return <SecurityEditor adminEmail={admin.email} />;
}
