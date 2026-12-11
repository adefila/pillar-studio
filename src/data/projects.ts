// Real projects. Facts come from the studio's own case study files; add results here only when they are confirmed.
export interface Project {
  slug: string;
  name: string;
  type: string;
  year: string;
  card: string;
  line: string;
  headline: string;
  intro: string;
  facts: { label: string; value: string }[];
  images: { src: string; alt: string; caption: string }[];
}

export const projects: Project[] = [
  {
    slug: 'emea',
    name: 'EMEA',
    type: 'Website redesign',
    year: '2026',
    card: '/work/emea-b.webp',
    line: 'A recruitment site where candidates reach the right specialism in one click.',
    headline: 'A recruitment website that shows every specialism at a glance',
    intro:
      'EMEA places mid to senior people across Switzerland, the Netherlands and the wider region. The redesign puts job search at the top and turns eight specialisms into one panel you can scan, open and act on.',
    facts: [
      { label: 'Project', value: 'Website redesign' },
      { label: 'Industry', value: 'Executive recruitment' },
      { label: 'Scope', value: 'Home page, specialisms, job search' },
    ],
    images: [
      { src: '/work/emea-a.webp', alt: 'EMEA home page showing the Finance Leadership specialism open', caption: 'Eight specialisms in one row. The open panel shows the role level and a clear route to the jobs.' },
      { src: '/work/emea-b.webp', alt: 'EMEA home page showing the Operations specialism open', caption: 'Each panel opens on hover, so a candidate finds their field without leaving the page.' },
      { src: '/work/emea-c.webp', alt: 'EMEA home page showing the Technology and Transformation specialism open', caption: 'The heading changes with the panel, so the page always says what is open.' },
    ],
  },
  {
    slug: 'triadra',
    name: 'Triadra',
    type: 'Brand identity',
    year: '2026',
    card: '/work/triadra-card.webp',
    line: 'A brand a security lead can trust at first sight.',
    headline: 'A brand for the moment a deal goes quiet',
    intro:
      'Triadra is a concept B2B SaaS product: an AI tool that drafts vendor security questionnaires from a company’s own policies and evidence, with a source attached to every answer. It needed an identity a security lead would trust at first sight.',
    facts: [
      { label: 'Project', value: 'Brand identity concept' },
      { label: 'Industry', value: 'B2B SaaS, security and compliance' },
      { label: 'Scope', value: 'Logo, colour, type, guidelines, motion' },
    ],
    images: [
      { src: '/work/triadra-problem.webp', alt: 'Triadra problem statement slide', caption: 'The problem: a 200-question spreadsheet arrives the week a contract should be signed.' },
      { src: '/work/triadra-facets.webp', alt: 'Triadra mark made of three facets', caption: 'Three facets, one shield: policies, evidence and answers.' },
      { src: '/work/triadra-build.webp', alt: 'Construction grid of the Triadra mark', caption: 'The mark is built on one equilateral triangle with equal gaps at every size.' },
      { src: '/work/triadra-colour.webp', alt: 'Triadra colour palette', caption: 'Blue for trust. One green for done.' },
      { src: '/work/triadra-type.webp', alt: 'Triadra typography', caption: 'Geist for the interface and Geist Mono for evidence and references.' },
      { src: '/work/triadra-icons.webp', alt: 'Triadra icon set', caption: 'An icon set on the same 24px grid, with the rounded joins of the mark.' },
    ],
  },
];
