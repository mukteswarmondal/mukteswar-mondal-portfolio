'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Loader2, Pencil, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { deleteServiceAction, upsertServiceAction } from '@/actions/admin';
import { slugify } from '@/lib/utils/cn';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input, Textarea } from '@/components/ui/input';
import { Label, Switch } from '@/components/ui/form-controls';
import { ArrayInput } from '@/components/admin/array-input';
import { ConfirmDeleteButton } from '@/components/admin/confirm-button';
import type { ServiceItem } from '@/types/database';

interface ServiceFormState {
  id?: string;
  title: string;
  slug: string;
  icon_name: string;
  short_description: string;
  detailed_description: string;
  benefits: string[];
  technologies: string[];
  starting_price: string;
  show_price: boolean;
  is_featured: boolean;
  is_enabled: boolean;
  features: Array<{ title: string; description: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

const EMPTY_SERVICE: ServiceFormState = {
  title: '',
  slug: '',
  icon_name: 'Layers',
  short_description: '',
  detailed_description: '',
  benefits: [],
  technologies: [],
  starting_price: '',
  show_price: false,
  is_featured: false,
  is_enabled: true,
  features: [],
  faqs: [],
};

export function ServicesEditor({ initialServices }: { initialServices: ServiceItem[] }) {
  const [services, setServices] = useState(initialServices);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<ServiceFormState>(EMPTY_SERVICE);

  const openEdit = (s: ServiceItem) => {
    setForm({
      id: s.id,
      title: s.title,
      slug: s.slug,
      icon_name: s.icon_name,
      short_description: s.short_description,
      detailed_description: s.detailed_description ?? '',
      benefits: s.benefits ?? [],
      technologies: s.technologies ?? [],
      starting_price: s.starting_price ?? '',
      show_price: s.show_price,
      is_featured: s.is_featured,
      is_enabled: s.is_enabled,
      features: (s.features ?? []).map((f) => ({ title: f.title, description: f.description ?? '' })),
      faqs: (s.faqs ?? []).map((q) => ({ question: q.question, answer: q.answer })),
    });
    setOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await upsertServiceAction(form);
      if (!res.success || !res.data) {
        toast.error(res.error || 'Failed to save service');
        return;
      }
      const saved = res.data as ServiceItem;
      setServices((prev) => (form.id ? prev.map((s) => (s.id === saved.id ? saved : s)) : [...prev, saved]));
      setOpen(false);
      toast.success('Service saved');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Professional Services CMS</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Enable or disable individual service pages, manage FAQs, and optionally configure starting prices.
          </p>
        </div>
        <Button
          onClick={() => {
            setForm(EMPTY_SERVICE);
            setOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          New Service
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="divide-y divide-[var(--border-color)]">
            {services.map((srv) => (
              <div key={srv.id} className="flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-heading text-base font-semibold">{srv.title}</p>
                    <Badge variant={srv.is_enabled ? 'success' : 'secondary'}>
                      {srv.is_enabled ? 'Enabled' : 'Disabled'}
                    </Badge>
                    {srv.show_price && srv.starting_price ? (
                      <Badge variant="outline">From {srv.starting_price}</Badge>
                    ) : null}
                  </div>
                  <p className="truncate text-xs text-[var(--text-secondary)]">{srv.short_description}</p>
                </div>

                <div className="flex items-center gap-2">
                  {srv.is_enabled ? (
                    <Button asChild variant="ghost" size="sm">
                      <Link href={`/services/${srv.slug}`} target="_blank">
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  ) : null}
                  <Button variant="outline" size="sm" onClick={() => openEdit(srv)}>
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </Button>
                  <ConfirmDeleteButton
                    onConfirm={async () => {
                      await deleteServiceAction(srv.id);
                      setServices(services.filter((s) => s.id !== srv.id));
                      toast.success('Service deleted');
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{form.id ? 'Edit Service' : 'Add Service'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5 sm:col-span-2">
                <Label>Service Title *</Label>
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
                <Label>Lucide Icon Name</Label>
                <Input value={form.icon_name} onChange={(e) => setForm({ ...form, icon_name: e.target.value })} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Slug *</Label>
                <Input required value={form.slug} onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })} />
              </div>
              <div className="space-y-1.5">
                <Label>Optional Starting Price</Label>
                <Input
                  placeholder="e.g. $1,200 or ₹50,000"
                  value={form.starting_price}
                  onChange={(e) => setForm({ ...form, starting_price: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Short Description *</Label>
              <Textarea rows={2} required value={form.short_description} onChange={(e) => setForm({ ...form, short_description: e.target.value })} />
            </div>

            <div className="space-y-1.5">
              <Label>Detailed Description</Label>
              <Textarea rows={4} value={form.detailed_description} onChange={(e) => setForm({ ...form, detailed_description: e.target.value })} />
            </div>

            <ArrayInput label="Benefits" values={form.benefits} onChange={(benefits) => setForm({ ...form, benefits })} />
            <ArrayInput label="Technologies" values={form.technologies} onChange={(technologies) => setForm({ ...form, technologies })} />

            {/* FAQs */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Service FAQs</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setForm({ ...form, faqs: [...form.faqs, { question: '', answer: '' }] })}
                >
                  <Plus className="h-3.5 w-3.5" /> Add FAQ
                </Button>
              </div>
              {form.faqs.map((faq, idx) => (
                <div key={idx} className="grid gap-2 rounded-xl border border-[var(--border-color)] p-3">
                  <Input
                    placeholder="Question"
                    value={faq.question}
                    onChange={(e) => {
                      const next = [...form.faqs];
                      next[idx] = { ...faq, question: e.target.value };
                      setForm({ ...form, faqs: next });
                    }}
                  />
                  <Textarea
                    rows={2}
                    placeholder="Answer"
                    value={faq.answer}
                    onChange={(e) => {
                      const next = [...form.faqs];
                      next[idx] = { ...faq, answer: e.target.value };
                      setForm({ ...form, faqs: next });
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
                <span>Enabled Publicly</span>
                <Switch checked={form.is_enabled} onCheckedChange={(v) => setForm({ ...form, is_enabled: v })} />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
                <span>Featured on Home</span>
                <Switch checked={form.is_featured} onCheckedChange={(v) => setForm({ ...form, is_featured: v })} />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3 text-xs">
                <span>Show Starting Price</span>
                <Switch checked={form.show_price} onCheckedChange={(v) => setForm({ ...form, show_price: v })} />
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Save Service
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
