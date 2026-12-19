import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/animations/motion-primitives';
import { formatReadableDate } from '@/lib/utils/cn';
import type { BlogPost } from '@/types/database';

export function BlogSection({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return null;
  }

  const featured = posts.slice(0, 3);

  return (
    <section aria-labelledby="blog-heading" className="border-t border-[var(--border-color)]/70 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
              Writing &amp; Notes
            </p>
            <h2 id="blog-heading" className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Insights on Software &amp; Systems
            </h2>
          </div>

          <Button asChild variant="outline" size="sm">
            <Link href="/blog">
              All Articles
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((post, idx) => (
            <Reveal
              key={post.id}
              delay={idx * 0.05}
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
                    <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                      {post.category?.name || 'Engineering'}
                    </span>
                  </div>
                )}
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)] mb-3">
                    {post.category ? <Badge variant="secondary">{post.category.name}</Badge> : null}
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.reading_time_minutes} min read
                    </span>
                    {post.published_at ? (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatReadableDate(post.published_at)}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="font-heading text-lg font-bold leading-snug text-[var(--text-primary)]">
                    <Link href={`/blog/${post.slug}`} className="hover:text-[var(--accent-primary)] transition-colors">
                      {post.title}
                    </Link>
                  </h3>

                  {post.excerpt ? (
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {post.excerpt}
                    </p>
                  ) : null}
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border-color)]/60">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline"
                  >
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
