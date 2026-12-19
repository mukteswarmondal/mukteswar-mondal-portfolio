'use client';

import { useState } from 'react';
import { Loader2, Plus, Save } from 'lucide-react';
import { toast } from 'sonner';
import {
  deleteStatisticAction,
  saveAboutSectionAction,
  upsertStatisticAction,
} from '@/actions/admin';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Textarea } from '@/components/ui/input';
import { Label, Switch } from '@/components/ui/form-controls';
import { ArrayInput } from '@/components/admin/array-input';
import { ImageUploadField } from '@/components/admin/image-upload-field';
import { ConfirmDeleteButton } from '@/components/admin/confirm-button';
import type { AboutSection, StatisticItem } from '@/types/database';

export function AboutStatsEditor({
  initialAbout,
  initialStats,
}: {
  initialAbout: AboutSection;
  initialStats: StatisticItem[];
}) {
  const [about, setAbout] = useState(initialAbout);
  const [stats, setStats] = useState(initialStats);
  const [saving, setSaving] = useState(false);

  const saveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await saveAboutSectionAction(about);
      if (!res.success) {
        toast.error(res.error || 'Failed to update about section');
        return;
      }
      toast.success('About section saved');
    } finally {
      setSaving(false);
    }
  };

  const updateStat = async (item: StatisticItem) => {
    const res = await upsertStatisticAction(item);
    if (!res.success) {
      toast.error(res.error || 'Failed to update statistic');
      return;
    }
    toast.success(`Updated "${item.label}"`);
  };

  const addStat = async () => {
    const res = await upsertStatisticAction({
      label: 'New Milestone',
      value: 0,
      suffix: '+',
      icon_name: 'Sparkles',
      is_enabled: false,
      display_order: stats.length + 1,
    });
    if (res.success && res.data) {
      setStats([...stats, res.data as StatisticItem]);
      toast.success('Statistic added');
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={saveAbout} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-bold">About Me &amp; Statistics</h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Manage biography, career objectives, company visibility, and verified statistics.
            </p>
          </div>
          <Button type="submit" disabled={saving}>
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save About Section
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Editorial Biography</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label>Short Introduction</Label>
              <Textarea rows={2} value={about.short_introduction} onChange={(e) => setAbout({ ...about, short_introduction: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Detailed Biography</Label>
              <Textarea rows={4} value={about.detailed_biography ?? ''} onChange={(e) => setAbout({ ...about, detailed_biography: e.target.value })} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Professional Journey</Label>
                <Textarea rows={3} value={about.professional_journey ?? ''} onChange={(e) => setAbout({ ...about, professional_journey: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label>Career Objectives</Label>
                <Textarea rows={3} value={about.career_objectives ?? ''} onChange={(e) => setAbout({ ...about, career_objectives: e.target.value })} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Current Position Label</Label>
                <Input value={about.current_position ?? ''} onChange={(e) => setAbout({ ...about, current_position: e.target.value })} />
              </div>
              <ImageUploadField
                label="About Section Portrait"
                bucket="profile-images"
                value={about.about_image_url}
                onChange={(url) => setAbout({ ...about, about_image_url: url })}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <ArrayInput
                label="Core Values"
                values={about.core_values ?? []}
                onChange={(core_values) => setAbout({ ...about, core_values })}
              />
              <ArrayInput
                label="Personal Interests"
                values={about.personal_interests ?? []}
                onChange={(personal_interests) => setAbout({ ...about, personal_interests })}
              />
            </div>

            <label className="flex items-center justify-between rounded-xl border border-[var(--border-color)] p-4">
              <div>
                <p className="text-sm font-medium">Display Unbroken Technologies Association</p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Show company card on About section once designation and logo are verified
                </p>
              </div>
              <Switch
                checked={about.show_company_association}
                onCheckedChange={(v) => setAbout({ ...about, show_company_association: v })}
              />
            </label>
          </CardContent>
        </Card>
      </form>

      {/* Statistics Manager */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base">Professional Statistics</CardTitle>
            <p className="text-xs text-[var(--text-secondary)]">
              Disabled or zero-value metrics are automatically hidden on the public website.
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={addStat}>
            <Plus className="h-3.5 w-3.5" /> Add Stat
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {stats.map((stat) => (
            <div key={stat.id} className="grid items-center gap-3 rounded-xl border border-[var(--border-color)] p-3.5 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <Input
                  value={stat.label}
                  onChange={(e) =>
                    setStats(stats.map((s) => (s.id === stat.id ? { ...s, label: e.target.value } : s)))
                  }
                />
              </div>
              <div className="sm:col-span-2">
                <Input
                  type="number"
                  min={0}
                  value={stat.value}
                  onChange={(e) =>
                    setStats(stats.map((s) => (s.id === stat.id ? { ...s, value: Number(e.target.value) } : s)))
                  }
                />
              </div>
              <div className="sm:col-span-2">
                <Input
                  value={stat.suffix ?? ''}
                  placeholder="+"
                  onChange={(e) =>
                    setStats(stats.map((s) => (s.id === stat.id ? { ...s, suffix: e.target.value } : s)))
                  }
                />
              </div>
              <div className="flex items-center gap-2 sm:col-span-2">
                <Switch
                  checked={stat.is_enabled}
                  onCheckedChange={(v) =>
                    setStats(stats.map((s) => (s.id === stat.id ? { ...s, is_enabled: v } : s)))
                  }
                />
                <span className="text-xs">Visible</span>
              </div>
              <div className="flex justify-end gap-1 sm:col-span-2">
                <Button type="button" size="sm" variant="outline" onClick={() => updateStat(stat)}>
                  Save
                </Button>
                <ConfirmDeleteButton
                  onConfirm={async () => {
                    await deleteStatisticAction(stat.id);
                    setStats(stats.filter((s) => s.id !== stat.id));
                    toast.success('Statistic deleted');
                  }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
