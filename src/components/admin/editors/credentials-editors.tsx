'use client';

import { useState } from 'react';
import { Loader2, Pencil, Plus } from 'lucide-react';
import { toast } from 'sonner';
import {
  deleteAchievementAction,
  deleteCertificationAction,
  deleteEducationAction,
  deleteExperienceAction,
  deleteTestimonialAction,
  upsertAchievementAction,
  upsertCertificationAction,
  upsertEducationAction,
  upsertExperienceAction,
  upsertTestimonialAction,
} from '@/actions/admin';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input, Textarea } from '@/components/ui/input';
import { Label, Switch } from '@/components/ui/form-controls';
import { ArrayInput } from '@/components/admin/array-input';
import { ConfirmDeleteButton } from '@/components/admin/confirm-button';
import { ImageUploadField } from '@/components/admin/image-upload-field';
import { formatDateRange, formatReadableDate } from '@/lib/utils/cn';
import type {
  AchievementItem,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  TestimonialItem,
} from '@/types/database';

/* ---------------- 1. EXPERIENCE ---------------- */
export function ExperienceEditor({ initial }: { initial: ExperienceItem[] }) {
  const [items, setItems] = useState(initial);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    id: '' as string | undefined,
    company_name: '',
    company_logo_url: null as string | null,
    company_website: '',
    designation: '',
    employment_type: 'Full-Time' as ExperienceItem['employment_type'],
    location: '',
    start_date: '',
    end_date: '',
    is_current: false,
    summary: '',
    responsibilities: [] as string[],
    achievements: [] as string[],
    technologies: [] as string[],
    is_published: false,
  });

  const openNew = () => {
    setForm({
      id: undefined,
      company_name: '',
      company_logo_url: null,
      company_website: '',
      designation: '',
      employment_type: 'Full-Time',
      location: '',
      start_date: '',
      end_date: '',
      is_current: false,
      summary: '',
      responsibilities: [],
      achievements: [],
      technologies: [],
      is_published: false,
    });
    setOpen(true);
  };

  const openEdit = (item: ExperienceItem) => {
    setForm({
      id: item.id,
      company_name: item.company_name,
      company_logo_url: item.company_logo_url,
      company_website: item.company_website ?? '',
      designation: item.designation,
      employment_type: item.employment_type,
      location: item.location ?? '',
      start_date: item.start_date,
      end_date: item.end_date ?? '',
      is_current: item.is_current,
      summary: item.summary ?? '',
      responsibilities: item.responsibilities ?? [],
      achievements: item.achievements ?? [],
      technologies: item.technologies ?? [],
      is_published: item.is_published,
    });
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await upsertExperienceAction(form);
      if (!res.success || !res.data) {
        toast.error(res.error || 'Save failed');
        return;
      }
      const saved = res.data as ExperienceItem;
      setItems((prev) => (form.id ? prev.map((x) => (x.id === saved.id ? saved : x)) : [saved, ...prev]));
      setOpen(false);
      toast.success('Experience saved');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Professional Experience</h1>
          <p className="text-sm text-[var(--text-secondary)]">Add verified roles and employment history.</p>
        </div>
        <Button onClick={openNew}>
          <Plus className="h-4 w-4" /> Add Experience
        </Button>
      </div>

      <Card>
        <CardContent className="p-0 divide-y divide-[var(--border-color)]">
          {items.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-heading text-base font-semibold">{item.designation}</p>
                  <Badge variant={item.is_published ? 'success' : 'secondary'}>
                    {item.is_published ? 'Published' : 'Hidden'}
                  </Badge>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {item.company_name} · {formatDateRange(item.start_date, item.end_date, item.is_current)}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => openEdit(item)}>
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </Button>
                <ConfirmDeleteButton
                  onConfirm={async () => {
                    await deleteExperienceAction(item.id);
                    setItems(items.filter((x) => x.id !== item.id));
                    toast.success('Experience deleted');
                  }}
                />
              </div>
            </div>
          ))}
          {items.length === 0 ? (
            <p className="p-8 text-center text-sm text-[var(--text-secondary)]">No experience records yet.</p>
          ) : null}
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{form.id ? 'Edit Experience' : 'Add Experience'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Company Name *</Label>
                <Input required value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Job Designation *</Label>
                <Input required value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Employment Type</Label>
                <select
                  value={form.employment_type}
                  onChange={(e) =>
                    setForm({ ...form, employment_type: e.target.value as ExperienceItem['employment_type'] })
                  }
                  className="flex h-10 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 text-sm"
                >
                  {['Full-Time', 'Part-Time', 'Contract', 'Freelance', 'Internship', 'Entrepreneurship'].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label>Location</Label>
                <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Start Date *</Label>
                <Input type="date" required value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>End Date</Label>
                <Input type="date" disabled={form.is_current} value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} />
              </div>
            </div>
            <label className="flex items-center gap-2 text-xs">
              <Switch checked={form.is_current} onCheckedChange={(v) => setForm({ ...form, is_current: v })} />
              <span>Currently working here</span>
            </label>
            <ImageUploadField
              label="Company Logo"
              bucket="company-logos"
              value={form.company_logo_url}
              onChange={(url) => setForm({ ...form, company_logo_url: url })}
            />
            <div className="space-y-1.5">
              <Label>Summary</Label>
              <Textarea rows={2} value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} />
            </div>
            <ArrayInput label="Responsibilities" values={form.responsibilities} onChange={(responsibilities) => setForm({ ...form, responsibilities })} />
            <ArrayInput label="Key Achievements" values={form.achievements} onChange={(achievements) => setForm({ ...form, achievements })} />
            <ArrayInput label="Technologies" values={form.technologies} onChange={(technologies) => setForm({ ...form, technologies })} />
            <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
              <span>Publish Publicly</span>
              <Switch checked={form.is_published} onCheckedChange={(v) => setForm({ ...form, is_published: v })} />
            </label>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Save
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ---------------- 2. EDUCATION ---------------- */
export function EducationEditor({ initial }: { initial: EducationItem[] }) {
  const [items, setItems] = useState(initial);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    id: undefined as string | undefined,
    institution_name: '',
    degree: '',
    field_of_study: '',
    location: '',
    start_date: '',
    end_date: '',
    is_current: false,
    grade: '',
    description: '',
    is_published: false,
  });

  const openEdit = (item?: EducationItem) => {
    setForm({
      id: item?.id,
      institution_name: item?.institution_name ?? '',
      degree: item?.degree ?? '',
      field_of_study: item?.field_of_study ?? '',
      location: item?.location ?? '',
      start_date: item?.start_date ?? '',
      end_date: item?.end_date ?? '',
      is_current: item?.is_current ?? false,
      grade: item?.grade ?? '',
      description: item?.description ?? '',
      is_published: item?.is_published ?? false,
    });
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await upsertEducationAction(form);
      if (!res.success || !res.data) {
        toast.error(res.error || 'Failed to save');
        return;
      }
      const saved = res.data as EducationItem;
      setItems((prev) => (form.id ? prev.map((x) => (x.id === saved.id ? saved : x)) : [saved, ...prev]));
      setOpen(false);
      toast.success('Education saved');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Education</h1>
          <p className="text-sm text-[var(--text-secondary)]">Manage degrees and academic credentials.</p>
        </div>
        <Button onClick={() => openEdit()}>
          <Plus className="h-4 w-4" /> Add Education
        </Button>
      </div>
      <Card>
        <CardContent className="p-0 divide-y divide-[var(--border-color)]">
          {items.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-heading text-base font-semibold">{item.degree}</p>
                  <Badge variant={item.is_published ? 'success' : 'secondary'}>
                    {item.is_published ? 'Published' : 'Hidden'}
                  </Badge>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">{item.institution_name}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => openEdit(item)}>
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </Button>
                <ConfirmDeleteButton
                  onConfirm={async () => {
                    await deleteEducationAction(item.id);
                    setItems(items.filter((x) => x.id !== item.id));
                    toast.success('Education deleted');
                  }}
                />
              </div>
            </div>
          ))}
          {items.length === 0 ? (
            <p className="p-8 text-center text-sm text-[var(--text-secondary)]">No education records yet.</p>
          ) : null}
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{form.id ? 'Edit Education' : 'Add Education'}</DialogTitle></DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5"><Label>Institution *</Label><Input required value={form.institution_name} onChange={(e) => setForm({ ...form, institution_name: e.target.value })} /></div>
            <div className="space-y-1.5"><Label>Degree *</Label><Input required value={form.degree} onChange={(e) => setForm({ ...form, degree: e.target.value })} /></div>
            <div className="space-y-1.5"><Label>Field of Study</Label><Input value={form.field_of_study} onChange={(e) => setForm({ ...form, field_of_study: e.target.value })} /></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5"><Label>Start Date</Label><Input type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} /></div>
              <div className="space-y-1.5"><Label>End Date</Label><Input type="date" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} /></div>
            </div>
            <div className="space-y-1.5"><Label>Grade / Score</Label><Input value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} /></div>
            <div className="space-y-1.5"><Label>Description</Label><Textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
              <span>Publish Publicly</span>
              <Switch checked={form.is_published} onCheckedChange={(v) => setForm({ ...form, is_published: v })} />
            </label>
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

/* ---------------- 3. CERTIFICATIONS ---------------- */
export function CertificationsEditor({ initial }: { initial: CertificationItem[] }) {
  const [items, setItems] = useState(initial);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    id: undefined as string | undefined,
    title: '',
    issuing_organization: '',
    issue_date: '',
    credential_id: '',
    credential_url: '',
    certificate_file_path: null as string | null,
    is_published: false,
  });

  const openEdit = (item?: CertificationItem) => {
    setForm({
      id: item?.id,
      title: item?.title ?? '',
      issuing_organization: item?.issuing_organization ?? '',
      issue_date: item?.issue_date ?? '',
      credential_id: item?.credential_id ?? '',
      credential_url: item?.credential_url ?? '',
      certificate_file_path: item?.certificate_file_path ?? null,
      is_published: item?.is_published ?? false,
    });
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await upsertCertificationAction(form);
      if (!res.success || !res.data) {
        toast.error(res.error || 'Save failed');
        return;
      }
      const saved = res.data as CertificationItem;
      setItems((prev) => (form.id ? prev.map((x) => (x.id === saved.id ? saved : x)) : [saved, ...prev]));
      setOpen(false);
      toast.success('Certification saved');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Certifications</h1>
          <p className="text-sm text-[var(--text-secondary)]">Upload verified certificates and credential URLs.</p>
        </div>
        <Button onClick={() => openEdit()}><Plus className="h-4 w-4" /> Add Certification</Button>
      </div>
      <Card>
        <CardContent className="p-0 divide-y divide-[var(--border-color)]">
          {items.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-heading text-base font-semibold">{item.title}</p>
                  <Badge variant={item.is_published ? 'success' : 'secondary'}>{item.is_published ? 'Published' : 'Hidden'}</Badge>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">{item.issuing_organization}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => openEdit(item)}><Pencil className="h-3.5 w-3.5" /> Edit</Button>
                <ConfirmDeleteButton onConfirm={async () => { await deleteCertificationAction(item.id); setItems(items.filter((x) => x.id !== item.id)); toast.success('Deleted'); }} />
              </div>
            </div>
          ))}
          {items.length === 0 ? <p className="p-8 text-center text-sm text-[var(--text-secondary)]">No certifications yet.</p> : null}
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{form.id ? 'Edit Certification' : 'Add Certification'}</DialogTitle></DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5"><Label>Certification Title *</Label><Input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            <div className="space-y-1.5"><Label>Issuing Organization *</Label><Input required value={form.issuing_organization} onChange={(e) => setForm({ ...form, issuing_organization: e.target.value })} /></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5"><Label>Issue Date</Label><Input type="date" value={form.issue_date} onChange={(e) => setForm({ ...form, issue_date: e.target.value })} /></div>
              <div className="space-y-1.5"><Label>Credential ID</Label><Input value={form.credential_id} onChange={(e) => setForm({ ...form, credential_id: e.target.value })} /></div>
            </div>
            <div className="space-y-1.5"><Label>Verification URL</Label><Input value={form.credential_url} onChange={(e) => setForm({ ...form, credential_url: e.target.value })} /></div>
            <ImageUploadField label="Private Certificate File (PDF/Image)" bucket="certificates" accept="application/pdf,image/*" isPdf value={form.certificate_file_path} onChange={(url, meta) => setForm({ ...form, certificate_file_path: meta?.filePath ?? url })} />
            <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
              <span>Publish Publicly</span>
              <Switch checked={form.is_published} onCheckedChange={(v) => setForm({ ...form, is_published: v })} />
            </label>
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

/* ---------------- 4. ACHIEVEMENTS ---------------- */
export function AchievementsEditor({ initial }: { initial: AchievementItem[] }) {
  const [items, setItems] = useState(initial);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    id: undefined as string | undefined,
    title: '',
    issuer: '',
    achieved_date: '',
    category: '',
    description: '',
    url: '',
    is_published: false,
  });

  const openEdit = (item?: AchievementItem) => {
    setForm({
      id: item?.id,
      title: item?.title ?? '',
      issuer: item?.issuer ?? '',
      achieved_date: item?.achieved_date ?? '',
      category: item?.category ?? '',
      description: item?.description ?? '',
      url: item?.url ?? '',
      is_published: item?.is_published ?? false,
    });
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await upsertAchievementAction(form);
      if (!res.success || !res.data) {
        toast.error(res.error || 'Save failed');
        return;
      }
      const saved = res.data as AchievementItem;
      setItems((prev) => (form.id ? prev.map((x) => (x.id === saved.id ? saved : x)) : [saved, ...prev]));
      setOpen(false);
      toast.success('Achievement saved');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Awards &amp; Achievements</h1>
          <p className="text-sm text-[var(--text-secondary)]">Publish verified awards and recognitions.</p>
        </div>
        <Button onClick={() => openEdit()}><Plus className="h-4 w-4" /> Add Achievement</Button>
      </div>
      <Card>
        <CardContent className="p-0 divide-y divide-[var(--border-color)]">
          {items.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-heading text-base font-semibold">{item.title}</p>
                  <Badge variant={item.is_published ? 'success' : 'secondary'}>{item.is_published ? 'Published' : 'Hidden'}</Badge>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">{item.issuer || '—'} {item.achieved_date ? `· ${formatReadableDate(item.achieved_date)}` : ''}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => openEdit(item)}><Pencil className="h-3.5 w-3.5" /> Edit</Button>
                <ConfirmDeleteButton onConfirm={async () => { await deleteAchievementAction(item.id); setItems(items.filter((x) => x.id !== item.id)); toast.success('Deleted'); }} />
              </div>
            </div>
          ))}
          {items.length === 0 ? <p className="p-8 text-center text-sm text-[var(--text-secondary)]">No achievements yet.</p> : null}
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{form.id ? 'Edit Achievement' : 'Add Achievement'}</DialogTitle></DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5"><Label>Title *</Label><Input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5"><Label>Issuer</Label><Input value={form.issuer} onChange={(e) => setForm({ ...form, issuer: e.target.value })} /></div>
              <div className="space-y-1.5"><Label>Date</Label><Input type="date" value={form.achieved_date} onChange={(e) => setForm({ ...form, achieved_date: e.target.value })} /></div>
            </div>
            <div className="space-y-1.5"><Label>Description</Label><Textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
              <span>Publish Publicly</span>
              <Switch checked={form.is_published} onCheckedChange={(v) => setForm({ ...form, is_published: v })} />
            </label>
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

/* ---------------- 5. TESTIMONIALS ---------------- */
export function TestimonialsEditor({
  initial,
  projects,
}: {
  initial: TestimonialItem[];
  projects: Array<{ id: string; title: string }>;
}) {
  const [items, setItems] = useState(initial);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    id: undefined as string | undefined,
    client_name: '',
    client_photo_url: null as string | null,
    company_name: '',
    designation: '',
    review: '',
    rating: 5,
    project_id: '',
    is_approved: false,
  });

  const openEdit = (item?: TestimonialItem) => {
    setForm({
      id: item?.id,
      client_name: item?.client_name ?? '',
      client_photo_url: item?.client_photo_url ?? null,
      company_name: item?.company_name ?? '',
      designation: item?.designation ?? '',
      review: item?.review ?? '',
      rating: item?.rating ?? 5,
      project_id: item?.project_id ?? '',
      is_approved: item?.is_approved ?? false,
    });
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await upsertTestimonialAction({
        ...form,
        project_id: form.project_id || null,
      });
      if (!res.success || !res.data) {
        toast.error(res.error || 'Save failed');
        return;
      }
      const saved = res.data as TestimonialItem;
      setItems((prev) => (form.id ? prev.map((x) => (x.id === saved.id ? saved : x)) : [saved, ...prev]));
      setOpen(false);
      toast.success('Testimonial saved');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Client Testimonials</h1>
          <p className="text-sm text-[var(--text-secondary)]">Only approved testimonials appear on the homepage slider.</p>
        </div>
        <Button onClick={() => openEdit()}><Plus className="h-4 w-4" /> Add Testimonial</Button>
      </div>

      <Card>
        <CardContent className="p-0 divide-y divide-[var(--border-color)]">
          {items.map((item) => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-heading text-base font-semibold">{item.client_name}</p>
                  <Badge variant={item.is_approved ? 'success' : 'warning'}>{item.is_approved ? 'Approved' : 'Pending'}</Badge>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">{[item.designation, item.company_name].filter(Boolean).join(' · ')}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => openEdit(item)}><Pencil className="h-3.5 w-3.5" /> Edit</Button>
                <ConfirmDeleteButton onConfirm={async () => { await deleteTestimonialAction(item.id); setItems(items.filter((x) => x.id !== item.id)); toast.success('Deleted'); }} />
              </div>
            </div>
          ))}
          {items.length === 0 ? <p className="p-8 text-center text-sm text-[var(--text-secondary)]">No testimonials added yet.</p> : null}
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{form.id ? 'Edit Testimonial' : 'Add Testimonial'}</DialogTitle></DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5"><Label>Client Name *</Label><Input required value={form.client_name} onChange={(e) => setForm({ ...form, client_name: e.target.value })} /></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5"><Label>Designation</Label><Input value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} /></div>
              <div className="space-y-1.5"><Label>Company</Label><Input value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} /></div>
            </div>
            <ImageUploadField label="Client Photo" bucket="profile-images" value={form.client_photo_url} onChange={(url) => setForm({ ...form, client_photo_url: url })} />
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Rating (1-5)</Label>
                <Input type="number" min={1} max={5} value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })} />
              </div>
              <div className="space-y-1.5">
                <Label>Associated Project</Label>
                <select value={form.project_id} onChange={(e) => setForm({ ...form, project_id: e.target.value })} className="flex h-10 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 text-sm">
                  <option value="">None</option>
                  {projects.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                </select>
              </div>
            </div>
            <div className="space-y-1.5"><Label>Review *</Label><Textarea rows={3} required value={form.review} onChange={(e) => setForm({ ...form, review: e.target.value })} /></div>
            <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
              <span>Approved for Public Display</span>
              <Switch checked={form.is_approved} onCheckedChange={(v) => setForm({ ...form, is_approved: v })} />
            </label>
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
