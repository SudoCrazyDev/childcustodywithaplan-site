import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { publishedPosts } from '../lib/ai';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const posts = await publishedPosts();
  const items = posts
    .map((p) => {
      const url = `${SITE.url}/blog/${p.id}`;
      return `<item><title>${esc(p.data.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${p.data.pubDate.toUTCString()}</pubDate><category>${esc(p.data.category)}</category><description>${esc(p.data.answer ?? p.data.description)}</description></item>`;
    })
    .join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(SITE.name)} Blog</title><link>${SITE.url}/blog</link><description>Maryland child custody and family law articles</description><language>en-us</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
