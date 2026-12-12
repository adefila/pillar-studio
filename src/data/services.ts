// Service pages. Prices and timings match the pricing section and FAQ.
export interface Service {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  name: string;
  photo: string;
  band: string;
  short: string;
  intro: string;
  time: string;
  price: string;
  included: string[];
  steps: { title: string; text: string }[];
  fit: string[];
}

export const services: Service[] = [
  {
    slug: 'website-design',
    metaTitle: "Website design for small businesses | Pillar Studio",
    metaDescription: "Website design that explains what you do in seconds and makes the next step obvious. Strategy, copy direction and custom layouts, from $2,500.",
    photo: '/photos/about-1.webp',
    band: '/photos/proc-2.webp',
    name: 'Website design',
    short: 'Strategy, copy direction and custom layouts built around one clear path to a booked call.',
    intro:
      'A good website explains what you do in a few seconds and makes the next step obvious. We plan the message first, then design pages around it, so visitors know what you offer and how to reach you.',
    time: 'Two to three weeks',
    price: 'From $2,500',
    included: [
      'A short brief and a plan for the message of each page',
      'Copy direction, and edits to the words you already have',
      'Custom layouts for the key pages, reviewed with you',
      'Mobile and tablet versions of every page',
      'Two rounds of changes at each stage',
      'One clear call to action on every page',
    ],
    steps: [
      { title: 'Plan', text: 'We agree the goal, the audience and what each page has to say.' },
      { title: 'Design', text: 'You review layouts for the key pages and request changes before anything is built.' },
      { title: 'Hand over', text: 'Final files, a style guide for the pages and a walkthrough of how it fits together.' },
    ],
    fit: [
      'Your site looks weaker than the business behind it',
      'Visitors arrive but few of them call or book',
      'You are launching and want it to look right from day one',
    ],
  },
  {
    slug: 'builds',
    metaTitle: "No-code and custom website builds | Pillar Studio",
    metaDescription: "Fast, editable website builds in a no-code tool or custom code, whichever fits your needs. Approved design to live site in weeks, with a handover.",
    photo: '/photos/proc-3.webp',
    band: '/photos/proc-4.webp',
    name: 'No-code and custom builds',
    short: 'Built no-code or coded from scratch, fast, accessible and yours to edit without us.',
    intro:
      'Once the design is approved we build it. Some sites suit a no-code tool, others are better coded from scratch. We pick the one that fits what you need, and you end up with a site that loads fast and that you can edit yourself.',
    time: 'Two to three weeks',
    price: 'From $4,000 for a full website',
    included: [
      'A build that matches the approved design',
      'Fast loading, with images sized and compressed',
      'Search-ready pages: titles, descriptions and clean structure',
      'Accessible colours, text sizes and keyboard use',
      'A simple editor for text, images and pages',
      'A short walkthrough video for your team',
    ],
    steps: [
      { title: 'Build', text: 'We turn the approved layouts into a working site on a private preview.' },
      { title: 'Review', text: 'You click through it on your phone and computer and send changes.' },
      { title: 'Launch', text: 'We connect your domain, check everything and go live.' },
    ],
    fit: [
      'You need to update text and photos without calling a developer',
      'Page speed matters for your search ranking or your ads',
      'You want to own the site, not rent it',
    ],
  },
  {
    slug: 'brand-identity',
    metaTitle: "Brand identity design | Pillar Studio",
    metaDescription: "Logo, colours and type, plus written guidelines, so your site, documents and social posts all look like they come from the same place.",
    photo: '/photos/about-3.webp',
    band: '/photos/about-2.webp',
    name: 'Brand identity',
    short: 'Logo, colour and type systems that make everything after them feel consistent.',
    intro:
      'A brand is the set of choices people recognise you by. We design the logo, colours and type, and write down how to use them, so your site, documents and social posts all look like they come from the same place.',
    time: 'Three to five weeks',
    price: 'Fixed price after the first call',
    included: [
      'A short discovery on what you stand for and who you serve',
      'Logo in the formats you need',
      'Colour and type system with rules for use',
      'Simple brand guidelines you can hand to anyone',
      'Two rounds of changes at each stage',
      'Files ready for web, print and social',
    ],
    steps: [
      { title: 'Discover', text: 'We learn the business, the customer and what makes you different.' },
      { title: 'Explore', text: 'You see a small number of clear directions and choose one.' },
      { title: 'Finish', text: 'We refine the chosen direction and package the files and guidelines.' },
    ],
    fit: [
      'Your logo or colours were never properly designed',
      'You are about to build a website and want the brand settled first',
      'Your materials look different everywhere you use them',
    ],
  },
  {
    slug: 'care-and-growth',
    metaTitle: "Website care and monthly partner plan | Pillar Studio",
    metaDescription: "A small team on call after launch for updates, new pages and speed checks, on a $1,800 monthly plan you can cancel with a month’s notice.",
    photo: '/photos/proc-4.webp',
    band: '/photos/proc-1.webp',
    name: 'Care and growth',
    short: 'Monthly updates, speed checks and small improvements once you are live.',
    intro:
      'A site needs looking after once it is live. On the Partner plan the same small team stays on call for updates, new pages and checks, so the site keeps up with the business.',
    time: 'Ongoing, monthly',
    price: '$1,800 a month',
    included: [
      'Updates and new pages when you need them',
      'Regular speed and link checks',
      'Small improvements to pages that are not converting',
      'A reply within one working day',
      'A short progress note every Thursday',
      'Cancel with a month\'s notice',
    ],
    steps: [
      { title: 'Set up', text: 'We agree what the first month should cover and how to send requests.' },
      { title: 'Work', text: 'Requests go into a shared chat and are done in order of priority.' },
      { title: 'Review', text: 'Each month we look at what changed and plan the next one.' },
    ],
    fit: [
      'You launched and now need small changes every week',
      'You would rather not manage a freelancer or a long contract',
      'You want someone to notice problems before your customers do',
    ],
  },
];
