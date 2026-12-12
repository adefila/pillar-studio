// Articles. General advice only: no client results or market statistics are claimed.
export interface Article {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  iso: string;
  title: string;
  photo: string;
  summary: string;
  date: string;
  read: string;
  body: { h?: string; p: string[] }[];
}

export const articles: Article[] = [
  {
    slug: 'what-a-small-business-website-costs',
    metaTitle: "What a small business website costs | Pillar Studio",
    metaDescription: "The five things that move the price of a website, and how to stop a quote growing after you sign. Plain advice from a small web design studio.",
    iso: '2026-12-10',
    photo: '/photos/proc-3.webp',
    title: 'What a small business website costs, and what changes the price',
    summary: 'The five things that move the price of a website, and how to keep a quote from growing after you sign.',
    date: 'December 10, 2026',
    read: '4 min read',
    body: [
      {
        p: [
          'Two websites can look similar and cost very different amounts. The price is rarely about how pretty it is. It is about how much work sits behind it.',
        ],
      },
      {
        h: 'The five things that move the price',
        p: [
          'Number of pages. Five pages and thirty pages are different projects, even if the design is the same.',
          'Who writes the words. If you supply finished copy, the job is shorter. If the studio has to write or heavily edit it, that is extra work and should be quoted.',
          'Custom design or a template. A custom design starts from your message. A template starts from someone else\'s layout and bends it to fit.',
          'Features. Booking, payments, member areas and integrations each add build and testing time.',
          'How much you want to edit yourself. A simple editor for text and images is cheap to include. A full content system with many page types is not.',
        ],
      },
      {
        h: 'Keeping a quote from growing',
        p: [
          'Ask for a fixed price after the first call, not an hourly rate. Ask what is not included, such as hosting, stock photos and paid plugins. Ask how many rounds of changes are in the price.',
          'Our own prices start at $2,500 for a landing page and $4,000 for a full website, fixed after the first call, with hosting and extras listed in the proposal.',
        ],
      },
    ],
  },
  {
    slug: 'what-to-send-before-your-first-design-call',
    metaTitle: "What to send before a design call | Pillar Studio",
    metaDescription: "A short list that makes your first design call useful: your goal, three sites you like and what you already have, plus what you can skip.",
    iso: '2026-12-08',
    photo: '/photos/about-1.webp',
    title: 'What to send before your first design call',
    summary: 'A short list that makes the first call useful: your goal, three sites you like and what you already have.',
    date: 'December 8, 2026',
    read: '3 min read',
    body: [
      {
        p: ['You do not need a brief or a budget document. A few notes make the first call faster and the quote more accurate.'],
      },
      {
        h: 'What helps most',
        p: [
          'One sentence on the goal. For example: more booked appointments, or a site that makes a new service look serious.',
          'Three websites you like, and one line on what you like about each. Layout, tone and speed all count.',
          'What you already have: a logo, brand colours, photos, old copy and the current site address.',
          'Who decides. Name the person who will approve the design and how quickly they can give feedback.',
          'Any date that matters, such as a launch event or a campaign.',
        ],
      },
      {
        h: 'What you can leave out',
        p: [
          'You do not need to know the pages, the tools or the technical side. Planning those is our job, and we will agree them with you before the design starts.',
        ],
      },
    ],
  },
  {
    slug: 'is-your-homepage-doing-its-job',
    metaTitle: "Is your homepage working? A 5-second test | Pillar Studio",
    metaDescription: "Show your homepage to someone for five seconds, then ask three questions. A simple test, how to read the answers and the common fixes.",
    iso: '2026-12-05',
    photo: '/photos/proc-2.webp',
    title: 'Is your homepage doing its job? A five-second test',
    summary: 'Show your homepage to someone for five seconds, then ask three questions. How to read the answers.',
    date: 'December 5, 2026',
    read: '3 min read',
    body: [
      {
        p: ['Your homepage has one job in its first few seconds: tell a stranger what you do, who it is for and what to do next.'],
      },
      {
        h: 'The test',
        p: [
          'Show the homepage to someone who does not know your business. After five seconds, hide it and ask: What does this company do? Who is it for? What would you do next?',
          'If they can answer all three, the top of your page is working. If they hesitate on any, that is the part to fix first.',
        ],
      },
      {
        h: 'Common fixes',
        p: [
          'Replace a clever headline with a plain one that names the service and the customer.',
          'Give the page one main button, with the same wording everywhere, such as Book a free call.',
          'Move proof near the top: real photos, real work and real client names, if you can use them.',
          'Check the page on a phone. Most first visits happen there, and buttons that are hard to tap lose enquiries.',
        ],
      },
    ],
  },
];
