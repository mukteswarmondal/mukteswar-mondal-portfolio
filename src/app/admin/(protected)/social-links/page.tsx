import { getAdminDb } from '@/lib/data/admin';
import { SocialLinksEditor } from '@/components/admin/editors/social-links-editor';
import type { SocialLink } from '@/types/database';

export default async function AdminSocialLinksPage() {
  const { db } = await getAdminDb();
  const { data } = await db.from('social_links').select('*').order('display_order', { ascending: true });

  return <SocialLinksEditor initial={(data as SocialLink[]) ?? []} />;
}
