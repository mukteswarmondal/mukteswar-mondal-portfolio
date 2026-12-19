'use client';

import { useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { savePersonalProfileAction } from '@/actions/admin';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input, Textarea } from '@/components/ui/input';
import { Label, Switch } from '@/components/ui/form-controls';
import { ImageUploadField } from '@/components/admin/image-upload-field';
import { ArrayInput } from '@/components/admin/array-input';
import type { PersonalProfile } from '@/types/database';

export function ProfileEditor({ initial }: { initial: PersonalProfile }) {
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await savePersonalProfileAction(form);
      if (!res.success) {
        toast.error(res.error || 'Failed to save profile');
        return;
      }
      toast.success('Personal profile updated');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold">Personal Profile</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Edit identity details, contact endpoints, photography, and Unbroken Technologies association.
          </p>
        </div>
        <Button type="submit" disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Profile
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Core Identity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Full Name</Label>
              <Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Professional Designation</Label>
              <Input value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Short Introduction</Label>
            <Textarea rows={2} value={form.short_intro} onChange={(e) => setForm({ ...form, short_intro: e.target.value })} />
          </div>

          <div className="space-y-1.5">
            <Label>Biography</Label>
            <Textarea rows={4} value={form.biography ?? ''} onChange={(e) => setForm({ ...form, biography: e.target.value })} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <ImageUploadField
              label="Profile Photo (Exact original photo preserved)"
              bucket="profile-images"
              value={form.profile_photo_url}
              onChange={(url) => setForm({ ...form, profile_photo_url: url })}
            />
            <ImageUploadField
              label="Cover Image"
              bucket="profile-images"
              value={form.cover_image_url}
              onChange={(url) => setForm({ ...form, cover_image_url: url })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Contact &amp; Availability</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Location</Label>
              <Input value={form.location ?? ''} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Public Email</Label>
              <Input type="email" value={form.email ?? ''} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Phone Number</Label>
              <Input value={form.phone ?? ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>WhatsApp Number (with country code)</Label>
              <Input value={form.whatsapp_number ?? ''} onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })} />
            </div>
          </div>

          <ArrayInput
            label="Languages"
            values={form.languages ?? []}
            onChange={(languages) => setForm({ ...form, languages })}
            placeholder="Add language (e.g. English)"
          />

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-color)] p-4">
            <div className="flex items-center gap-3">
              <Switch
                checked={form.availability_status}
                onCheckedChange={(checked) => setForm({ ...form, availability_status: checked })}
              />
              <div>
                <p className="text-sm font-medium">Available for Opportunities Badge</p>
                <p className="text-xs text-[var(--text-secondary)]">Toggle public availability badge visibility</p>
              </div>
            </div>
            <Input
              className="max-w-xs"
              value={form.availability_text}
              onChange={(e) => setForm({ ...form, availability_text: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Company Association (Unbroken Technologies)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Company Name</Label>
              <Input value={form.company_name ?? ''} onChange={(e) => setForm({ ...form, company_name: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Your Designation (Only verified title)</Label>
              <Input value={form.company_designation ?? ''} onChange={(e) => setForm({ ...form, company_designation: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Company Website</Label>
              <Input value={form.company_website ?? ''} onChange={(e) => setForm({ ...form, company_website: e.target.value })} />
            </div>
          </div>

          <ImageUploadField
            label="Original Company Logo"
            bucket="company-logos"
            value={form.company_logo_url}
            onChange={(url) => setForm({ ...form, company_logo_url: url })}
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
          />

          <div className="space-y-1.5">
            <Label>Company Introduction</Label>
            <Textarea rows={3} value={form.company_intro ?? ''} onChange={(e) => setForm({ ...form, company_intro: e.target.value })} />
          </div>

          <ArrayInput
            label="Professional Responsibilities"
            values={form.company_responsibilities ?? []}
            onChange={(company_responsibilities) => setForm({ ...form, company_responsibilities })}
            placeholder="Add responsibility..."
          />
        </CardContent>
      </Card>
    </form>
  );
}
