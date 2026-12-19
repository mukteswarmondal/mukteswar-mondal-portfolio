import type { MetadataRoute } from 'next';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { getSiteUrl } from '@/lib/supabase/env';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const bundle = await getPublicPortfolioBundle();
  const now = new Date();

  const staticPaths = [
    '',
    '/about',
    '/experience',
    '/skills',
    '/projects',
    '/services',
    '/blog',
    '/contact',
    '/resume',
    '/privacy-policy',
    '/terms',
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency: path === '' || path === '/blog' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path === '/services' || path === '/projects' ? 0.9 : 0.75,
  }));

  bundle.projects.forEach((project) => {
    entries.push({
      url: `${siteUrl}/projects/${project.slug}`,
      lastModified: new Date(project.updated_at || now),
      changeFrequency: 'monthly',
      priority: 0.85,
    });
  });

  bundle.services
    .filter((s) => s.is_enabled)
    .forEach((service) => {
      entries.push({
        url: `${siteUrl}/services/${service.slug}`,
        lastModified: new Date(service.updated_at || now),
        changeFrequency: 'monthly',
        priority: 0.85,
      });
    });

  bundle.blogPosts.forEach((post) => {
    entries.push({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updated_at || post.published_at || now),
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  });

  return entries;
}
