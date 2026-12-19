'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Expand, Monitor, Smartphone } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { ProjectImage } from '@/types/database';

export function ProjectGallery({ images, projectTitle }: { images: ProjectImage[]; projectTitle: string }) {
  const [activeImage, setActiveImage] = useState<ProjectImage | null>(null);

  if (images.length === 0) return null;

  const desktopImages = images.filter((i) => i.device_type !== 'mobile');
  const mobileImages = images.filter((i) => i.device_type === 'mobile');

  return (
    <div className="space-y-8">
      {desktopImages.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            <Monitor className="h-4 w-4 text-[var(--accent-primary)]" />
            <span>Desktop &amp; Showcase Screens</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {desktopImages.map((img) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveImage(img)}
                className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] text-left cursor-pointer"
              >
                <Image
                  src={img.image_url}
                  alt={img.alt_text || projectTitle}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
                {img.caption ? (
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 py-3 text-xs text-white">
                    {img.caption}
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {mobileImages.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            <Smartphone className="h-4 w-4 text-[var(--accent-primary)]" />
            <span>Mobile Screens</span>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {mobileImages.map((img) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveImage(img)}
                className="group relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] cursor-pointer"
              >
                <Image
                  src={img.image_url}
                  alt={img.alt_text || projectTitle}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <Dialog open={Boolean(activeImage)} onOpenChange={(open) => !open && setActiveImage(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{activeImage?.caption || activeImage?.alt_text || projectTitle}</DialogTitle>
          </DialogHeader>
          {activeImage ? (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[var(--bg-secondary)]">
              <Image
                src={activeImage.image_url}
                alt={activeImage.alt_text || projectTitle}
                fill
                className="object-contain"
              />
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
