import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { services } from '../data/services';
import { articles } from '../data/insights';
import { groups } from '../data/faq';

const site = 'https://thepillarstudio.com';

export const GET: APIRoute = () => {
  const list = (xs: string[]) => xs.map((x) => `- ${x}`).join('\n');
  const text = `# Pillar Studio: full text

> Pillar Studio is a small web design agency. We design and build fast, clear websites for studios, clinics and small businesses. Most sites go live in about three weeks, at a fixed price agreed after a free first call. Remote, worldwide. ${site}

## Services
${services
  .map(
    (s) => `### ${s.name}
${s.intro}

- Typical time: ${s.time}
- Price: ${s.price}
- Page: ${site}/services/${s.slug}/

What is included:
${list(s.included)}

How it runs:
${list(s.steps.map((x) => `${x.title}: ${x.text}`))}

A good fit if:
${list(s.fit)}`
  )
  .join('\n\n')}

## Questions and answers
${groups
  .map(
    (g) => `### ${g.label}
${g.items.map((i) => `Q: ${i.q}\nA: ${i.a}`).join('\n\n')}`
  )
  .join('\n\n')}

## Case studies
${projects
  .map(
    (p) => `### ${p.name} (${p.type}, ${p.year})
${p.headline}. ${p.intro}

${p.facts.map((f) => `- ${f.label}: ${f.value}`).join('\n')}
- Page: ${site}/work/${p.slug}/`
  )
  .join('\n\n')}

## Insights
${articles
  .map(
    (a) => `### ${a.title}
Published ${a.iso}. ${site}/insights/${a.slug}

${a.body.map((b) => `${b.h ? `#### ${b.h}\n` : ''}${b.p.join('\n\n')}`).join('\n\n')}`
  )
  .join('\n\n')}

## Contact
Book a free call: ${site}/contact/
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
