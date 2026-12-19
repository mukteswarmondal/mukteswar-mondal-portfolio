'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { saveResumeAction } from '@/actions/admin';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/form-controls';
import { ArrayInput } from '@/components/admin/array-input';
import { ImageUploadField } from '@/components/admin/image-upload-field';
import type { ResumeRecord } from '@/types/database';

export function ResumeEditor({ initial }: { initial: ResumeRecord }) {
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await saveResumeAction(form);
      if (!res.success) {
        toast.error(res.error || 'Failed to save resume');
        return;
      }
      toast.success('Resume updated');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Resume &amp; CV Management</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Upload your actual PDF CV and manage the ATS-friendly online resume summary.
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href="/resume" target="_blank">
              <ExternalLink className="h-3.5 w-3.5" /> Preview /resume
            </Link>
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save Resume
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">CV File &amp; Summary</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Resume Title</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Version Label</Label>
              <Input value={form.version_label ?? ''} onChange={(e) => setForm({ ...form, version_label: e.target.value })} />
            </div>
          </div>

          <ImageUploadField
            label="Upload Actual CV (PDF only)"
            bucket="resumes"
            accept="application/pdf"
            isPdf
            value={form.file_url}
            onChange={(url, meta) =>
              setForm({
                ...form,
                file_url: url,
                file_path: meta?.filePath ?? form.file_path,
                file_name: meta?.fileName ?? form.file_name,
                file_size_bytes: meta?.fileSize ?? form.file_size_bytes,
              })
            }
          />

          <div className="space-y-1.5">
            <Label>Professional Summary</Label>
            <Textarea rows={4} value={form.professional_summary ?? ''} onChange={(e) => setForm({ ...form, professional_summary: e.target.value })} />
          </div>

          <ArrayInput
            label="Key Highlights"
            values={form.highlights ?? []}
            onChange={(highlights) => setForm({ ...form, highlights })}
          />

          <ArrayInput
            label="Languages"
            values={form.languages ?? []}
            onChange={(languages) => setForm({ ...form, languages })}
          />
        </CardContent>
      </Card>
    </form>
  );
}
