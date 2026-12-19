'use client';

import { useState } from 'react';
import { Loader2, Pencil, Plus, Search } from 'lucide-react';
import { toast } from 'sonner';
import { deleteSkillAction, upsertSkillAction } from '@/actions/admin';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label, Switch } from '@/components/ui/form-controls';
import { ConfirmDeleteButton } from '@/components/admin/confirm-button';
import type { SkillCategory, SkillItem } from '@/types/database';

export function SkillsEditor({
  initialSkills,
  categories,
}: {
  initialSkills: SkillItem[];
  categories: SkillCategory[];
}) {
  const [skills, setSkills] = useState(initialSkills);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    id: undefined as string | undefined,
    category_id: categories[0]?.id ?? '',
    name: '',
    icon_name: 'Code2',
    experience_level: 'Core' as 'Core' | 'Advanced' | 'Intermediate' | 'Familiar',
    proficiency_percent: null as number | null,
    show_proficiency: false,
    is_featured: false,
    is_published: true,
  });

  const filtered = skills.filter((s) => {
    const matchesQ = s.name.toLowerCase().includes(search.toLowerCase());
    const matchesCat = catFilter === 'all' || s.category_id === catFilter;
    return matchesQ && matchesCat;
  });

  const openEdit = (item?: SkillItem) => {
    setForm({
      id: item?.id,
      category_id: item?.category_id ?? categories[0]?.id ?? '',
      name: item?.name ?? '',
      icon_name: item?.icon_name ?? 'Code2',
      experience_level: item?.experience_level ?? 'Core',
      proficiency_percent: item?.proficiency_percent ?? null,
      show_proficiency: item?.show_proficiency ?? false,
      is_featured: item?.is_featured ?? false,
      is_published: item?.is_published ?? true,
    });
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await upsertSkillAction(form);
      if (!res.success || !res.data) {
        toast.error(res.error || 'Failed to save skill');
        return;
      }
      const saved = res.data as SkillItem;
      setSkills((prev) => (form.id ? prev.map((x) => (x.id === saved.id ? saved : x)) : [...prev, saved]));
      setOpen(false);
      toast.success('Skill saved');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Technical Skills</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Select verified skills, categories, visibility, and optional proficiency metrics.
          </p>
        </div>
        <Button onClick={() => openEdit()}>
          <Plus className="h-4 w-4" /> Add Skill
        </Button>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <Input placeholder="Search skills..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="h-10 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] px-3 text-xs"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <Card>
        <CardContent className="p-0 divide-y divide-[var(--border-color)]">
          {filtered.map((skill) => {
            const catName = categories.find((c) => c.id === skill.category_id)?.name ?? '';
            return (
              <div key={skill.id} className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-heading text-sm font-semibold">{skill.name}</span>
                  <Badge variant="secondary">{catName}</Badge>
                  {skill.experience_level ? <Badge variant="outline">{skill.experience_level}</Badge> : null}
                  {!skill.is_published ? <Badge variant="warning">Hidden</Badge> : null}
                  {skill.is_featured ? <Badge>Featured</Badge> : null}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => openEdit(skill)}>
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </Button>
                  <ConfirmDeleteButton
                    onConfirm={async () => {
                      await deleteSkillAction(skill.id);
                      setSkills(skills.filter((x) => x.id !== skill.id));
                      toast.success('Skill deleted');
                    }}
                  />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{form.id ? 'Edit Skill' : 'Add Skill'}</DialogTitle></DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Skill Name *</Label>
              <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Category</Label>
                <select
                  value={form.category_id}
                  onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                  className="flex h-10 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 text-sm"
                >
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label>Experience Level</Label>
                <select
                  value={form.experience_level}
                  onChange={(e) => setForm({ ...form, experience_level: e.target.value as typeof form.experience_level })}
                  className="flex h-10 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 text-sm"
                >
                  {['Core', 'Advanced', 'Intermediate', 'Familiar'].map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Lucide Icon Name</Label>
                <Input value={form.icon_name} onChange={(e) => setForm({ ...form, icon_name: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Optional Proficiency (%)</Label>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={form.proficiency_percent ?? ''}
                  onChange={(e) => setForm({ ...form, proficiency_percent: e.target.value ? Number(e.target.value) : null })}
                />
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
                <span>Published</span>
                <Switch checked={form.is_published} onCheckedChange={(v) => setForm({ ...form, is_published: v })} />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
                <span>Featured</span>
                <Switch checked={form.is_featured} onCheckedChange={(v) => setForm({ ...form, is_featured: v })} />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
                <span>Show % Bar</span>
                <Switch checked={form.show_proficiency} onCheckedChange={(v) => setForm({ ...form, show_proficiency: v })} />
              </label>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={saving}>{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Save</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
