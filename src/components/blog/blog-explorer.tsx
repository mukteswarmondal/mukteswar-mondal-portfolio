'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Clock, Search } from 'lucide-react';
import { cn, formatReadableDate } from '@/lib/utils/cn';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import type { BlogCategory, BlogPost } from '@/types/database';

const PAGE_SIZE = 6;

export function BlogExplorer({
  posts,
  categories,
}: {
  posts: BlogPost[];
  categories: BlogCategory[];
}) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTag, setSelectedTag] = useState('all');
  const [page, setPage] = useState(1);

  const allTags = useMemo(() => {
    const map = new Map<string, string>();
    posts.forEach((p) => {
      p.tags?.forEach((t) => map.set(t.slug, t.name));
    });
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchCat = selectedCategory === 'all' || post.category?.slug === selectedCategory;
      const matchTag =
        selectedTag === 'all' || Boolean(post.tags?.some((t) => t.slug === selectedTag));
      const matchQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        (post.excerpt ?? '').toLowerCase().includes(q) ||
        (post.category?.name ?? '').toLowerCase().includes(q);
      return matchCat && matchTag && matchQuery;
    });
  }, [posts, query, selectedCategory, selectedTag]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const featuredPost = safePage === 1 && !query && selectedCategory === 'all' && selectedTag === 'all'
    ? posts.find((p) => p.is_featured)
    : undefined;

  if (posts.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[var(--border-color)] bg-[var(--bg-card)] p-12 text-center">
        <h2 className="font-heading text-xl font-semibold">No Articles Published Yet</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
          New technical guides and insights on web development, ERP/CRM systems, and automation will appear here once published in the admin CMS.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Search + Category Controls */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <Input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search articles..."
            aria-label="Search blog articles"
            className="pl-10"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setPage(1);
            }}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
              selectedCategory === 'all'
                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            )}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.slug);
                setPage(1);
              }}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                selectedCategory === cat.slug
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                  : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {allTags.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono text-[var(--text-muted)]">Tags:</span>
          <button
            type="button"
            onClick={() => {
              setSelectedTag('all');
              setPage(1);
            }}
            className={cn(
              'rounded-lg px-2.5 py-1 transition-colors cursor-pointer',
              selectedTag === 'all'
                ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-medium'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            )}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag.slug}
              type="button"
              onClick={() => {
                setSelectedTag(tag.slug);
                setPage(1);
              }}
              className={cn(
                'rounded-lg px-2.5 py-1 transition-colors cursor-pointer',
                selectedTag === tag.slug
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-medium'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              #{tag.name}
            </button>
          ))}
        </div>
      ) : null}

      {/* Featured Highlight */}
      {featuredPost ? (
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="group grid overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] transition-all hover:border-[var(--accent-primary)]/45 hover:shadow-xl lg:grid-cols-12"
        >
          <div className="relative min-h-[220px] bg-[var(--bg-secondary)] lg:col-span-5">
            {featuredPost.cover_image_url ? (
              <Image
                src={featuredPost.cover_image_url}
                alt={featuredPost.cover_image_alt || featuredPost.title}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-architectural-grid p-8">
                <Badge>Featured Article</Badge>
              </div>
            )}
          </div>
          <div className="flex flex-col justify-center p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
              <Badge>Featured</Badge>
              {featuredPost.category ? <Badge variant="secondary">{featuredPost.category.name}</Badge> : null}
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {featuredPost.reading_time_minutes} min read
              </span>
            </div>
            <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight group-hover:text-[var(--accent-primary)] transition-colors sm:text-3xl">
              {featuredPost.title}
            </h2>
            {featuredPost.excerpt ? (
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {featuredPost.excerpt}
              </p>
            ) : null}
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)]">
              Read Featured Article <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Link>
      ) : null}

      {/* Article Grid */}
      {paginated.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-color)] p-10 text-center text-sm text-[var(--text-secondary)]">
          No articles matched your search or filter.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {paginated.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/45 hover:shadow-lg"
            >
              <Link href={`/blog/${post.slug}`} className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-secondary)]">
                {post.cover_image_url ? (
                  <Image
                    src={post.cover_image_url}
                    alt={post.cover_image_alt || post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-end bg-architectural-grid p-5">
                    <span className="font-mono text-xs uppercase text-[var(--accent-primary)]">
                      {post.category?.name || 'Article'}
                    </span>
                  </div>
                )}
              </Link>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--text-muted)] mb-3">
                    {post.category ? <Badge variant="secondary">{post.category.name}</Badge> : null}
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.reading_time_minutes} min
                    </span>
                    {post.published_at ? (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatReadableDate(post.published_at)}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="font-heading text-lg font-bold leading-snug">
                    <Link href={`/blog/${post.slug}`} className="hover:text-[var(--accent-primary)] transition-colors">
                      {post.title}
                    </Link>
                  </h3>
                  {post.excerpt ? (
                    <p className="mt-2.5 line-clamp-3 text-sm text-[var(--text-secondary)]">
                      {post.excerpt}
                    </p>
                  ) : null}
                </div>
                <div className="mt-5 pt-4 border-t border-[var(--border-color)]/60">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    Read Article <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 ? (
        <div className="flex items-center justify-center gap-2 pt-4">
          {Array.from({ length: totalPages }).map((_, idx) => {
            const p = idx + 1;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setPage(p)}
                aria-current={safePage === p ? 'page' : undefined}
                className={cn(
                  'h-9 w-9 rounded-xl border text-xs font-medium transition-colors cursor-pointer',
                  safePage === p
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                    : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
                )}
              >
                {p}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
