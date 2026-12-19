'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { Reveal } from '@/components/animations/motion-primitives';
import type { TestimonialItem } from '@/types/database';

export function TestimonialsSection({ testimonials }: { testimonials: TestimonialItem[] }) {
  const approved = testimonials.filter((t) => t.is_approved);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (approved.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % approved.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [approved.length, paused]);

  // Hide entire section when no approved testimonials exist
  if (approved.length === 0) {
    return null;
  }

  const current = approved[index] ?? approved[0];
  const prev = () => setIndex((i) => (i - 1 + approved.length) % approved.length);
  const next = () => setIndex((i) => (i + 1) % approved.length);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="py-16 sm:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
            Client Feedback
          </p>
          <h2 id="testimonials-heading" className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by Teams &amp; Founders
          </h2>
        </Reveal>

        <div
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            if (diff > 45) prev();
            else if (diff < -45) next();
            touchStartX.current = null;
          }}
          className="relative rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-8 sm:p-12 shadow-sm"
        >
          <Quote className="mb-6 h-8 w-8 text-[var(--accent-primary)]/40" aria-hidden="true" />

          <div className="mb-4 flex items-center gap-1" aria-label={`Rated ${current.rating} out of 5`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  'h-4 w-4',
                  i < current.rating
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-[var(--border-color)]'
                )}
              />
            ))}
          </div>

          <blockquote className="text-lg leading-relaxed text-[var(--text-primary)] sm:text-xl">
            &ldquo;{current.review}&rdquo;
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--border-color)]">
            <div className="flex items-center gap-3.5">
              {current.client_photo_url ? (
                <Image
                  src={current.client_photo_url}
                  alt={current.client_name}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover border border-[var(--border-color)]"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] font-heading font-bold text-[var(--accent-primary)]">
                  {current.client_name.slice(0, 2).toUpperCase()}
                </div>
              )}
              <div>
                <p className="font-heading text-base font-semibold text-[var(--text-primary)]">
                  {current.client_name}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {[current.designation, current.company_name].filter(Boolean).join(' · ')}
                </p>
              </div>
            </div>

            {current.project ? (
              <Link
                href={`/projects/${current.project.slug}`}
                className="rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3.5 py-1 text-xs font-medium text-[var(--accent-primary)] hover:underline"
              >
                Project: {current.project.title}
              </Link>
            ) : null}
          </div>

          {approved.length > 1 ? (
            <div className="mt-6 flex items-center justify-between">
              <div className="flex gap-1.5">
                {approved.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Show testimonial ${idx + 1}`}
                    onClick={() => setIndex(idx)}
                    className={cn(
                      'h-2 rounded-full transition-all cursor-pointer',
                      idx === index ? 'w-6 bg-[var(--accent-primary)]' : 'w-2 bg-[var(--border-color)]'
                    )}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
