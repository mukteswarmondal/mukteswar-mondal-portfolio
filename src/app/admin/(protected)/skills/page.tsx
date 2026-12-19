import { getAdminDb } from '@/lib/data/admin';
import { SkillsEditor } from '@/components/admin/editors/skills-editor';
import type { SkillCategory, SkillItem } from '@/types/database';

export default async function AdminSkillsPage() {
  const { db } = await getAdminDb();
  const [skillsRes, catsRes] = await Promise.all([
    db.from('skills').select('*').order('display_order', { ascending: true }),
    db.from('skill_categories').select('*').order('display_order', { ascending: true }),
  ]);

  return (
    <SkillsEditor
      initialSkills={(skillsRes.data as SkillItem[]) ?? []}
      categories={(catsRes.data as SkillCategory[]) ?? []}
    />
  );
}
