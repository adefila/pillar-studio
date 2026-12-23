# Pillar Studio

Marketing site for a small web design agency. Astro 7 with React islands (`client:visible`), `motion` for animation. One page: `src/pages/index.astro`. Live at https://thepillarstudio.com.

Also read `AGENTS.md` (Astro dev server notes).

## Run it

- `npm install`, then `npm run dev`. The site runs at http://localhost:4500.
- `npx astro build` must pass before you push. Do not edit files while a build is running.
- Do not run `npx astro check`.

## Deploy

- Pushing to `main` deploys the live site automatically (Cloudflare Workers Builds, connected 23 Dec 2026). Check the result under Workers & Pages, pillar-studio, Deployments. If a build fails, deploy by hand: `npx astro build`, then `npx wrangler deploy`.
- Custom domains are set in `wrangler.jsonc`. Do not remove the `routes`.
- Work on a branch and open a pull request when two people are editing at the same time. Pull before you start.

## Design rules (the owner is strict about these)

- No eyebrow or kicker labels above headings.
- Flat colours only. No gradients, glows or metallic fills.
- Section h2 headings are 48px, Inter Tight, sentence case (first word capitalised only).
- Body text is 14px with 24px line height. Spacing follows an 8px grid.
- Letter spacing is tight (about -0.015em body, -0.04em headings).
- Text on black backgrounds is pure white (#ffffff).
- Buttons and nav links are sentence case, never uppercase.
- Buttons use the flood hover: the circle fills the pill and the arrow straightens. No white outline on hover.
- Reuse existing components (custom dropdown, pills, buttons). Never use a native select.
- Icons are Lucide-style inline SVG.
- Prefer spacing over boxes and borders.
- Palette lives in `src/styles/global.css`: orange `#de542d`, ink `#14110f`, off-white cream `#f6f2ea`, sand and stone tones.
- Pillar and column motif: `src/components/Col.astro` and `.col3d` in `global.css`.

## Images

- Photos live in `public/photos` as WebP. Convert new ones to WebP and keep each under about 400 KB.
- Most photos are drawn through the glass canvas effect (`src/scripts/glass.ts`).

## Mobile

- Test at 375px, 768px and desktop. The page must never scroll sideways.
- Wide rows (process cards, FAQ tabs, compare table) scroll horizontally on small screens with a slim orange custom scrollbar.
- In grid layouts that contain scrolling rows, use `minmax(0, 1fr)` so the row cannot widen the page.

## Placeholder content to replace before launch

- Testimonials: names, companies, quotes, portraits (stock photos) and company logo marks are invented.
- Numbers: "40+ sites launched", "98 Lighthouse score", work-card metrics.
- Prices ($2,500, $4,000, $1,800 a month), timings and policies in the FAQ.
- Contact email `hello@pillarstudio.com` and the contact form endpoint (`PUBLIC_FORM_ENDPOINT` is not set, so the form falls back to opening the visitor's email app).
- Work cards are drawn mockups, not real client projects.

## Conversion copy rules

- Main call to action is "Book a free call". Do not use "Get an estimate": prices are fixed after the first call, not estimated.
- Lead with what the client gets (more enquiries, fast launch, fixed price), not with what we are.
- Keep claims consistent across the page: about three weeks for most sites, fixed price after the first call, free first call.
