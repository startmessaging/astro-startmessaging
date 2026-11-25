/**
 * /ng pages are in English, like the root site, and most are the root page with
 * only the signup CTA swapped for "Contact Sales". Those canonicalise to the
 * root URL and drop out of the hreflang cluster and the sitemap, so the two
 * copies stop competing. Pages listed here carry Nigeria-specific content
 * (NDPA legal terms, the partner programme, pricing without SMS) and stay
 * self-canonical. The /ng home and Nigeria blog posts are separate routes and
 * are not affected. Plain .mjs so astro.config.mjs can import it.
 */
export const NG_OWN_PAGES = [
  'pricing',
  'get-started',
  'partners',
  'privacy-policy',
  'refund-policy',
  'terms-of-use',
  'account-deletion',
];

/** True when /ng/<slug> repeats the root page /<slug>. */
export const ngRepeatsRoot = (slug) => !NG_OWN_PAGES.includes(slug);
