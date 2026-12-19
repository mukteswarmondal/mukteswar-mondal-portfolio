'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Copy, FileText, Loader2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { deleteMediaItemAction } from '@/actions/admin';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ConfirmDeleteButton } from '@/components/admin/confirm-button';
import type { MediaLibraryItem } from '@/types/database';

export function MediaManager({ initialMedia }: { initialMedia: MediaLibraryItem[] }) {
  const [media, setMedia] = useState(initialMedia);
  const [bucket, setBucket] = useState<'media' | 'profile-images' | 'project-images' | 'blog-images' | 'company-logos'>('media');
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('bucket', bucket);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = (await res.json()) as { success?: boolean; media?: MediaLibraryItem; error?: string };
      if (!res.ok || !data.success || !data.media) {
        toast.error(data.error || 'Upload failed');
        return;
      }
      setMedia([data.media, ...media]);
      toast.success('File uploaded');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Media Library</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Browse, upload, copy URLs, and manage assets stored in Supabase Storage buckets.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={bucket}
            onChange={(e) => setBucket(e.target.value as typeof bucket)}
            className="h-10 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 text-xs"
          >
            <option value="media">media</option>
            <option value="profile-images">profile-images</option>
            <option value="project-images">project-images</option>
            <option value="blog-images">blog-images</option>
            <option value="company-logos">company-logos</option>
          </select>

          <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 text-xs font-medium text-white">
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
            <span>{uploading ? 'Uploading...' : 'Upload Asset'}</span>
            <input type="file" accept="image/*,application/pdf" onChange={handleUpload} className="hidden" disabled={uploading} />
          </label>
        </div>
      </div>

      {media.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center text-sm text-[var(--text-secondary)]">
            No uploaded files yet. Upload images, logos, or documents using the button above.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {media.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <div className="relative aspect-[4/3] bg-[var(--bg-secondary)] flex items-center justify-center">
                {item.public_url && item.mime_type.startsWith('image/') ? (
                  <Image src={item.public_url} alt={item.alt_text || item.file_name} fill className="object-cover" />
                ) : (
                  <FileText className="h-10 w-10 text-[var(--text-muted)]" />
                )}
                <Badge variant="secondary" className="absolute left-2 top-2 text-[10px]">
                  {item.bucket_name}
                </Badge>
              </div>
              <CardContent className="p-3.5 space-y-2.5">
                <p className="truncate text-xs font-semibold">{item.file_name}</p>
                <div className="flex items-center justify-between gap-2">
                  {item.public_url ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        navigator.clipboard.writeText(item.public_url!);
                        toast.success('URL copied');
                      }}
                    >
                      <Copy className="h-3 w-3" /> Copy URL
                    </Button>
                  ) : (
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">Private Bucket</span>
                  )}
                  <ConfirmDeleteButton
                    onConfirm={async () => {
                      await deleteMediaItemAction(item.id, item.bucket_name, item.file_path);
                      setMedia(media.filter((m) => m.id !== item.id));
                      toast.success('Asset removed');
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
