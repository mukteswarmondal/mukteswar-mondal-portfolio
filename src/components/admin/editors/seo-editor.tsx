'use client';

import { useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { upsertPageSeoAction } from '@/actions/admin';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Textarea } from '@/components/ui/input';
import { Label, Switch } from '@/components/ui/form-controls';
import { ArrayInput } from '@/components/admin/array-input';
import { ImageUploadField } from '@/components/admin/image-upload-field';
import type { PageSeoRecord } from '@/types/database';

export function SeoEditor({ initialRecords }: { initialRecords: PageSeoRecord[] }) {
  const [records, setRecords] = useState(initialRecords);
  const [activeId, setActiveId] = useState(initialRecords[0]?.id ?? '');
  const [saving, setSaving] = useState(false);

  const current = records.find((r) => r.id === activeId) ?? records[0];

  const updateCurrent = (patch: Partial<PageSeoRecord>) => {
    if (!current) return;
    setRecords((prev) => prev.map((r) => (r.id === current.id ? { ...r, ...patch } : r)));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!current) return;
    setSaving(true);
    try {
      const res = await upsertPageSeoAction(current);
      if (!res.success) {
        toast.error(res.error || 'Failed to save SEO settings');
        return;
      }
      toast.success(`SEO updated for ${current.page_slug}`);
    } finally {
      setSaving(false);
    }
  };

  if (!current) {
    return <p className="text-sm text-[var(--text-secondary)]">No SEO pages found.</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">SEO Manager</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Configure meta titles, descriptions, Open Graph previews, canonical URLs, and indexing directives.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {records.map((rec) => (
          <Button
            key={rec.id}
            type="button"
            variant={rec.id === current.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveId(rec.id)}
          >
            {rec.page_name} ({rec.page_slug})
          </Button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <form onSubmit={handleSave} className="space-y-4 lg:col-span-7">
          <Card>
            <CardHeader><CardTitle className="text-base">{current.page_name} Metadata</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label>Meta Title ({current.meta_title.length}/60 recommended)</Label>
                <Input value={current.meta_title} onChange={(e) => updateCurrent({ meta_title: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Meta Description ({current.meta_description.length}/160 recommended)</Label>
                <Textarea rows={3} value={current.meta_description} onChange={(e) => updateCurrent({ meta_description: e.target.value })} />
              </div>
              <ArrayInput label="Keywords" values={current.keywords ?? []} onChange={(keywords) => updateCurrent({ keywords })} />
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Open Graph Title</Label>
                  <Input value={current.og_title ?? ''} onChange={(e) => updateCurrent({ og_title: e.target.value || null })} />
                </div>
                <div className="space-y-1.5">
                  <Label>Canonical URL Override</Label>
                  <Input value={current.canonical_url ?? ''} onChange={(e) => updateCurrent({ canonical_url: e.target.value || null })} />
                </div>
              </div>
              <ImageUploadField label="Custom OG Image" bucket="media" value={current.og_image_url} onChange={(url) => updateCurrent({ og_image_url: url })} />
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
                  <span>Allow Search Indexing</span>
                  <Switch checked={current.robots_index} onCheckedChange={(v) => updateCurrent({ robots_index: v })} />
                </label>
                <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
                  <span>Follow Links</span>
                  <Switch checked={current.robots_follow} onCheckedChange={(v) => updateCurrent({ robots_follow: v })} />
                </label>
              </div>
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save SEO Metadata
              </Button>
            </CardContent>
          </Card>
        </form>

        {/* Live Search Preview */}
        <Card className="h-fit lg:col-span-5">
          <CardHeader><CardTitle className="text-base">Google SERP Preview</CardTitle></CardHeader>
          <CardContent>
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-5 space-y-1.5">
              <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                mukteswarmondal.com{current.page_slug === '/' ? '' : current.page_slug}
              </p>
              <p className="text-lg font-medium text-blue-600 dark:text-blue-400 leading-snug">
                {current.meta_title}
              </p>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {current.meta_description}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
