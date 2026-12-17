import type { APIRoute } from "astro";
import { getPublishedPosts } from "../../lib/blog";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() ?? "https://tucajaapp.com/").replace(/\/$/, "");
  const posts = (await getPublishedPosts()).filter((p) => !p.data.draft);

  const items = posts
    .map((p) => {
      const url = `${base}/blog/${p.id}`;
      return `    <item>
      <title>${escape(p.data.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${p.data.date.toUTCString()}</pubDate>
      <description>${escape(p.data.description)}</description>
${p.data.categories.map((c) => `      <category>${escape(c)}</category>`).join("\n")}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Blog de Tu Caja App</title>
    <link>${base}/blog</link>
    <description>Consejos, guías y novedades sobre finanzas personales, ahorro e inversión.</description>
    <language>es</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
