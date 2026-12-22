import { getAllPosts, postTime } from '@/lib/posts';

export const dynamic = 'force-dynamic';

const SITE_URL = 'https://www.infodaily.net';
const SITE_TITLE = 'InfoDaily — News and Guides That Show Their Sources';
const SITE_DESCRIPTION = 'World, business, technology, gaming, science, streaming and consumer news, explained with what it means for you and linked to every source.';

export async function GET() {
  const posts = getAllPosts()
    .sort((a, b) => postTime(b) - postTime(a))
    .slice(0, 50);

  const items = posts
    .map(post => {
      const url = `${SITE_URL}/${post.category}/${post.slug}`;
      const pubDate = new Date(post.publishedAt ?? post.date).toUTCString();
      const tags = post.tags?.map(tag => `<category>${escapeXml(tag)}</category>`).join('') ?? '';

      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(post.excerpt)}</description>
      <pubDate>${pubDate}</pubDate>
      <author>noreply@infodaily.net (${escapeXml(post.author)})</author>
      ${tags}
      ${post.coverImage ? `<enclosure url="${escapeXml(post.coverImage)}" type="image/jpeg" length="0"/>` : ''}
    </item>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${SITE_URL}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
    <image>
      <url>${SITE_URL}/opengraph-image</url>
      <title>${escapeXml(SITE_TITLE)}</title>
      <link>${SITE_URL}</link>
    </image>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
