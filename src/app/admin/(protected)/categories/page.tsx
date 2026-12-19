import { getAdminDb } from '@/lib/data/admin';
import { CategoriesEditor } from '@/components/admin/editors/categories-editor';
import type { BlogCategory, ProjectCategory, SkillCategory } from '@/types/database';

export default async function AdminCategoriesPage() {
  const { db } = await getAdminDb();
  const [projRes, blogRes, skillRes] = await Promise.all([
    db.from('project_categories').select('*').order('display_order', { ascending: true }),
    db.from('blog_categories').select('*').order('display_order', { ascending: true }),
    db.from('skill_categories').select('*').order('display_order', { ascending: true }),
  ]);

  return (
    <CategoriesEditor
      projectCategories={(projRes.data as ProjectCategory[]) ?? []}
      blogCategories={(blogRes.data as BlogCategory[]) ?? []}
      skillCategories={(skillRes.data as SkillCategory[]) ?? []}
    />
  );
}
