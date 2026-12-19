'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import { deleteCategoryAction, upsertCategoryAction } from '@/actions/admin';
import { slugify } from '@/lib/utils/cn';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/form-controls';
import { ConfirmDeleteButton } from '@/components/admin/confirm-button';
import type { BlogCategory, ProjectCategory, SkillCategory } from '@/types/database';

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  is_enabled: boolean;
  display_order: number;
}

export function CategoriesEditor({
  projectCategories: initProj,
  blogCategories: initBlog,
  skillCategories: initSkill,
}: {
  projectCategories: ProjectCategory[];
  blogCategories: BlogCategory[];
  skillCategories: SkillCategory[];
}) {
  const [projCats, setProjCats] = useState<CategoryItem[]>(initProj);
  const [blogCats, setBlogCats] = useState<CategoryItem[]>(initBlog);
  const [skillCats, setSkillCats] = useState<CategoryItem[]>(initSkill);
  const [newName, setNewName] = useState('');
  const [activeType, setActiveType] = useState<'project' | 'blog' | 'skill'>('project');

  const currentList = activeType === 'project' ? projCats : activeType === 'blog' ? blogCats : skillCats;

  const addCat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const res = await upsertCategoryAction({
      type: activeType,
      name: newName.trim(),
      slug: slugify(newName),
      is_enabled: true,
      display_order: currentList.length + 1,
    });
    if (!res.success || !res.data) {
      toast.error(res.error || 'Failed to add category');
      return;
    }
    const created = res.data as CategoryItem;
    if (activeType === 'project') setProjCats([...projCats, created]);
    else if (activeType === 'blog') setBlogCats([...blogCats, created]);
    else setSkillCats([...skillCats, created]);
    setNewName('');
    toast.success('Category added');
  };

  const toggleCat = async (cat: CategoryItem, enabled: boolean) => {
    const res = await upsertCategoryAction({
      id: cat.id,
      type: activeType,
      name: cat.name,
      slug: cat.slug,
      is_enabled: enabled,
      display_order: cat.display_order,
    });
    if (!res.success) return;
    const updater = (list: CategoryItem[]) =>
      list.map((x) => (x.id === cat.id ? { ...x, is_enabled: enabled } : x));
    if (activeType === 'project') setProjCats(updater);
    else if (activeType === 'blog') setBlogCats(updater);
    else setSkillCats(updater);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">Categories Manager</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Manage categories for Portfolio Projects, Blog Articles, and Technical Skills.
        </p>
      </div>

      <div className="flex gap-2">
        {(['project', 'blog', 'skill'] as const).map((t) => (
          <Button
            key={t}
            type="button"
            variant={activeType === t ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveType(t)}
          >
            {t === 'project' ? 'Project Categories' : t === 'blog' ? 'Blog Categories' : 'Skill Categories'}
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base capitalize">{activeType} Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={addCat} className="flex gap-2">
            <Input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder={`New ${activeType} category name...`}
            />
            <Button type="submit">
              <Plus className="h-4 w-4" /> Add
            </Button>
          </form>

          <div className="divide-y divide-[var(--border-color)] rounded-xl border border-[var(--border-color)]">
            {currentList.map((cat) => (
              <div key={cat.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div>
                  <p className="text-sm font-medium">{cat.name}</p>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">/{cat.slug}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Switch checked={cat.is_enabled} onCheckedChange={(v) => toggleCat(cat, v)} />
                  <ConfirmDeleteButton
                    onConfirm={async () => {
                      await deleteCategoryAction(activeType, cat.id);
                      if (activeType === 'project') setProjCats(projCats.filter((x) => x.id !== cat.id));
                      else if (activeType === 'blog') setBlogCats(blogCats.filter((x) => x.id !== cat.id));
                      else setSkillCats(skillCats.filter((x) => x.id !== cat.id));
                      toast.success('Category deleted');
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
