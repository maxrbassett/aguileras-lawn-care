/**
 * Single source of truth for site copy — Aguilera Lawn Service.
 *
 * Aguilera Lawn Service is a locally owned lawn-care business serving Yadkin
 * County and Surry County, North Carolina, run by owner/operator Adan Aguilera
 * (with Krista handling estimates). This file holds the real, public-facing
 * content sourced from the business's existing GoDaddy site
 * (https://aguileralawnservice.com), its Yelp listing, and the Housecall Pro
 * reviews widget, as of June 2026.
 *
 * Real content only — no invented services, prices, awards or stats. Where the
 * source site says "not found" (e.g. business hours, street address) the field
 * is omitted rather than guessed.
 */

export interface ServiceCard {
  /** Short title for the card */
  title: string;
  /** Benefit-oriented copy grounded in the site's real messaging */
  desc: string;
  /** Inline SVG path data / emoji used as the card mark */
  icon: string;
}

export interface BeforeAfterPair {
  id: string;
  /** Caption shown under the comparison */
  label: string;
  /** Basenames (no extension) of the before/after photos in src/assets */
  before: string;
  after: string;
  /** Alt text for each frame */
  beforeAlt: string;
  afterAlt: string;
}

export interface Review {
  name: string;
  date: string;
  /** Where the review was posted */
  source: 'Yelp' | 'Google';
  /** Reviewer town, when known */
  town?: string;
  stars: number;
  quote: string;
}

// --- Identity ------------------------------------------------------------------
export const name = 'Aguilera Lawn Service';
export const shortName = 'Aguilera';
export const positioning = 'Locally owned lawn care · Yadkin & Surry County, NC';

export const heroTagline =
  'Let us take care of the hard work while you enjoy the results.';
export const heroSubhead =
  'Detail-oriented lawn care for Yadkin and Surry County. Mowing, trimming, mulch, cleanup and more — done right, so you can take back your weekends.';

// --- Navigation ----------------------------------------------------------------
export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Service Area', href: '#area' },
  { label: 'Before & After', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Free Estimate', href: '#contact' },
];

// --- Contact / location --------------------------------------------------------
export const phone = '(336) 463-6190';
export const phoneTel = '+13364636190';
export const phoneSms = '+13364636190';
export const email = 'aguileralawn@gmail.com';

// Home office only — no public street address is published.
export const homeOffice = { city: 'Elkin', state: 'NC' };
export const homeOfficeLine = `${homeOffice.city}, ${homeOffice.state}`;

export const links = {
  yelp: 'https://www.yelp.com/biz/6xCYxxGkebXyN9pH57mLOg',
};

// People named on the live site / in reviews.
export const owner = 'Adan Aguilera';
export const estimatesContact = 'Krista';

// --- Trust badges (verbatim from the live site) --------------------------------
export const trustBadges = ['Fully Insured', 'Free Estimates', 'Contact-Free Payments'];

// --- About ---------------------------------------------------------------------
export const about = {
  eyebrow: 'Locally owned, detail-driven',
  title: 'Your locally owned small business works harder.',
  paragraphs: [
    'Aguilera Lawn Service is a locally owned lawn-care business serving Yadkin County and Surry County, North Carolina. We pay special attention to the details of our work to ensure the complete satisfaction of every client — your lawn properly mowed, trimmed and edged, every visit.',
    'Lawns are beautiful, but lawn care can be tedious. Let us take care of the hard work while you enjoy the results. Take back your weekends and call or text us for your free estimate.',
  ],
  highlights: [
    'Detail-oriented service, complete-satisfaction focus',
    'Fully insured & contact-free payments',
    'Free, no-pressure estimates by call or text',
  ],
};

// --- Services ------------------------------------------------------------------
// Expanded from the site's real comma-list into benefit-driven cards. Copy is
// grounded in the existing "detail oriented" / "take back your weekends"
// messaging — no invented services.
export const servicesIntro =
  'Everything your yard needs, from a one-time cleanup to a season-long maintenance schedule. Real, hands-on work — not a franchise.';

export const services: ServiceCard[] = [
  {
    title: 'Lawn Mowing & Trimming',
    desc: 'Clean, even cuts and tidy trimming around every edge, bed and obstacle — the foundation of a great-looking yard.',
    icon: '🌱',
  },
  {
    title: 'Edging',
    desc: 'Crisp, defined borders along walks, drives and beds that make the whole lawn look finished and cared for.',
    icon: '✂️',
  },
  {
    title: 'Bush & Small-Tree Trimming',
    desc: 'Shrubs and small trees shaped and tidied so your landscape stays neat, healthy and in proportion.',
    icon: '🌳',
  },
  {
    title: 'Mulch & Pine Straw',
    desc: 'Fresh mulch and pine-needle installation to protect beds, hold moisture and give the yard a clean, polished look.',
    icon: '🪵',
  },
  {
    title: 'Seeding',
    desc: 'Overseeding to fill in thin and bare spots, so you build toward a thicker, greener lawn over time.',
    icon: '🌾',
  },
  {
    title: 'Weed Control',
    desc: 'Targeted weed removal and control to keep beds and turf looking clean and let your grass win the space.',
    icon: '🌿',
  },
  {
    title: 'Aeration & Fertilization',
    desc: 'Loosen compacted soil and feed the lawn so roots breathe, water soaks in, and color comes back strong.',
    icon: '💧',
  },
  {
    title: 'Leaf Removal',
    desc: 'Fall leaf cleanup that clears the yard before matted leaves smother the grass underneath.',
    icon: '🍂',
  },
  {
    title: 'Yard Cleanup & Hauling',
    desc: "Has it been a while? We clear out overgrown plants and weeds and haul the mess away to give you a better place to start from.",
    icon: '🧹',
  },
  {
    title: 'Regular Maintenance',
    desc: 'Set up a recurring schedule for your yard and never think about it again — we keep it looking its best all season.',
    icon: '📅',
  },
];

// --- Service area --------------------------------------------------------------
export const area = {
  eyebrow: 'Where we work',
  title: 'Proudly serving Yadkin & Surry County',
  intro:
    'Based out of Elkin, NC, we keep yards looking their best across two counties and the surrounding towns. Not sure if you’re in range? Call or text — we’ll let you know.',
  counties: ['Yadkin County', 'Surry County'],
  towns: ['Yadkinville', 'Elkin', 'Winston-Salem', 'Clemmons', 'and surrounding areas'],
};
// Plain place names for schema / SEO.
export const areaServed = ['Yadkinville', 'Elkin', 'Winston-Salem', 'Clemmons'];

// --- Before & After gallery ----------------------------------------------------
// Real customer before/after job photos from the existing site's gallery.
export const galleryIntro =
  'Real yards, real results. Drag the slider on each project to see the before and after — every one is our own work for a local customer.';

export const beforeAfter: BeforeAfterPair[] = [
  {
    id: 'speaks-st',
    label: 'Speaks St — overgrown lot cleared and cleaned up',
    before: 'speaks-st-before',
    after: 'speaks-st-after',
    beforeAlt: 'Overgrown yard on Speaks St before Aguilera Lawn Service cleanup',
    afterAlt: 'The same Speaks St yard after cleanup, mowed and tidy',
  },
  {
    id: 'speer-bridge',
    label: 'Speer Bridge — cleared and mowed',
    before: 'speer-bridge-before',
    after: 'speer-bridge-after',
    beforeAlt: 'Speer Bridge property overgrown before lawn service',
    afterAlt: 'Speer Bridge property after mowing and cleanup',
  },
  {
    id: 'harris',
    label: 'Harris property — full yard reset',
    before: 'harris-before',
    after: 'harris-after',
    beforeAlt: 'Harris property yard before lawn care work',
    afterAlt: 'Harris property after a full yard cleanup and mow',
  },
  {
    id: 'pauling-front',
    label: 'Pauling — front yard',
    before: 'pauling-front-before',
    after: 'pauling-front-after',
    beforeAlt: 'Pauling front yard before lawn service',
    afterAlt: 'Pauling front yard after mowing and trimming',
  },
  {
    id: 'pauling-back',
    label: 'Pauling — back yard',
    before: 'pauling-back-before',
    after: 'pauling-back-after',
    beforeAlt: 'Pauling back yard before lawn service',
    afterAlt: 'Pauling back yard after cleanup and mow',
  },
  {
    id: 'pauling-side',
    label: 'Pauling — side yard',
    before: 'pauling-side-before',
    after: 'pauling-side-after',
    beforeAlt: 'Pauling side yard before lawn service',
    afterAlt: 'Pauling side yard after cleanup and mow',
  },
  {
    id: 'pauling-corner',
    label: 'Pauling — corner',
    before: 'pauling-corner-before',
    after: 'pauling-corner-after',
    beforeAlt: 'Pauling corner overgrown before clearing',
    afterAlt: 'Pauling corner cleared and tidy',
  },
];

// Standalone finished-lawn beauty shots (hero + accents).
export const showcase = {
  hero: 'lawn-brick-home',
  heroAlt:
    'A freshly mowed lawn at a brick home with new pine straw in the beds and neatly trimmed shrubs',
  second: 'lawn-manicured',
  secondAlt: 'A manicured residential lawn mowed in clean, even rows',
};

// --- Reviews -------------------------------------------------------------------
// Three real 5-star testimonials captured from the site's reviews widget / Yelp.
// Quotes are as exposed by the source (truncated there); link out for the full text.
export const reviewsIntro =
  'Neighbors across Yadkin and Surry County trust Adan and the team. Here’s what a few of them had to say.';

export const reviews: Review[] = [
  {
    name: 'Daniel H.',
    date: 'March 12, 2020',
    source: 'Yelp',
    town: 'Yadkinville',
    stars: 5,
    quote:
      "I couldn't be more pleased with the Spring lawn cleaning and mowing Adan did for me. He is very professional, courteous and friendly and took the time to make sure he understood everything I needed.",
  },
  {
    name: 'Joyce T.',
    date: 'May 18, 2021',
    source: 'Yelp',
    town: 'Winston-Salem',
    stars: 5,
    quote:
      'I am ecstatic with the work that Adan and his team did for us! He and his entire team are very professional and courteous. They fully understood what we wanted done and accomplished it flawlessly.',
  },
  {
    name: 'Wesley M.',
    date: 'September 1, 2020',
    source: 'Google',
    town: 'Elkin',
    stars: 5,
    quote:
      'My wife and I were in urgent need of lawn care. We called Adan and Krista and they responded immediately. They came to our home the next day to give us an estimate and completed the job the same day.',
  },
];

export const ratingValue = 5;
export const reviewCount = reviews.length;

// --- Contact / estimate form ---------------------------------------------------
export const contact = {
  eyebrow: 'No-pressure & free',
  title: 'Get a free estimate',
  intro:
    'Tell us a little about your yard and how to reach you, and we’ll get back to you with a free estimate. Prefer to talk now? Call or text anytime — there are no published hours, so reach out whenever works for you.',
  serviceOptions: [
    'Lawn mowing & trimming',
    'Edging',
    'Bush & small-tree trimming',
    'Mulch & pine straw',
    'Seeding',
    'Weed control',
    'Aeration & fertilization',
    'Leaf removal',
    'Yard cleanup & hauling',
    'Regular maintenance schedule',
    'Something else',
  ],
};

// --- SEO -----------------------------------------------------------------------
export const seo = {
  title: 'Aguilera Lawn Service | Lawn Care in Yadkin & Surry County, NC',
  description:
    'Aguilera Lawn Service — locally owned, detail-oriented lawn care in Yadkin & Surry County, NC. Mowing, trimming, edging, mulch, pine straw, seeding, weed control, aeration, leaf removal & yard cleanup. Fully insured. Free estimates — call or text (336) 463-6190.',
};
