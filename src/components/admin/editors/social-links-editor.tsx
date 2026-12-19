'use client';

import { useState } from 'react';
import { Save } from 'lucide-react';
import { toast } from 'sonner';
import { upsertSocialLinkAction } from '@/actions/admin';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/form-controls';
import type { SocialLink } from '@/types/database';

export function SocialLinksEditor({ initial }: { initial: SocialLink[] }) {
  const [links, setLinks] = useState(initial);

  const saveRow = async (link: SocialLink) => {
    const res = await upsertSocialLinkAction(link);
    if (!res.success) {
      toast.error(res.error || 'Failed to save link');
      return;
    }
    toast.success(`${link.platform} updated`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Social Links</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Enable and configure verified profiles. Enabled links appear across Hero, Footer, and JSON-LD sameAs.
        </p>
      </div>

      <Card>
        <CardContent className="p-0 divide-y divide-[var(--border-color)]">
          {links.map((link) => (
            <div key={link.id} className="grid items-center gap-4 p-4 sm:grid-cols-12 sm:px-6">
              <div className="flex items-center gap-3 sm:col-span-3">
                <Switch
                  checked={link.is_enabled}
                  onCheckedChange={(v) =>
                    setLinks(links.map((l) => (l.id === link.id ? { ...l, is_enabled: v } : l)))
                  }
                />
                <span className="font-heading text-sm font-semibold">{link.platform}</span>
              </div>
              <div className="sm:col-span-7">
                <Input
                  type="url"
                  value={link.url}
                  onChange={(e) =>
                    setLinks(links.map((l) => (l.id === link.id ? { ...l, url: e.target.value } : l)))
                  }
                  placeholder={`https://...`}
                />
              </div>
              <div className="flex justify-end sm:col-span-2">
                <Button type="button" size="sm" variant="outline" onClick={() => saveRow(link)}>
                  <Save className="h-3.5 w-3.5" /> Save
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
