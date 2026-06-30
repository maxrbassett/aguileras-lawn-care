# Claude Code Build Prompt — Aguilera Lawn Service (ENHANCE)

## ⚙️ TECH STACK — match the `smokin-rail-bbq` sibling folder (authoritative — overrides any stack mention below)

Copy the exact stack and project conventions of `../smokin-rail-bbq` in this same `BusinessSites` repo; use it as the canonical scaffold. Do NOT introduce a different framework.

- **Astro 6** (`"astro": "^6"`, `"type": "module"`). Scripts: `dev: astro dev`, `build: astro build`, `preview: astro preview`.
- **Tailwind CSS v4** via the `@tailwindcss/vite` plugin (NOT `@astrojs/tailwind`). In `astro.config.mjs`: `vite: { plugins: [tailwindcss()] }`, plus `compressHTML: true` and a real `site:` URL.
- **TypeScript** — `tsconfig.json` extends `astro/tsconfigs/strict` with path aliases `@data/* @layouts/* @components/* @assets/* @styles/*`.
- **Styling/theming** — a single `src/styles/global.css` starting with `@import "tailwindcss";`, then a `@theme { … }` block of brand color + font tokens (CSS custom properties), then `@layer base` resets. Put this business's palette (see Brand Notes) in the tokens; don't hardcode colors in components.
- **Structure (mirror smokin-rail-bbq):** `src/layouts/Layout.astro` (HTML shell, SEO/meta, global.css import, JSON-LD LocalBusiness); `src/components/*.astro` (one per page section); `src/data/site.ts` (ALL business info centralized — pull values from `content.md`); `src/assets/` (optimized images via `astro:assets` `<Image/>`) and `public/` (`favicon.svg`, `og.jpg`); `src/pages/index.astro` composes the sections.
- **Deploy** — static output on Cloudflare via `wrangler.jsonc` (`"assets": { "directory": "./dist" }`). Keep `.gitignore`: `node_modules/ dist/ .astro/ .DS_Store`.

Match smokin-rail-bbq's quality bar: cohesive theme tokens, AA-accessible, fast, mobile-first, semantic HTML, real content only — NO AI-slop, no lorem ipsum, no generic template feel.

## Mission
Rebuild and **enhance** the existing website for **Aguilera Lawn Service**, a locally owned lawn-care business serving Yadkin County and Surry County, North Carolina. The current site is a dated GoDaddy Website Builder page. Produce a clean, professional, conversion-focused replacement that keeps all the real content but presents it far better.

Use ONLY the real content in `content.md` (in this folder) and the real job photos referenced there. Do not invent services, reviews, prices, addresses, or hours. Where `content.md` says "Not found," omit gracefully — never fabricate.

## Tech Stack
- **Astro + Tailwind CSS** (the reference example folder `smokin-rail-bbq` was not present; default stack applies). Static site, no backend.
- Mobile-first, fast, accessible, SEO-friendly (proper `<title>`, meta description, Open Graph, and `LocalBusiness` JSON-LD with phone, service areas, and 5-star aggregate from the three reviews).
- Single-page scroll layout is fine, with anchored nav; or a small multi-page Astro site (Home / Services / Gallery / Contact). Either is acceptable — prioritize a smooth mobile experience.

## Brand & Visual Direction
- **Primary green:** `#4CAD49` (from the existing site). Pair with a deeper green for headers/depth and a warm cream/off-white neutral; charcoal text. Green/outdoorsy, fresh, trustworthy — NOT corporate, NOT generic.
- Friendly sans-serif for body; sturdy display face for headings.
- Create a simple **text wordmark logo** ("Aguilera Lawn Service" with a small leaf/blade mark) — no real logo exists.
- Real photography leads. Avoid stocky filler and any AI-generated-looking imagery. **No AI slop**: no lorem ipsum, no fake stats, no invented awards, no generic "we are passionate about excellence" filler.

## Images
- See the image manifest in `content.md`. Photos were NOT downloaded (build environment blocked the CDN). Download them at build time from the CDN base `https://img1.wsimg.com/isteam/ip/66f5cd76-08e7-4c83-a8ec-02db38e80e66/<filename>/:/rs=w:1600` into `./images/`, then reference locally and optimize (Astro `<Image>` / responsive sizes).
- Use the real **before/after pairs** (Speaks St, Speer Bridge, Harris, Pauling front/back/side/shed/corner) for the gallery.
- Use the two finished-lawn beauty shots (`3295BC30...jpeg`, `2C41A7E3...jpeg`) for the hero and gallery. **Replace the current GoDaddy stock hero** with one of these real shots.
- If a photo fails to download, fall back gracefully (don't ship broken images).

## Required Sections
1. **Hero** — real lawn photo background, business name + tagline ("Let us take care of the hard work while you enjoy the results."), and a prominent **"Get a Free Estimate"** CTA plus a **Call/Text (336) 463-6190** button. Include trust badges: Fully Insured · Free Estimates · Contact-Free Payments.
2. **Services** — scannable cards from the real list: Lawn Mowing & Trimming; Edging; Bush & Small-Tree Trimming; Mulch & Pine Straw; Seeding; Weed Control; Aeration & Fertilization; Leaf Removal; Yard Cleanup & Hauling; Regular Maintenance Schedules. Short benefit-oriented copy per card (grounded in the site's real "detail oriented" / "take back your weekends" messaging).
3. **Service Area** — clearly list Yadkin County and Surry County, and the towns served (Yadkinville, Elkin, Winston-Salem, Clemmons, and surrounding areas). Optional simple map graphic. Note Home Office: Elkin, NC.
4. **Gallery / Before-After** — true before/after presentation (image-comparison slider or paired tiles) with location captions from the manifest. This is a key differentiator — make it shine.
5. **Reviews** — show all three real testimonials in full (Daniel H. 3/12/2020, Joyce T. 5/18/2021, Wesley M. 9/1/2020), each with 5 stars, the reviewer name, and source (Yelp / Google). Link out to the Yelp page (https://www.yelp.com/biz/6xCYxxGkebXyN9pH57mLOg).
6. **Contact** — a "Get a Free Estimate" form (name, phone, email, address/town, service needed, message) wired to email or a static-form service (e.g., Formspree placeholder clearly marked), PLUS click-to-call/text `(336) 463-6190` and `aguileralawn@gmail.com`. Repeat trust badges. No hours are published — omit hours or say "Call or text anytime for a free estimate."
- **Sticky mobile call/text bar** at the bottom on small screens.

## Specific Improvements (from the critique — implement these)
- Replace repeated "Locally owned small business" filler and the stock hero with a real wordmark + real job photo.
- Add the missing **quote/estimate form** and sticky call/text CTA (biggest conversion gap).
- Expand the comma-list services into proper benefit-driven cards.
- Build a labeled **before/after gallery** instead of the unlabeled carousel.
- Show **full, readable reviews** with source + stars instead of truncated snippets.
- Make **service area explicit** with town names for local SEO.
- Add proper SEO metadata + `LocalBusiness` schema; clean, modern, mobile-first styling throughout.

## Constraints
- Real content only (see `content.md`). Mark any placeholder (e.g., form endpoint) clearly as TODO.
- Keep it lightweight and fast; clean semantic HTML; accessible (alt text on every photo, sufficient color contrast on the green).
- Deliver a runnable Astro project in this folder with the `images/` assets downloaded.
