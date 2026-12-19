import { getAdminDb } from '@/lib/data/admin';
import { ProjectsEditor } from '@/components/admin/editors/projects-editor';
import type { ProjectCategory, ProjectItem } from '@/types/database';

export default async function AdminProjectsPage() {
  const { db } = await getAdminDb();
  const [projRes, catRes] = await Promise.all([
    db
      .from('projects')
      .select('*, category:project_categories(*), technologies:project_technologies(*)')
      .is('deleted_at', null)
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: false }),
    db.from('project_categories').select('*').order('display_order', { ascending: true }),
  ]);

  return (
    <ProjectsEditor
      initialProjects={(projRes.data as ProjectItem[]) ?? []}
      categories={(catRes.data as ProjectCategory[]) ?? []}
    />
  );
}
