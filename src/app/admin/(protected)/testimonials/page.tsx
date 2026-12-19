import { getAdminDb } from '@/lib/data/admin';
import { TestimonialsEditor } from '@/components/admin/editors/credentials-editors';
import type { TestimonialItem } from '@/types/database';

export default async function AdminTestimonialsPage() {
  const { db } = await getAdminDb();
  const [testRes, projRes] = await Promise.all([
    db.from('testimonials').select('*').is('deleted_at', null).order('display_order', { ascending: true }),
    db.from('projects').select('id, title').is('deleted_at', null).order('title', { ascending: true }),
  ]);

  return (
    <TestimonialsEditor
      initial={(testRes.data as TestimonialItem[]) ?? []}
      projects={(projRes.data as Array<{ id: string; title: string }>) ?? []}
    />
  );
}
