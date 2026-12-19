'use client';

import { useState } from 'react';
import { ArrowDown, ArrowUp, Loader2, Plus, Save } from 'lucide-react';
import { toast } from 'sonner';
import {
  deleteRoleAction,
  reorderDisplayOrderAction,
  saveHeroSectionAction,
  upsertRoleAction,
} from '@/actions/admin';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Textarea } from '@/components/ui/input';
import { Label, Switch } from '@/components/ui/form-controls';
import { ImageUploadField } from '@/components/admin/image-upload-field';
import { ConfirmDeleteButton } from '@/components/admin/confirm-button';
import type { HeroSection, ProfessionalRole } from '@/types/database';

export function HeroEditor({
  initialHero,
  initialRoles,
}: {
  initialHero: HeroSection;
  initialRoles: ProfessionalRole[];
}) {
  const [hero, setHero] = useState(initialHero);
  const [roles, setRoles] = useState(initialRoles);
  const [newRole, setNewRole] = useState('');
  const [saving, setSaving] = useState(false);

  const saveHero = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await saveHeroSectionAction(hero);
      if (!res.success) {
        toast.error(res.error || 'Failed to save hero section');
        return;
      }
      toast.success('Hero section updated');
    } finally {
      setSaving(false);
    }
  };

  const addRole = async () => {
    if (!newRole.trim()) return;
    const res = await upsertRoleAction({
      title: newRole.trim(),
      is_enabled: true,
      display_order: roles.length + 1,
    });
    if (!res.success || !res.data) {
      toast.error(res.error || 'Could not add role');
      return;
    }
    setRoles([...roles, res.data as ProfessionalRole]);
    setNewRole('');
    toast.success('Role added');
  };

  const toggleRole = async (role: ProfessionalRole, enabled: boolean) => {
    const res = await upsertRoleAction({ ...role, is_enabled: enabled });
    if (!res.success) {
      toast.error(res.error || 'Failed to update role');
      return;
    }
    setRoles(roles.map((r) => (r.id === role.id ? { ...r, is_enabled: enabled } : r)));
  };

  const moveRole = async (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= roles.length) return;
    const copy = [...roles];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setRoles(copy);
    await reorderDisplayOrderAction(
      'professional_roles',
      copy.map((r) => r.id)
    );
  };

  return (
    <div className="space-y-6">
      <form onSubmit={saveHero} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-bold">Hero Section &amp; Animated Roles</h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Manage the homepage hero headline, portrait, call-to-action buttons, and animated role titles.
            </p>
          </div>
          <Button type="submit" disabled={saving}>
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save Hero
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Hero Copy &amp; Portrait</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Greeting</Label>
                <Input value={hero.greeting_text} onChange={(e) => setHero({ ...hero, greeting_text: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Headline Line 1</Label>
                <Input value={hero.headline_first} onChange={(e) => setHero({ ...hero, headline_first: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Headline Line 2 (Accent)</Label>
                <Input value={hero.headline_second} onChange={(e) => setHero({ ...hero, headline_second: e.target.value })} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Hero Description</Label>
              <Textarea rows={3} value={hero.description} onChange={(e) => setHero({ ...hero, description: e.target.value })} />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Primary CTA Label</Label>
                <Input value={hero.primary_cta_label} onChange={(e) => setHero({ ...hero, primary_cta_label: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Secondary CTA Label</Label>
                <Input value={hero.secondary_cta_label} onChange={(e) => setHero({ ...hero, secondary_cta_label: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Tertiary CTA Label</Label>
                <Input value={hero.tertiary_cta_label} onChange={(e) => setHero({ ...hero, tertiary_cta_label: e.target.value })} />
              </div>
            </div>

            <ImageUploadField
              label="Hero Portrait Image (Transparent PNG or Studio Portrait)"
              bucket="profile-images"
              value={hero.portrait_image_url}
              onChange={(url) => setHero({ ...hero, portrait_image_url: url })}
            />

            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3.5 text-sm">
                <span>Show Availability Badge</span>
                <Switch
                  checked={hero.show_availability_badge}
                  onCheckedChange={(v) => setHero({ ...hero, show_availability_badge: v })}
                />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3.5 text-sm">
                <span>Floating Tech Icons</span>
                <Switch
                  checked={hero.show_floating_icons}
                  onCheckedChange={(v) => setHero({ ...hero, show_floating_icons: v })}
                />
              </label>
              <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-3.5 text-sm">
                <span>Scroll Indicator</span>
                <Switch
                  checked={hero.show_scroll_indicator}
                  onCheckedChange={(v) => setHero({ ...hero, show_scroll_indicator: v })}
                />
              </label>
            </div>
          </CardContent>
        </Card>
      </form>

      {/* Animated Professional Roles */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Animated Professional Roles</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              placeholder="Add role title (e.g. Software Architect)"
            />
            <Button type="button" onClick={addRole}>
              <Plus className="h-4 w-4" />
              Add Role
            </Button>
          </div>

          <div className="divide-y divide-[var(--border-color)] rounded-xl border border-[var(--border-color)]">
            {roles.map((role, idx) => (
              <div key={role.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="flex items-center gap-3">
                  <Switch
                    checked={role.is_enabled}
                    onCheckedChange={(v) => toggleRole(role, v)}
                  />
                  <span className="text-sm font-medium">{role.title}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Button type="button" variant="ghost" size="icon" onClick={() => moveRole(idx, -1)} disabled={idx === 0}>
                    <ArrowUp className="h-3.5 w-3.5" />
                  </Button>
                  <Button type="button" variant="ghost" size="icon" onClick={() => moveRole(idx, 1)} disabled={idx === roles.length - 1}>
                    <ArrowDown className="h-3.5 w-3.5" />
                  </Button>
                  <ConfirmDeleteButton
                    onConfirm={async () => {
                      await deleteRoleAction(role.id);
                      setRoles(roles.filter((r) => r.id !== role.id));
                      toast.success('Role deleted');
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
