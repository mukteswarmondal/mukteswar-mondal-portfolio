import { getSiteUrl } from '@/lib/supabase/env';
import type { BlogPost, ProjectItem, PublicPortfolioBundle, ServiceItem } from '@/types/database';

export function buildPersonSchema(bundle: PublicPortfolioBundle) {
  const siteUrl = getSiteUrl();
  const sameAs = bundle.socialLinks
    .filter((link) => link.is_enabled && link.url && link.url.startsWith('http'))
    .map((link) => link.url);

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: bundle.profile.full_name,
    url: siteUrl,
    jobTitle: bundle.profile.designation,
    description: bundle.profile.short_intro,
  };

  if (bundle.profile.profile_photo_url) {
    schema.image = bundle.profile.profile_photo_url;
  }
  if (bundle.profile.location) {
    schema.address = {
      '@type': 'PostalAddress',
      addressLocality: bundle.profile.location,
    };
  }
  if (bundle.about.show_company_association && bundle.profile.company_name) {
    schema.worksFor = {
      '@type': 'Organization',
      name: bundle.profile.company_name,
      ...(bundle.profile.company_website ? { url: bundle.profile.company_website } : {}),
    };
  }
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}

export function buildWebsiteSchema(bundle: PublicPortfolioBundle) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: bundle.settings.site_name,
    url: siteUrl,
    description: bundle.settings.site_tagline,
    author: {
      '@type': 'Person',
      name: bundle.profile.full_name,
    },
  };
}

export function buildProfilePageSchema(bundle: PublicPortfolioBundle) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: siteUrl,
    mainEntity: buildPersonSchema(bundle),
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function buildServiceSchema(service: ServiceItem, providerName: string) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.short_description,
    url: `${siteUrl}/services/${service.slug}`,
    provider: {
      '@type': 'Person',
      name: providerName,
      url: siteUrl,
    },
    ...(service.show_price && service.starting_price
      ? {
          offers: {
            '@type': 'Offer',
            priceSpecification: service.starting_price,
          },
        }
      : {}),
  };
}

export function buildCreativeWorkSchema(project: ProjectItem, authorName: string) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.short_description,
    url: `${siteUrl}/projects/${project.slug}`,
    author: {
      '@type': 'Person',
      name: authorName,
      url: siteUrl,
    },
    ...(project.featured_image_url ? { image: project.featured_image_url } : {}),
  };
}

export function buildArticleSchema(post: BlogPost) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt || post.meta_description || post.title,
    url: `${siteUrl}/blog/${post.slug}`,
    datePublished: post.published_at || post.created_at,
    dateModified: post.updated_at,
    author: {
      '@type': 'Person',
      name: post.author_name || 'Mukteswar Mondal',
      url: siteUrl,
    },
    ...(post.cover_image_url ? { image: post.cover_image_url } : {}),
  };
}
