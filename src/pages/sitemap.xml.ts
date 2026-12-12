import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { services } from '../data/services';
import { articles } from '../data/insights';

const site = 'https://thepillarstudio.com';
const built = new Date().toISOString().slice(0, 10);

export const GET: APIRoute = () => {
  const pages: { path: string; lastmod: string }[] = [
    { path: '/', lastmod: built },
    { path: '/work', lastmod: built },
    ...projects.map((p) => ({ path: `/work/${p.slug}`, lastmod: built })),
    { path: '/services', lastmod: built },
    ...services.map((s) => ({ path: `/services/${s.slug}`, lastmod: built })),
    { path: '/pricing', lastmod: built },
    { path: '/about', lastmod: built },
    { path: '/insights', lastmod: built },
    ...articles.map((a) => ({ path: `/insights/${a.slug}`, lastmod: a.iso })),
    { path: '/contact', lastmod: built },
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${site}${p.path === '/' ? '/' : p.path + '/'}</loc><lastmod>${p.lastmod}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
