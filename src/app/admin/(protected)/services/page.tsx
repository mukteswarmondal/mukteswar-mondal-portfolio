import { getAdminDb } from '@/lib/data/admin';
import { ServicesEditor } from '@/components/admin/editors/services-editor';
import type { ServiceItem } from '@/types/database';

export default async function AdminServicesPage() {
  const { db } = await getAdminDb();
  const { data } = await db
    .from('services')
    .select('*, features:service_features(*), faqs:service_faqs(*)')
    .is('deleted_at', null)
    .order('display_order', { ascending: true });

  return <ServicesEditor initialServices={(data as ServiceItem[]) ?? []} />;
}
