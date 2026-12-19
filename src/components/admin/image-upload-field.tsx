'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Loader2, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/form-controls';
import { Button } from '@/components/ui/button';

interface ImageUploadFieldProps {
  label: string;
  bucket:
    | 'profile-images'
    | 'project-images'
    | 'blog-images'
    | 'company-logos'
    | 'certificates'
    | 'resumes'
    | 'media';
  value: string | null | undefined;
  onChange: (url: string | null, meta?: { filePath?: string; fileName?: string; fileSize?: number }) => void;
  accept?: string;
  isPdf?: boolean;
}

export function ImageUploadField({
  label,
  bucket,
  value,
  onChange,
  accept = 'image/png,image/jpeg,image/webp,image/avif',
  isPdf = false,
}: ImageUploadFieldProps) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('bucket', bucket);
      formData.append('altText', label);

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      const payload = (await res.json()) as {
        success?: boolean;
        publicUrl?: string | null;
        filePath?: string;
        error?: string;
      };
      if (!res.ok || !payload.success) {
        toast.error(payload.error || 'Upload failed');
        return;
      }
      onChange(payload.publicUrl ?? payload.filePath ?? null, {
        filePath: payload.filePath,
        fileName: file.name,
        fileSize: file.size,
      });
      toast.success('File uploaded to Supabase Storage');
    } catch {
      toast.error('Upload request failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex flex-wrap items-center gap-3">
        {value && !isPdf ? (
          <div className="relative h-16 w-16 overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)]">
            <Image src={value} alt={label} fill className="object-cover" />
          </div>
        ) : null}

        <div className="flex-1 min-w-[200px] flex items-center gap-2">
          <Input
            value={value ?? ''}
            onChange={(e) => onChange(e.target.value || null)}
            placeholder={isPdf ? 'Uploaded PDF URL or path' : 'https://... or upload below'}
          />
          {value ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Clear file"
              onClick={() => onChange(null)}
            >
              <Trash2 className="h-4 w-4 text-red-500" />
            </Button>
          ) : null}
        </div>

        <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3.5 text-xs font-medium hover:border-[var(--accent-primary)]">
          {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
          <span>{uploading ? 'Uploading...' : 'Upload'}</span>
          <input type="file" accept={accept} onChange={handleFile} className="hidden" disabled={uploading} />
        </label>
      </div>
    </div>
  );
}
