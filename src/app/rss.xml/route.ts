import { getPublicPortfolioBundle } from '@/lib/data/portfolio';
import { getSiteUrl } from '@/lib/supabase/env';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const siteUrl = getSiteUrl();
  const bundle = await getPublicPortfolioBundle();

  const itemsXml = bundle.blogPosts
    .map((post) => {
      const link = `${siteUrl}/blog/${post.slug}`;
      const pubDate = new Date(post.published_at || post.created_at).toUTCString();
      return `
        <item>
          <title>${escapeXml(post.title)}</title>
          <link>${escapeXml(link)}</link>
          <guid isPermaLink="true">${escapeXml(link)}</guid>
          <pubDate>${pubDate}</pubDate>
          <description>${escapeXml(post.excerpt || post.title)}</description>
        </item>`;
    })
    .join('\n');

  const rssXml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(bundle.settings.site_name)} — Blog</title>
    <link>${escapeXml(siteUrl)}/blog</link>
    <description>${escapeXml(bundle.settings.site_tagline)}</description>
    <language>en</language>
    <atom:link href="${escapeXml(siteUrl)}/rss.xml" rel="self" type="application/rss+xml" />
    ${itemsXml}
  </channel>
</rss>`;

  return new Response(rssXml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
