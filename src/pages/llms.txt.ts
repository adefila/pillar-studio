import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { services } from '../data/services';
import { articles } from '../data/insights';

const site = 'https://thepillarstudio.com';

export const GET: APIRoute = () => {
  const text = `# Pillar Studio

> Pillar Studio is a small web design agency. We design and build fast, clear websites for studios, clinics and small businesses, with strategy, brand and clean code in one team. Most sites go live in about three weeks, at a fixed price agreed after a free first call. We work remotely, worldwide.

Key facts, as published on the site:
- Services: website design, no-code and custom builds, brand identity, and ongoing care.
- Prices: landing pages from $2,500, full websites from $4,000, monthly partner plan $1,800 a month.
- The first call is free. A fixed price is given in writing after the call. No hourly billing.
- Clients own the code, design files and content once the final invoice is paid.
- A real person replies within one working day. Booking from January 2027.
- To start: ${site}/contact/

## Main pages
- [Home](${site}/): what Pillar Studio does, how a project runs and how it compares with other options.
- [Services](${site}/services/): the four services and what each one includes.
- [Pricing](${site}/pricing/): fixed prices, what every plan includes, how payment works and common questions.
- [Work](${site}/work/): case studies of projects we have built.
- [About](${site}/about/): who we are and how a project runs.
- [Insights](${site}/insights/): plain advice on websites for small businesses.
- [Contact](${site}/contact/): book a free call.

## Services
${services.map((s) => `- [${s.name}](${site}/services/${s.slug}/): ${s.metaDescription}`).join('\n')}

## Case studies
${projects.map((p) => `- [${p.name}](${site}/work/${p.slug}/): ${p.metaDescription}`).join('\n')}

## Insights
${articles.map((a) => `- [${a.title}](${site}/insights/${a.slug}/): ${a.metaDescription}`).join('\n')}

## Optional
- [Full text of this site](${site}/llms-full.txt): services, pricing, FAQ, case studies and articles in one file.
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
