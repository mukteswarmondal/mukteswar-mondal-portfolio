import { NextResponse } from 'next/server';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';

export async function GET(request: Request) {
  const bundle = await getPublicPortfolioBundle();
  const resume = bundle.resume;

  if (!resume || (!resume.file_path && !resume.file_url)) {
    return NextResponse.redirect(new URL('/resume', request.url));
  }

  // If stored in Supabase Storage path, stream directly with clean Content-Disposition
  if (resume.file_path) {
    const adminClient = createAdminSupabaseClient();
    if (adminClient) {
      const { data, error } = await adminClient.storage
        .from('resumes')
        .download(resume.file_path);

      if (!error && data) {
        const arrayBuffer = await data.arrayBuffer();
        const fileName = resume.file_name || 'Mukteswar-Mondal-Resume.pdf';
        return new Response(arrayBuffer, {
          headers: {
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename="${fileName.replace(/"/g, '')}"`,
            'Cache-Control': 'public, max-age=300',
          },
        });
      }
    }
  }

  if (resume.file_url) {
    return NextResponse.redirect(resume.file_url);
  }

  return NextResponse.redirect(new URL('/resume', request.url));
}
