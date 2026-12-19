import type { Metadata } from 'next';
import { getSiteUrl } from '@/lib/supabase/env';
import type { PageSeoRecord, PublicPortfolioBundle } from '@/types/database';

export function buildPageMetadata(params: {
  bundle: PublicPortfolioBundle;
  slug: string;
  fallbackTitle: string;
  fallbackDescription: string;
  override?: Partial<PageSeoRecord>;
  ogType?: 'website' | 'article' | 'profile';
}): Metadata {
  const siteUrl = getSiteUrl();
  const seo = params.bundle.pageSeo.find((item) => item.page_slug === params.slug);

  const title = params.override?.meta_title || seo?.meta_title || params.fallbackTitle;
  const description =
    params.override?.meta_description || seo?.meta_description || params.fallbackDescription;
  const canonicalPath = params.slug.startsWith('/') ? params.slug : `/${params.slug}`;
  const canonical = params.override?.canonical_url || seo?.canonical_url || `${siteUrl}${canonicalPath}`;
  const ogTitle = params.override?.og_title || seo?.og_title || title;
  const ogDescription = params.override?.og_description || seo?.og_description || description;
  const ogImage =
    params.override?.og_image_url ||
    seo?.og_image_url ||
    `${siteUrl}/api/og?title=${encodeURIComponent(title)}`;

  const robotsIndex = params.override?.robots_index ?? seo?.robots_index ?? true;
  const robotsFollow = params.override?.robots_follow ?? seo?.robots_follow ?? true;

  return {
    title,
    description,
    keywords: seo?.keywords?.length ? seo.keywords : undefined,
    alternates: {
      canonical,
    },
    robots: {
      index: robotsIndex,
      follow: robotsFollow,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      siteName: params.bundle.settings.site_name || 'Mukteswar Mondal',
      type: params.ogType ?? 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
  };
}
