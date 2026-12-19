'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Loader2, Pencil, Plus, Search } from 'lucide-react';
import { toast } from 'sonner';
import { deleteBlogPostAction, upsertBlogPostAction } from '@/actions/admin';
import { formatReadableDate, slugify } from '@/lib/utils/cn';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input, Textarea } from '@/components/ui/input';
import { Label, Switch } from '@/components/ui/form-controls';
import { ArrayInput } from '@/components/admin/array-input';
import { ConfirmDeleteButton } from '@/components/admin/confirm-button';
import { ImageUploadField } from '@/components/admin/image-upload-field';
import { RichTextEditor } from '@/components/admin/rich-text-editor';
import type { BlogCategory, BlogPost, BlogStatus } from '@/types/database';

interface BlogFormState {
  id?: string;
  category_id: string;
  title: string;
  slug: string;
  excerpt: string;
  content_html: string;
  cover_image_url: string | null;
  cover_image_alt: string;
  author_name: string;
  status: BlogStatus;
  scheduled_for: string;
  is_featured: boolean;
  meta_title: string;
  meta_description: string;
  tags: string[];
}

export function BlogEditor({
  initialPosts,
  categories,
}: {
  initialPosts: BlogPost[];
  categories: BlogCategory[];
}) {
  const [posts, setPosts] = useState(initialPosts);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<BlogFormState>({
    category_id: categories[0]?.id ?? '',
    title: '',
    slug: '',
    excerpt: '',
    content_html: '<p>Start writing your article...</p>',
    cover_image_url: null,
    cover_image_alt: '',
    author_name: 'Mukteswar Mondal',
    status: 'draft',
    scheduled_for: '',
    is_featured: false,
    meta_title: '',
    meta_description: '',
    tags: [],
  });

  const filtered = posts.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const openNew = () => {
    setForm({
      category_id: categories[0]?.id ?? '',
      title: '',
      slug: '',
      excerpt: '',
      content_html: '<p>Write your technical article here...</p>',
      cover_image_url: null,
      cover_image_alt: '',
      author_name: 'Mukteswar Mondal',
      status: 'draft',
      scheduled_for: '',
      is_featured: false,
      meta_title: '',
      meta_description: '',
      tags: [],
    });
    setOpen(true);
  };

  const openEdit = (post: BlogPost) => {
    setForm({
      id: post.id,
      category_id: post.category_id ?? categories[0]?.id ?? '',
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt ?? '',
      content_html: post.content_html,
      cover_image_url: post.cover_image_url,
      cover_image_alt: post.cover_image_alt ?? '',
      author_name: post.author_name,
      status: post.status,
      scheduled_for: post.scheduled_for ? post.scheduled_for.slice(0, 16) : '',
      is_featured: post.is_featured,
      meta_title: post.meta_title ?? '',
      meta_description: post.meta_description ?? '',
      tags: post.tags?.map((t) => t.name) ?? [],
    });
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await upsertBlogPostAction({
        ...form,
        category_id: form.category_id || null,
        scheduled_for: form.scheduled_for ? new Date(form.scheduled_for).toISOString() : null,
      });
      if (!res.success || !res.data) {
        toast.error(res.error || 'Failed to save blog post');
        return;
      }
      const saved = res.data as BlogPost;
      const cat = categories.find((c) => c.id === saved.category_id) ?? null;
      const enriched: BlogPost = { ...saved, category: cat };
      setPosts((prev) =>
        form.id ? prev.map((p) => (p.id === saved.id ? enriched : p)) : [enriched, ...prev]
      );
      setOpen(false);
      toast.success('Blog article saved');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Blog CMS</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Author articles with sanitized rich text, syntax-highlighted code blocks, tags, and scheduled publishing.
          </p>
        </div>
        <Button onClick={openNew}>
          <Plus className="h-4 w-4" />
          Write Article
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <Input
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 text-xs"
        >
          <option value="all">All Statuses</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="scheduled">Scheduled</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="divide-y divide-[var(--border-color)]">
            {filtered.map((post) => (
              <div key={post.id} className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-heading text-base font-semibold">{post.title}</p>
                    <Badge variant={post.status === 'published' ? 'success' : 'secondary'}>
                      {post.status}
                    </Badge>
                    {post.is_featured ? <Badge>Featured</Badge> : null}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {post.category?.name || 'Uncategorized'} · {post.reading_time_minutes} min read · Updated{' '}
                    {formatReadableDate(post.updated_at)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {post.status === 'published' ? (
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/blog/${post.slug}`} target="_blank">
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  ) : null}
                  <Button variant="outline" size="sm" onClick={() => openEdit(post)}>
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </Button>
                  <ConfirmDeleteButton
                    onConfirm={async () => {
                      await deleteBlogPostAction(post.id);
                      setPosts(posts.filter((p) => p.id !== post.id));
                      toast.success('Article deleted');
                    }}
                  />
                </div>
              </div>
            ))}
            {filtered.length === 0 ? (
              <p className="p-10 text-center text-sm text-[var(--text-secondary)]">
                No blog articles found. Click &ldquo;Write Article&rdquo; to create your first post.
              </p>
            ) : null}
          </div>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{form.id ? 'Edit Article' : 'New Blog Article'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Article Title *</Label>
                <Input
                  required
                  value={form.title}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      title: e.target.value,
                      slug: form.id ? form.slug : slugify(e.target.value),
                    })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Slug *</Label>
                <Input required value={form.slug} onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })} />
              </div>
              <div className="space-y-1.5">
                <Label>Category</Label>
                <select
                  value={form.category_id}
                  onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                  className="flex h-10 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label>Publication Status</Label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as BlogStatus })}
                  className="flex h-10 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 text-sm"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>

            {form.status === 'scheduled' ? (
              <div className="space-y-1.5">
                <Label>Schedule Publish Date &amp; Time</Label>
                <Input
                  type="datetime-local"
                  value={form.scheduled_for}
                  onChange={(e) => setForm({ ...form, scheduled_for: e.target.value })}
                />
              </div>
            ) : null}

            <div className="space-y-1.5">
              <Label>Excerpt</Label>
              <Textarea rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
            </div>

            <ImageUploadField
              label="Cover Image"
              bucket="blog-images"
              value={form.cover_image_url}
              onChange={(url) => setForm({ ...form, cover_image_url: url })}
            />

            <div className="space-y-1.5">
              <Label>Article Content (Rich Text Editor)</Label>
              <RichTextEditor
                value={form.content_html}
                onChange={(content_html) => setForm({ ...form, content_html })}
              />
            </div>

            <ArrayInput label="Tags" values={form.tags} onChange={(tags) => setForm({ ...form, tags })} />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>SEO Meta Title</Label>
                <Input value={form.meta_title} onChange={(e) => setForm({ ...form, meta_title: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>SEO Meta Description</Label>
                <Input value={form.meta_description} onChange={(e) => setForm({ ...form, meta_description: e.target.value })} />
              </div>
            </div>

            <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
              <span>Feature on Blog &amp; Homepage</span>
              <Switch checked={form.is_featured} onCheckedChange={(v) => setForm({ ...form, is_featured: v })} />
            </label>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Save Article
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
