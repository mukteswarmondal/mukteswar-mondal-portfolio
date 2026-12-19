'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Loader2, Pencil, Plus, Search } from 'lucide-react';
import { toast } from 'sonner';
import { deleteProjectAction, upsertProjectAction } from '@/actions/admin';
import { slugify } from '@/lib/utils/cn';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input, Textarea } from '@/components/ui/input';
import { Label, Switch } from '@/components/ui/form-controls';
import { ArrayInput } from '@/components/admin/array-input';
import { ConfirmDeleteButton } from '@/components/admin/confirm-button';
import { ImageUploadField } from '@/components/admin/image-upload-field';
import type { ProjectCategory, ProjectItem, ProjectStatus } from '@/types/database';

interface ProjectFormState {
  id?: string;
  category_id: string;
  title: string;
  slug: string;
  short_description: string;
  overview: string;
  business_challenges: string;
  proposed_solution: string;
  features: string[];
  development_process: string[];
  results_impact: string;
  project_duration: string;
  my_role: string;
  client_name: string;
  show_client_name: boolean;
  status: ProjectStatus;
  featured_image_url: string | null;
  live_url: string;
  github_url: string;
  is_private: boolean;
  is_featured: boolean;
  is_published: boolean;
  meta_title: string;
  meta_description: string;
  technologies: string[];
}

function emptyProject(defaultCatId: string): ProjectFormState {
  return {
    category_id: defaultCatId,
    title: '',
    slug: '',
    short_description: '',
    overview: '',
    business_challenges: '',
    proposed_solution: '',
    features: [],
    development_process: [],
    results_impact: '',
    project_duration: '',
    my_role: '',
    client_name: '',
    show_client_name: false,
    status: 'Draft',
    featured_image_url: null,
    live_url: '',
    github_url: '',
    is_private: false,
    is_featured: false,
    is_published: false,
    meta_title: '',
    meta_description: '',
    technologies: [],
  };
}

export function ProjectsEditor({
  initialProjects,
  categories,
}: {
  initialProjects: ProjectItem[];
  categories: ProjectCategory[];
}) {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(() => emptyProject(categories[0]?.id ?? ''));

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      (p.category?.name ?? '').toLowerCase().includes(search.toLowerCase())
  );

  const openEdit = (p: ProjectItem) => {
    setForm({
      id: p.id,
      category_id: p.category_id ?? categories[0]?.id ?? '',
      title: p.title,
      slug: p.slug,
      short_description: p.short_description,
      overview: p.overview ?? '',
      business_challenges: p.business_challenges ?? '',
      proposed_solution: p.proposed_solution ?? '',
      features: p.features ?? [],
      development_process: p.development_process ?? [],
      results_impact: p.results_impact ?? '',
      project_duration: p.project_duration ?? '',
      my_role: p.my_role ?? '',
      client_name: p.client_name ?? '',
      show_client_name: p.show_client_name,
      status: p.status,
      featured_image_url: p.featured_image_url,
      live_url: p.live_url ?? '',
      github_url: p.github_url ?? '',
      is_private: p.is_private,
      is_featured: p.is_featured,
      is_published: p.is_published,
      meta_title: p.meta_title ?? '',
      meta_description: p.meta_description ?? '',
      technologies: p.technologies?.map((t) => t.name) ?? [],
    });
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await upsertProjectAction({
        ...form,
        category_id: form.category_id || null,
      });
      if (!res.success || !res.data) {
        toast.error(res.error || 'Failed to save project');
        return;
      }
      const saved = res.data as ProjectItem;
      const cat = categories.find((c) => c.id === saved.category_id) ?? null;
      const enriched: ProjectItem = {
        ...saved,
        category: cat,
        technologies: form.technologies.map((name, i) => ({
          id: `${saved.id}-t-${i}`,
          project_id: saved.id,
          name,
          icon_name: null,
          display_order: i + 1,
          created_at: saved.created_at,
          updated_at: saved.updated_at,
        })),
      };
      setProjects((prev) =>
        form.id ? prev.map((p) => (p.id === saved.id ? enriched : p)) : [enriched, ...prev]
      );
      setOpen(false);
      toast.success(form.id ? 'Project updated' : 'Project created');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Projects Portfolio CMS</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Review draft projects, upload screenshots, control privacy, and publish verified case studies.
          </p>
        </div>
        <Button
          onClick={() => {
            setForm(emptyProject(categories[0]?.id ?? ''));
            setOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
        <Input
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="divide-y divide-[var(--border-color)]">
            {filtered.map((proj) => (
              <div key={proj.id} className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-heading text-base font-semibold">{proj.title}</p>
                    <Badge variant={proj.is_published ? 'success' : 'warning'}>
                      {proj.is_published ? 'Published' : 'Draft / Hidden'}
                    </Badge>
                    {proj.is_featured ? <Badge>Featured</Badge> : null}
                    {proj.category ? <Badge variant="secondary">{proj.category.name}</Badge> : null}
                  </div>
                  <p className="truncate text-xs text-[var(--text-secondary)]">
                    {proj.short_description}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {proj.is_published ? (
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/projects/${proj.slug}`} target="_blank">
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  ) : null}
                  <Button variant="outline" size="sm" onClick={() => openEdit(proj)}>
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </Button>
                  <ConfirmDeleteButton
                    onConfirm={async () => {
                      await deleteProjectAction(proj.id);
                      setProjects(projects.filter((p) => p.id !== proj.id));
                      toast.success('Project deleted');
                    }}
                  />
                </div>
              </div>
            ))}
            {filtered.length === 0 ? (
              <p className="p-8 text-center text-sm text-[var(--text-secondary)]">No projects found.</p>
            ) : null}
          </div>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{form.id ? 'Edit Project' : 'Create Project'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Project Title *</Label>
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
                <Label>URL Slug *</Label>
                <Input
                  required
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })}
                />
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
                <Label>Project Status</Label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as ProjectStatus })}
                  className="flex h-10 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 text-sm"
                >
                  {['Draft', 'In Progress', 'Completed', 'Private', 'Archived'].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Short Description *</Label>
              <Textarea rows={2} required value={form.short_description} onChange={(e) => setForm({ ...form, short_description: e.target.value })} />
            </div>

            <div className="space-y-1.5">
              <Label>Detailed Overview</Label>
              <Textarea rows={3} value={form.overview} onChange={(e) => setForm({ ...form, overview: e.target.value })} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Business Challenges</Label>
                <Textarea rows={3} value={form.business_challenges} onChange={(e) => setForm({ ...form, business_challenges: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Proposed Solution</Label>
                <Textarea rows={3} value={form.proposed_solution} onChange={(e) => setForm({ ...form, proposed_solution: e.target.value })} />
              </div>
            </div>

            <ImageUploadField
              label="Featured Banner Image"
              bucket="project-images"
              value={form.featured_image_url}
              onChange={(url) => setForm({ ...form, featured_image_url: url })}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Live Preview URL</Label>
                <Input value={form.live_url} onChange={(e) => setForm({ ...form, live_url: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>GitHub URL (hidden when Private)</Label>
                <Input value={form.github_url} onChange={(e) => setForm({ ...form, github_url: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>My Role</Label>
                <Input value={form.my_role} onChange={(e) => setForm({ ...form, my_role: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Project Duration</Label>
                <Input value={form.project_duration} onChange={(e) => setForm({ ...form, project_duration: e.target.value })} />
              </div>
            </div>

            <ArrayInput label="Technologies" values={form.technologies} onChange={(technologies) => setForm({ ...form, technologies })} />
            <ArrayInput label="Key Features" values={form.features} onChange={(features) => setForm({ ...form, features })} />
            <ArrayInput label="Development Process Steps" values={form.development_process} onChange={(development_process) => setForm({ ...form, development_process })} />

            <div className="grid gap-3 sm:grid-cols-3">
              <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
                <span>Published Publicly</span>
                <Switch checked={form.is_published} onCheckedChange={(v) => setForm({ ...form, is_published: v })} />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
                <span>Featured on Home</span>
                <Switch checked={form.is_featured} onCheckedChange={(v) => setForm({ ...form, is_featured: v })} />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
                <span>Private Source</span>
                <Switch checked={form.is_private} onCheckedChange={(v) => setForm({ ...form, is_private: v })} />
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Save Project
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
