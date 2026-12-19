import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from 'lucide-react';
import { getPublicPortfolioBundle, getPublishedBlogPostBySlug } from '@/lib/data/portfolio';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildArticleSchema, buildBreadcrumbSchema } from '@/lib/seo/structured-data';
import { getSiteUrl } from '@/lib/supabase/env';
import { processArticleHtml } from '@/lib/utils/sanitize';
import { formatReadableDate } from '@/lib/utils/cn';
import { Breadcrumbs } from '@/components/layout/breadcrumbs';
import { Badge } from '@/components/ui/badge';
import { ReadingProgressBar } from '@/components/blog/reading-progress';
import { SocialShare } from '@/components/blog/social-share';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [bundle, post] = await Promise.all([
    getPublicPortfolioBundle(),
    getPublishedBlogPostBySlug(slug),
  ]);

  if (!post) {
    return { title: 'Article Not Found' };
  }

  return buildPageMetadata({
    bundle,
    slug: `/blog/${post.slug}`,
    fallbackTitle: `${post.title} | Mukteswar Mondal`,
    fallbackDescription: post.excerpt || post.title,
    ogType: 'article',
    override: {
      meta_title: post.meta_title || undefined,
      meta_description: post.meta_description || undefined,
      og_image_url: post.og_image_url || post.cover_image_url || undefined,
      canonical_url: post.canonical_url || undefined,
    },
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [bundle, post] = await Promise.all([
    getPublicPortfolioBundle(),
    getPublishedBlogPostBySlug(slug),
  ]);

  if (!post) {
    notFound();
  }

  const { html, headings } = processArticleHtml(post.content_html);
  const currentIndex = bundle.blogPosts.findIndex((p) => p.id === post.id);
  const prevPost = currentIndex > 0 ? bundle.blogPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex >= 0 && currentIndex < bundle.blogPosts.length - 1
      ? bundle.blogPosts[currentIndex + 1]
      : null;
  const related = bundle.blogPosts
    .filter((p) => p.id !== post.id && (p.category_id === post.category_id || true))
    .slice(0, 2);

  const shareUrl = `${getSiteUrl()}/blog/${post.slug}`;
  const jsonLd = [
    buildArticleSchema(post),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgressBar />

      <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/' },
            { name: 'Blog', href: '/blog' },
            { name: post.title },
          ]}
        />

        <header className="max-w-4xl space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)]">
            {post.category ? <Badge>{post.category.name}</Badge> : null}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              {post.reading_time_minutes} min read
            </span>
            {post.published_at ? (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                {formatReadableDate(post.published_at)}
              </span>
            ) : null}
          </div>

          <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {post.title}
          </h1>

          {post.excerpt ? (
            <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {post.excerpt}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border-color)] py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                <User className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">{post.author_name || bundle.profile.full_name}</p>
                <p className="text-xs text-[var(--text-secondary)]">{bundle.profile.designation}</p>
              </div>
            </div>

            <SocialShare title={post.title} url={shareUrl} />
          </div>
        </header>

        {post.cover_image_url ? (
          <div className="relative mt-8 aspect-[16/8] w-full overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-secondary)]">
            <Image
              src={post.cover_image_url}
              alt={post.cover_image_alt || post.title}
              fill
              priority
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Article Body */}
          <div className="lg:col-span-8">
            <div
              className="article-prose"
              dangerouslySetInnerHTML={{ __html: html }}
            />

            {post.tags && post.tags.length > 0 ? (
              <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-[var(--border-color)] pt-6">
                <span className="font-mono text-xs text-[var(--text-muted)]">Tags:</span>
                {post.tags.map((tag) => (
                  <Badge key={tag.id} variant="outline">
                    #{tag.name}
                  </Badge>
                ))}
              </div>
            ) : null}

            {/* Previous / Next Navigation */}
            {(prevPost || nextPost) ? (
              <div className="mt-10 grid gap-4 border-t border-[var(--border-color)] pt-8 sm:grid-cols-2">
                {prevPost ? (
                  <Link
                    href={`/blog/${prevPost.slug}`}
                    className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 hover:border-[var(--accent-primary)]/45 transition-colors"
                  >
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                      <ArrowLeft className="h-3 w-3" /> Previous Article
                    </span>
                    <p className="mt-1.5 font-heading text-sm font-bold">{prevPost.title}</p>
                  </Link>
                ) : (
                  <div />
                )}

                {nextPost ? (
                  <Link
                    href={`/blog/${nextPost.slug}`}
                    className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 text-right hover:border-[var(--accent-primary)]/45 transition-colors"
                  >
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
                      Next Article <ArrowRight className="h-3 w-3" />
                    </span>
                    <p className="mt-1.5 font-heading text-sm font-bold">{nextPost.title}</p>
                  </Link>
                ) : null}
              </div>
            ) : null}
          </div>

          {/* Table of Contents + Related */}
          <aside className="space-y-6 lg:col-span-4">
            {headings.length > 0 ? (
              <div className="sticky top-24 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 space-y-3">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Table of Contents
                </p>
                <nav aria-label="Table of contents" className="space-y-2 text-sm">
                  {headings.map((h) => (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      className={`block text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors ${
                        h.level === 3 ? 'pl-4 text-xs' : 'font-medium'
                      }`}
                    >
                      {h.text}
                    </a>
                  ))}
                </nav>
              </div>
            ) : null}

            {related.length > 0 ? (
              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 space-y-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Related Articles
                </p>
                <div className="space-y-3">
                  {related.map((item) => (
                    <Link
                      key={item.id}
                      href={`/blog/${item.slug}`}
                      className="block rounded-xl border border-[var(--border-color)] p-3.5 hover:border-[var(--accent-primary)]/45 transition-colors"
                    >
                      <p className="font-heading text-sm font-semibold">{item.title}</p>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {item.reading_time_minutes} min read
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </article>
    </>
  );
}
