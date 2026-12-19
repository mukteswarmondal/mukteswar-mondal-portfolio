import { getAdminDb } from '@/lib/data/admin';
import { EnquiriesManager } from '@/components/admin/editors/enquiries-manager';
import type { ContactEnquiry } from '@/types/database';

export default async function AdminEnquiriesPage() {
  const { db } = await getAdminDb();
  const { data } = await db
    .from('contact_enquiries')
    .select('*, notes:enquiry_notes(*)')
    .is('deleted_at', null)
    .order('created_at', { ascending: false });

  return <EnquiriesManager initialEnquiries={(data as ContactEnquiry[]) ?? []} />;
}
