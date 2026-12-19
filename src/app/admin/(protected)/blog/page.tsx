import { getAdminDb } from '@/lib/data/admin';
import { BlogEditor } from '@/components/admin/editors/blog-editor';
import type { BlogCategory, BlogPost, BlogTag } from '@/types/database';

export default async function AdminBlogPage() {
  const { db } = await getAdminDb();
  const [postsRes, catsRes] = await Promise.all([
    db
      .from('blog_posts')
      .select('*, category:blog_categories(*), blog_post_tags(tag:blog_tags(*))')
      .is('deleted_at', null)
      .order('updated_at', { ascending: false }),
    db.from('blog_categories').select('*').order('display_order', { ascending: true }),
  ]);

  const posts = ((postsRes.data ?? []) as Array<BlogPost & { blog_post_tags?: Array<{ tag: BlogTag | null }> }>).map(
    (p) => ({
      ...p,
      tags: (p.blog_post_tags ?? []).map((x) => x.tag).filter((t): t is BlogTag => Boolean(t)),
    })
  );

  return (
    <BlogEditor
      initialPosts={posts}
      categories={(catsRes.data as BlogCategory[]) ?? []}
    />
  );
}
