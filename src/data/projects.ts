// Real projects. Facts come from the studio's own case study files; add results here only when they are confirmed.
export interface Project {
  slug: string;
  name: string;
  type: string;
  year: string;
  card: string;
  metaTitle: string;
  metaDescription: string;
  line: string;
  headline: string;
  brief: string;
  did: string;
  result?: string;
  intro: string;
  facts: { label: string; value: string }[];
  images: { src: string; alt: string; caption: string }[];
}

export const projects: Project[] = [
  {
    slug: 'emea',
    metaTitle: "EMEA case study: recruitment website redesign | Pillar Studio",
    metaDescription: "A recruitment website redesign that puts job search first and turns eight specialisms into one clear panel. See how we built it for EMEA.",
    brief: "Make eight recruitment specialisms easy to scan, with job search at the top of the page.",
    did: "A redesign of the home page, the specialisms and job search. Each specialism opens as a panel that shows the role level and a clear route to the jobs.",
    name: 'EMEA',
    type: 'Website redesign',
    year: '2026',
    card: '/work/emea-b.webp',
    line: 'A recruitment site where each specialism is one click away.',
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
    slug: 'calla',
    metaTitle: "Calla case study: SaaS website design | Pillar Studio",
    metaDescription: "A 13 page SaaS website for an AI support agent, with a live inbox in the hero that shows the agent closing a ticket before anyone scrolls.",
    brief: "Show an AI support agent doing the job on the first screen, in a crowded category where every product makes the same promise.",
    did: "A 13 page site with a live inbox in the hero, a channel map, feature cards that show each skill working, pricing by resolution and every inner page a SaaS buyer looks for.",
    result: "All 13 pages live and checked at four screen sizes, with a Framer template version on the way.",
    name: 'Calla',
    type: 'SaaS website',
    year: '2026',
    card: '/work/calla-hero.webp',
    line: 'An AI support site that shows the agent closing tickets.',
    headline: 'A support agent website that proves the product on the first screen',
    intro:
      'Calla is an AI agent that answers customers on chat, email and WhatsApp, takes real actions in Shopify and Stripe, and hands over to a person when it should. We designed and built a 13 page site that shows the agent at work instead of describing it.',
    facts: [
      { label: 'Project', value: 'SaaS website design and build' },
      { label: 'Industry', value: 'AI customer support' },
      { label: 'Scope', value: '13 pages, motion, pricing' },
    ],
    images: [
      { src: '/work/calla-hero.webp', alt: 'Calla home page with the headline, channel icons and the live inbox', caption: 'One line says what Calla does, a live counter ticks above it and the inbox below plays a customer conversation through to resolved.' },
      { src: '/work/calla-channels.webp', alt: 'Calla channel map linking messaging apps to business tools', caption: 'Every channel feeds one agent, with the lines drawn from where each card sits, so the map holds together at any width.' },
      { src: '/work/calla-features.webp', alt: 'Calla feature cards showing the agent learning and taking actions', caption: 'Each feature card is a small working scene, so a buyer sees the skill instead of reading about it.' },
      { src: '/work/calla-pricing.webp', alt: 'Calla pricing with three plans and a monthly and yearly toggle', caption: 'Pricing by resolution, not by seat, laid out so a support lead can work out the cost in one look.' },
    ],
  },
  {
    slug: 'signet',
    metaTitle: "Signet case study: SaaS website design | Pillar Studio",
    metaDescription: "A 13 page SaaS website for proposal and invoice software for studios, where a proposal signs and seals itself in the hero. See how we built it.",
    brief: "Make proposal, contract and invoice software feel calm and premium for creative studios, who judge a tool by how it looks in front of their clients.",
    did: "A 13 page site in wax red on paper cream, with a proposal that signs itself in the hero, a deal pipeline that fills as you scroll, feature tabs and a library of 120 templates.",
    result: "All 13 pages live and checked at four screen sizes, with a Framer template version on the way.",
    name: 'Signet',
    type: 'SaaS website',
    year: '2026',
    card: '/work/signet-hero.webp',
    line: 'A proposal tool site where the proposal signs itself.',
    headline: 'A proposal software website that sells the moment a client says yes',
    intro:
      'Signet turns a client call into a proposal, a contract the client signs on their phone and a deposit in the studio’s account. We designed and built a 13 page site that feels as crafted as the studios it is for and shows the deal closing on the first screen.',
    facts: [
      { label: 'Project', value: 'SaaS website design and build' },
      { label: 'Industry', value: 'Software for creative studios' },
      { label: 'Scope', value: '13 pages, motion, template library' },
    ],
    images: [
      { src: '/work/signet-hero.webp', alt: 'Signet home page with the headline beside a signed proposal', caption: 'The signature draws itself, a wax seal stamps the page and a deposit card slides in: the whole product in one moment.' },
      { src: '/work/signet-pipeline.webp', alt: 'Signet four step pipeline from proposal to payment', caption: 'Propose, sign, invoice, get paid. The line between the steps fills as you scroll, so the page walks through a deal.' },
      { src: '/work/signet-features.webp', alt: 'Signet feature tabs with the client portal open', caption: 'Feature tabs cycle on their own and stop when a visitor picks one.' },
      { src: '/work/signet-templates-page.webp', alt: 'Signet template library with filters and proposal sheet cards', caption: 'A library of 120 templates with filters, each card drawn as a small proposal sheet with the wax seal.' },
    ],
  },
  {
    slug: 'wagwell',
    metaTitle: "Wagwell case study: SaaS website design | Pillar Studio",
    metaDescription: "A 13 page SaaS website for vet clinic software, with a tablet that plays a whole clinic day as you scroll and a switching section that calms the biggest fear.",
    brief: "Speak to busy vet clinic teams, not IT buyers, and make switching from an old system feel like a weekend job instead of a risky project.",
    did: "A 13 page site in teal and sun yellow, with a tablet that plays a clinic day as you scroll, owner tools as photo cards, a switching section and pricing per vet.",
    result: "All 13 pages live and checked at four screen sizes, with a Framer template version on the way.",
    name: 'Wagwell',
    type: 'SaaS website',
    year: '2026',
    card: '/work/wagwell-hero.webp',
    line: 'A vet software site that walks through a clinic day.',
    headline: 'A vet clinic software website told through one clinic day',
    intro:
      'Wagwell puts a vet clinic’s bookings, records, labs, pharmacy and payments in one friendly system. We designed and built a 13 page site that feels warm, shows the product through a real clinic day and makes switching feel safe.',
    facts: [
      { label: 'Project', value: 'SaaS website design and build' },
      { label: 'Industry', value: 'Veterinary software' },
      { label: 'Scope', value: '13 pages, scroll story, pricing' },
    ],
    images: [
      { src: '/work/wagwell-hero.webp', alt: 'Wagwell home page with a dog photo in the headline and a pug in a cone', caption: 'A dog photo sits inside the headline and clinic cards float around a pug in a cone, so it reads as vet software straight away.' },
      { src: '/work/wagwell-day.webp', alt: 'Wagwell tablet showing the morning arrivals list', caption: 'A tablet stays on screen as you scroll through a real Tuesday, starting with owners checking in from the parking lot.' },
      { src: '/work/wagwell-notes.webp', alt: 'Wagwell tablet showing exam notes drafted by the scribe', caption: 'The screen and the clock change together at each stop, from check in to exam notes to labs and checkout.' },
      { src: '/work/wagwell-switch.webp', alt: 'Wagwell switching section with a migration checklist and progress ring', caption: 'What gets moved, with real counts, beside a ring that fills to 100%, answering the biggest worry before it is asked.' },
    ],
  },
  {
    slug: 'triadra',
    metaTitle: "Triadra case study: SaaS brand identity | Pillar Studio",
    metaDescription: "A concept brand identity for a security SaaS product, with logo, colour, type and motion built to earn a security lead’s trust at first sight.",
    brief: "Create an identity a security lead would trust at first sight, for an AI tool that drafts vendor security questionnaires from a company’s own policies.",
    did: "Logo, colour, type, guidelines and motion for a concept B2B SaaS product, built on one mark and one grid so it holds up at every size.",
    name: 'Triadra',
    type: 'Brand identity',
    year: '2026',
    card: '/work/triadra-card.webp',
    line: 'A security brand that earns trust from the very first look.',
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
  {
    slug: "the-initial",
    metaTitle: "The Initial case study: landing page | Pillar Studio",
    metaDescription: "A Framer landing page and social proof page for an A/B testing agency. The founder reports 5+ new clients from the page. See how we built it.",
    brief: "An agency that builds in-house A/B testing programs needed a landing page that brings in clients, not one that only looks good.",
    did: "We turned its Figma design into a fast, pixel-accurate Framer site with custom interactions and a CMS, then added a page of social proof.",
    result: "The founder reports finding 5+ new clients through the page.",
    name: "The Initial",
    type: "Landing page",
    year: "2025",
    card: '/work/initial-card.webp',
    line: "A landing page that has brought its founder 5+ new clients.",
    headline: "A landing page that brought in five new clients",
    intro:
      "The Initial is an agency that builds in-house A/B testing programs. It needed a landing page that wins clients, not just one that looks good. We built its Figma design as a fast, pixel-accurate Framer site with custom interactions and a CMS, then added a page of social proof.",
    facts: [
      { label: "Project", value: "Landing page and social proof page" },
      { label: "Industry", value: "Experimentation agency" },
      { label: "Scope", value: "Figma to Framer build, CMS" },
    ],
    images: [
      { src: "/work/initial-hero.webp", alt: "The Initial home page with the headline and two buttons", caption: "The first screen says what the agency does and offers two clear routes: build a program or read the case studies." },
      { src: "/work/initial-pitch.webp", alt: "The Initial page explaining why teams should own experimentation", caption: "A short argument, then three plain promises, so a visitor knows what they get before they scroll further." },
      { src: "/work/initial-results.webp", alt: "The Initial case study results section with ROI figures", caption: "The social proof page puts each client result in its own card, so the evidence is easy to scan." },
    ],
  },
  {
    slug: "dlp-africa",
    metaTitle: "DLP Africa case study: website redesign | Pillar Studio",
    metaDescription: "A 12-page telecom website with a CMS for seven products and custom forms, live four weeks after kickoff with every old link redirected.",
    brief: "DLP Africa already had customers using its site, so the new one had to replace it without breaking the links people already used.",
    did: "We designed 12 pages in Figma and built them in Framer, with a CMS for seven products and custom forms wired to GA4. Then we redirected the old site and checked every URL.",
    result: "Live four weeks after kickoff, with a walkthrough video and a handover document so DLP’s own team can run the site.",
    name: "DLP Africa",
    type: "Website redesign",
    year: "2026",
    card: '/work/dlp-card.webp',
    line: "A 12-page telecom site, live just four weeks after kickoff.",
    headline: "A telecom website redesigned in 12 pages and four weeks",
    intro:
      "DLP Africa already had customers using its site, so the job was bigger than making it look better. We designed 12 pages in Figma and built them in Framer, with a CMS for seven products and custom forms wired to GA4, then moved the old site across without losing a link.",
    facts: [
      { label: "Project", value: "Website redesign" },
      { label: "Industry", value: "Telecom and communications" },
      { label: "Scope", value: "12 pages, CMS, custom forms, GA4" },
    ],
    images: [
      { src: "/work/dlp-hero.webp", alt: "DLP Africa home page with the headline and hero banner", caption: "The home page leads with what the company does and a single Book a demo button." },
      { src: "/work/dlp-problems.webp", alt: "DLP Africa page listing four customer problems and the product that solves each", caption: "Four problems, each answered by one product, laid out so a buyer finds theirs fast." },
      { src: "/work/dlp-reach.webp", alt: "DLP Africa call to action inviting visitors to take the accessibility test", caption: "A full-width call to action turns a visitor into a lead with a three minute test." },
    ],
  },
  {
    slug: "swiftlyr",
    metaTitle: "Swiftlyr case study: SaaS website design | Pillar Studio",
    metaDescription: "A demo-led marketing site for a bulk-hauling platform, designed and built in three weeks with a role switcher and real product screens.",
    brief: "Explain a bulk-hauling platform clearly enough that every role in a fleet sees why it matters. The old site leaned on jargon and buried the demo button.",
    did: "A Framer marketing site with a demo-led hero, a three-step flow, a role switcher, feature cards, per-dispatch pricing, an FAQ and a CMS blog.",
    result: "Designed and built in three weeks.",
    name: "Swiftlyr",
    type: "Website design",
    year: "2024",
    card: '/work/swift-hero.webp',
    line: "A logistics site that explains itself, then books the demo.",
    headline: "A logistics site that explains a complex product at a glance",
    intro:
      "Swiftlyr is a bulk-hauling platform for construction teams. The old site leaned on jargon and buried the demo button. We designed and built a Framer marketing site in three weeks, with a demo-led hero, a role switcher and real product screens doing the explaining.",
    facts: [
      { label: "Project", value: "Website design and build" },
      { label: "Industry", value: "Logistics software" },
      { label: "Scope", value: "Framer site, CMS blog, pricing" },
    ],
    images: [
      { src: "/work/swift-hero.webp", alt: "Swiftlyr home page with Book Demo and Watch Video buttons", caption: "One line says what the product does. Book Demo and Watch Video sit side by side, with a real dispatch screen below." },
      { src: "/work/swift-how.webp", alt: "Swiftlyr three-step explanation of how the platform works", caption: "A three-step flow shows how the platform works without a wall of features." },
      { src: "/work/swift-roles.webp", alt: "Swiftlyr role switcher for dispatchers, foremen and fleet owners", caption: "A role switcher lets each buyer see what the product does for them." },
      { src: "/work/swift-features.webp", alt: "Swiftlyr feature cards", caption: "Feature cards stay short, so the page reads quickly on a phone from the job site." },
    ],
  },
  {
    slug: "ink-removal",
    metaTitle: "Ink Removal case study: directory website | Pillar Studio",
    metaDescription: "A tattoo removal directory built to rank in local search, with a cost calculator, state and city pages and clinic listings. See the build.",
    brief: "A national directory that makes tattoo removal research simple, so people can find clinics nearby, compare pricing and estimate their cost before booking.",
    did: "A Framer directory with a cost and session calculator, state and city pages, clinic spotlights, an Insights blog and paths for clinics to list, with local SEO built into the structure from the first template.",
    result: "Delivered over five months, working alongside the client’s engineering team.",
    name: "Ink Removal",
    type: "Directory website",
    year: "2026",
    card: '/work/ink-hero.webp',
    line: "A tattoo removal directory built to rank in local searches.",
    headline: "A tattoo removal directory built to rank in local search",
    intro:
      "Ink Removal helps people find clinics near them, compare real pricing and get a cost estimate before they book. We designed and built it in Framer with search visibility in the page structure from the first template, working alongside the client engineering team.",
    facts: [
      { label: "Project", value: "Directory website" },
      { label: "Industry", value: "Health and services" },
      { label: "Scope", value: "Framer build, local SEO, cost calculator" },
    ],
    images: [
      { src: "/work/ink-hero.webp", alt: "Ink Removal home page with two actions", caption: "The hero offers exactly two actions, find clinics near me or get a free pricing estimate, because those are the two questions people search for." },
      { src: "/work/ink-why.webp", alt: "Ink Removal section explaining why people choose the directory", caption: "Pricing, matching and trusted providers are explained in three plain cards." },
      { src: "/work/ink-calculator.webp", alt: "Ink Removal cost and session calculator", caption: "A calculator answers the first question, cost, in the one bright block on a monochrome site." },
      { src: "/work/ink-locations.webp", alt: "Ink Removal state and city clinic pages", caption: "State and city pages give every local search a page of its own." },
    ],
  },
  {
    slug: "gild-beauty-bar",
    metaTitle: "Gild Beauty Bar case study: salon website | Pillar Studio",
    metaDescription: "A calm, spacious website for a beauty studio that groups a long treatment menu the way clients ask for it and keeps booking one tap away.",
    brief: "Turn a long menu of lash, brow, facial, waxing and makeup treatments into a site that feels like the studio and gets people booked.",
    did: "A multipage Framer site with a treatments index, memberships, a blog the team edits and a Book Now button on every page.",
    name: "Gild Beauty Bar",
    type: "Website design",
    year: "2025",
    card: '/work/gild-hero.webp',
    line: "A beauty studio site where booking is one tap away, always.",
    headline: "A beauty studio site that feels calm and gets people booked",
    intro:
      "Gild Beauty Bar offers skincare, lash and brow treatments, waxing and makeup. A long treatment menu could read like any salon price list, so we designed a warm, spacious Framer site that groups the menu the way clients ask for it and keeps Book Now on every page.",
    facts: [
      { label: "Project", value: "Website design and build" },
      { label: "Industry", value: "Beauty and wellness" },
      { label: "Scope", value: "Multipage Framer site, blog, memberships" },
    ],
    images: [
      { src: "/work/gild-hero.webp", alt: "Gild Beauty Bar home page leading with signature treatments", caption: "The hero names lashes, brows, facials, massage and waxing first, so visitors see their treatment straight away." },
      { src: "/work/gild-services.webp", alt: "Gild Beauty Bar service cards listing treatments", caption: "Each card lists the treatments inside it, so nobody has to guess what is on offer." },
      { src: "/work/gild-collective.webp", alt: "Gild Beauty Bar membership section", caption: "The memberships get a section of their own, so regulars find the better deal without asking." },
      { src: "/work/gild-why.webp", alt: "Gild Beauty Bar reasons to choose the studio", caption: "Three reasons are told through care rather than claims, with generous space around them." },
    ],
  },
  {
    slug: "pixelworx-studio",
    metaTitle: "Pixelworx Studio case study: video studio site | Pillar Studio",
    metaDescription: "A Framer site for a London video studio, built in four weeks with the showreel leading, motion paced like an edit and pages that load fast.",
    brief: "Give a London video studio a website that matches the quality of its reel, without heavy video slowing the pages down.",
    did: "A multipage Framer site built with Studio Duo, with a showreel hero, film-panel case studies, a project CMS and clear routes to Work with us.",
    result: "Built in four weeks, with video lazy-loaded so only the footage in view is fetched.",
    name: "Pixelworx Studio",
    type: "Website build",
    year: "2024",
    card: '/work/pix-hero.webp',
    line: "A studio site where the showreel leads and pages load fast.",
    headline: "A studio site where the footage leads and the page stays fast",
    intro:
      "Pixelworx is a London video studio working across sport, brands and podcasts. Its reel was strong but its site felt like a template, and heavy video slowed every page. Working with Studio Duo, we built a Framer site in four weeks with motion paced like an edit.",
    facts: [
      { label: "Project", value: "Website build and motion" },
      { label: "Industry", value: "Video and creative studio" },
      { label: "Scope", value: "Framer site, project CMS, motion" },
    ],
    images: [
      { src: "/work/pix-hero.webp", alt: "Pixelworx home page with the showreel behind the wordmark", caption: "The reel fills the first screen, so the work introduces the studio before any interface does." },
      { src: "/work/pix-work.webp", alt: "Pixelworx case studies shown as full-width panels", caption: "Each project is a full-width panel with a title and one button, paced like an edit." },
      { src: "/work/pix-clients.webp", alt: "Pixelworx client logos grid", caption: "Client logos sit in a still grid, so the video keeps the attention." },
      { src: "/work/pix-quotes.webp", alt: "Pixelworx partner quotes in large type", caption: "Partner quotes get large centred type, a calm pause between two video-heavy sections." },
    ],
  },
  {
    slug: "lunderstorm",
    metaTitle: "Lunderstorm case study: IT services website | Pillar Studio",
    metaDescription: "A fast Framer site for an infrastructure provider, built in two weeks around the questions sceptical IT buyers ask, with a clear next step.",
    brief: "Sell compute, storage, backup and cloud to busy, sceptical IT buyers without a wall of acronyms.",
    did: "A fast Framer site with a two-action hero, proof points, solution panels, industry use cases, a delivery process, an FAQ and a closing assessment offer.",
    result: "Designed and built in two weeks.",
    name: "Lunderstorm",
    type: "Website design",
    year: "2025",
    card: '/work/lun-hero.webp',
    line: "An IT services website that makes the technical side clear.",
    headline: "An infrastructure provider site that explains the technical clearly",
    intro:
      "Lunderstorm is a hybrid infrastructure managed service provider, selling compute, storage, backup and cloud to busy, sceptical IT buyers. We designed and built a fast Framer site in two weeks, with short headlines and a structure built around the questions an IT lead actually asks.",
    facts: [
      { label: "Project", value: "Website design and build" },
      { label: "Industry", value: "IT infrastructure services" },
      { label: "Scope", value: "Framer site, solutions, industries, FAQ" },
    ],
    images: [
      { src: "/work/lun-hero.webp", alt: "Lunderstorm home page with a two-action hero", caption: "A dark, photographic hero with two actions establishes credibility in the first screen." },
      { src: "/work/lun-who.webp", alt: "Lunderstorm section with four proof points", caption: "Four proof points sit right under the hero, so a sceptical buyer sees evidence early." },
      { src: "/work/lun-solutions.webp", alt: "Lunderstorm solution panels", caption: "Solutions are laid out as scannable panels for someone comparing providers." },
      { src: "/work/lun-industries.webp", alt: "Lunderstorm industry cards", caption: "Each industry gets a numbered card with three plain outcomes, so a buyer finds their own case quickly." },
    ],
  },
  {
    slug: "raising-shasta",
    metaTitle: "Raising Shasta case study: nonprofit website | Pillar Studio",
    metaDescription: "A warm multipage nonprofit website with a clear path for families, donors, volunteers and partner organisations, built in Framer.",
    brief: "Speak to families, donors, volunteers and partner organisations at once, in a warm, plain voice with a clear first step for each.",
    did: "A multipage Framer site with pathways for each audience, programmes, events, a donate page, family forms and a contact form that routes by intent.",
    name: "Raising Shasta",
    type: "Website design",
    year: "2026",
    card: '/work/shasta-hero.webp',
    line: "A nonprofit site with a clear first step for every visitor.",
    headline: "A nonprofit website with a clear path for every kind of visitor",
    intro:
      "Raising Shasta is a community nonprofit in Shasta County, California. Its site has to help families find support and give donors, volunteers and partners an easy way to get involved. We designed and built a warm multipage Framer site with a front door for each audience.",
    facts: [
      { label: "Project", value: "Website design and build" },
      { label: "Industry", value: "Nonprofit and community" },
      { label: "Scope", value: "Multipage Framer site, donate page, forms" },
    ],
    images: [
      { src: "/work/shasta-hero.webp", alt: "Raising Shasta home page with the mission and three actions", caption: "A warm, sunny hero states the mission and offers three clear actions." },
      { src: "/work/shasta-pathways.webp", alt: "Raising Shasta pathways for families, donors, volunteers and organisations", caption: "Families, donors, volunteers and organisations each get a card in their own words." },
      { src: "/work/shasta-programs.webp", alt: "Raising Shasta programmes page", caption: "Programmes are explained in plain words, with generous space and friendly type." },
      { src: "/work/shasta-events.webp", alt: "Raising Shasta events page", caption: "Events sit on their own page, so a volunteer can see how to take part." },
    ],
  },
];
