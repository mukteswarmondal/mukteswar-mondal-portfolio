import { getAdminDb } from '@/lib/data/admin';
import { PREVIEW_PORTFOLIO_BUNDLE } from '@/lib/data/preview-data';
import { ResumeEditor } from '@/components/admin/editors/resume-editor';
import type { ResumeRecord } from '@/types/database';

export default async function AdminResumePage() {
  const { db } = await getAdminDb();
  const { data } = await db.from('resumes').select('*').limit(1).maybeSingle<ResumeRecord>();

  return <ResumeEditor initial={data ?? PREVIEW_PORTFOLIO_BUNDLE.resume!} />;
}
