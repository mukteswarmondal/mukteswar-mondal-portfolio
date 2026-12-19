import { NextResponse } from 'next/server';
import { assertAdminApi, logAdminActivity } from '@/lib/auth/admin';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';

const ALLOWED_BUCKETS = new Set([
  'profile-images',
  'project-images',
  'blog-images',
  'company-logos',
  'certificates',
  'resumes',
  'media',
]);

const IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml']);
const PDF_MIME = 'application/pdf';

export async function POST(request: Request) {
  try {
    const admin = await assertAdminApi();
    const adminClient = createAdminSupabaseClient();
    if (!adminClient) {
      return NextResponse.json({ error: 'Storage service not configured' }, { status: 503 });
    }

    const formData = await request.formData();
    const file = formData.get('file');
    const bucket = String(formData.get('bucket') || 'media');
    const altText = String(formData.get('altText') || '');

    if (!ALLOWED_BUCKETS.has(bucket)) {
      return NextResponse.json({ error: 'Invalid storage bucket' }, { status: 400 });
    }

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const maxBytes = bucket === 'company-logos' ? 2 * 1024 * 1024 : 10 * 1024 * 1024;
    if (file.size > maxBytes) {
      return NextResponse.json(
        { error: `File exceeds ${Math.round(maxBytes / (1024 * 1024))}MB limit` },
        { status: 400 }
      );
    }

    if (bucket === 'resumes') {
      if (file.type !== PDF_MIME) {
        return NextResponse.json({ error: 'Resumes must be PDF files' }, { status: 400 });
      }
    } else if (bucket === 'certificates') {
      if (file.type !== PDF_MIME && !IMAGE_MIMES.has(file.type)) {
        return NextResponse.json({ error: 'Certificates must be PDF or image files' }, { status: 400 });
      }
    } else if (!IMAGE_MIMES.has(file.type) && !(bucket === 'media' && file.type === PDF_MIME)) {
      return NextResponse.json({ error: 'Unsupported file type' }, { status: 400 });
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
    const filePath = `${Date.now()}-${safeName}`;
    const arrayBuffer = await file.arrayBuffer();

    const { error: uploadError } = await adminClient.storage
      .from(bucket)
      .upload(filePath, arrayBuffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 500 });
    }

    const isPrivateBucket = bucket === 'certificates';
    const publicUrl = isPrivateBucket
      ? null
      : adminClient.storage.from(bucket).getPublicUrl(filePath).data.publicUrl;

    const { data: mediaRow } = await adminClient
      .from('media_library')
      .insert({
        file_name: file.name,
        file_path: filePath,
        bucket_name: bucket,
        public_url: publicUrl,
        mime_type: file.type,
        file_size_bytes: file.size,
        alt_text: altText,
        title: file.name,
        folder: bucket,
        uploaded_by: admin.userId,
      })
      .select('*')
      .single();

    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'upload',
      entityType: 'media_library',
      entityId: mediaRow?.id ?? null,
      details: { bucket, fileName: file.name, size: file.size },
    });

    return NextResponse.json({
      success: true,
      filePath,
      publicUrl,
      media: mediaRow,
    });
  } catch (err) {
    if (err instanceof Error && err.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
