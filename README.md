# Aguilera Lawn Service — website

A clean, fast, mobile-first marketing site for **Aguilera Lawn Service**, a locally
owned lawn-care business serving **Yadkin County & Surry County, North Carolina**.
This is an enhanced rebuild of the business's old GoDaddy Website Builder page.

Built with **Astro 6 + Tailwind CSS v4**, matching the conventions of the sibling
`smokin-rail-bbq` project in this repo.

## Stack

- **Astro 6** — static output, zero client JS except small per-component scripts
  (before/after sliders, form validation).
- **Tailwind CSS v4** via `@tailwindcss/vite` (theme tokens live in
  `src/styles/global.css` under `@theme`).
- **TypeScript** (`astro/tsconfigs/strict`) with path aliases
  `@data @layouts @components @assets @styles`.
- **`astro:assets`** for optimized, responsive WebP images.

## Project layout

```
src/
  data/site.ts          ← ALL real business content (single source of truth)
  layouts/Layout.astro  ← HTML shell, SEO/OG meta, LocalBusiness JSON-LD
  styles/global.css     ← brand theme tokens + base styles + button primitives
  components/            ← one component per page section
  pages/index.astro     ← composes the sections
  assets/                ← real job photos (optimized at build time)
public/                 ← favicon.svg, og.jpg
```

### Sections

Hero · About · Services · Service Area · Before & After gallery · Reviews · Contact

Plus a sticky mobile call/text/estimate bar.

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # static build → ./dist
npm run preview   # preview the build
```

## Images

The real before/after job photos and finished-lawn beauty shots live in `images/`
and are copied into `src/assets/` (where `astro:assets` can optimize them). To
re-fetch them from the GoDaddy CDN, run `bash download-images.sh` and re-copy:

```bash
bash download-images.sh && cp images/*.jpg src/assets/
```

## Brand

- Primary green `#4CAD49` (deepened to `#3f9b3c` for AA white-on-green), a deeper
  forest green for depth/footer, warm cream backgrounds, charcoal text.
- Headings: **Sora**; body: **Nunito Sans** (Google Fonts).
- Simple leaf wordmark created in `Nav.astro` / `favicon.svg` (no real logo exists).

## Content & accuracy

All copy, services, reviews, phone, email and service area come from the real
business (see `content.md`). No invented prices, awards, stats, or hours — the
original site publishes no business hours, so the site says "call or text anytime."

## TODO before launch

- **Wire the estimate form.** `src/components/Contact.astro` currently validates
  client-side and shows a confirmation only. Set the form `action` to a real
  endpoint (e.g. a [Formspree](https://formspree.io) form id) and remove the
  `e.preventDefault()` demo line in its script so it actually POSTs.
- Remove the **"for testing purposes only"** banner in `Layout.astro` when going live.
- Optionally confirm image usage rights and add any newer job photos to
  `src/assets/` + `src/data/site.ts` (`beforeAfter`).
- Set the real production domain in `astro.config.mjs` (`site:`) if it changes.

## Deploy

Static output deploys to Cloudflare (config in `wrangler.jsonc`, `assets` →
`./dist`). Any static host works — just serve `./dist`.
