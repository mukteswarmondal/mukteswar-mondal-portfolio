import { getAdminDb } from '@/lib/data/admin';
import { MediaManager } from '@/components/admin/editors/media-manager';
import type { MediaLibraryItem } from '@/types/database';

export default async function AdminMediaPage() {
  const { db } = await getAdminDb();
  const { data } = await db.from('media_library').select('*').order('created_at', { ascending: false });

  return <MediaManager initialMedia={(data as MediaLibraryItem[]) ?? []} />;
}
