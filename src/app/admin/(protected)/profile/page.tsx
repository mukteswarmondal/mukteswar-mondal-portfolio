import { getAdminDb } from '@/lib/data/admin';
import { PREVIEW_PORTFOLIO_BUNDLE } from '@/lib/data/preview-data';
import { ProfileEditor } from '@/components/admin/editors/profile-editor';
import type { PersonalProfile } from '@/types/database';

export default async function AdminProfilePage() {
  const { db } = await getAdminDb();
  const { data } = await db.from('personal_profiles').select('*').limit(1).maybeSingle<PersonalProfile>();

  return <ProfileEditor initial={data ?? PREVIEW_PORTFOLIO_BUNDLE.profile} />;
}
