// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'url';
import { resolve, dirname } from 'path';
import { readFileSync, readdirSync } from 'fs';
import vercel from '@astrojs/vercel';

const __dirname = dirname(fileURLToPath(import.meta.url));

import mdx from '@astrojs/mdx';
import remarkGfm from 'remark-gfm';
import { remarkContentTokens } from './src/lib/content-tokens.mjs';
import { ngRepeatsRoot } from './src/lib/ng-pages.mjs';
import { cloudflareBuild } from './src/lib/cloudflare-build.mjs';
import { scheduledBlogPosts, remarkUnlinkScheduled } from './src/lib/scheduled.mjs';

/* ------------------------------------------------------------------ */
/*  Content date map — built once at config-load time (sync fs reads) */
/* ------------------------------------------------------------------ */

const SITE = 'https://startmessaging.com';
/** `DEPLOY_TARGET=cloudflare astro build` builds for Workers; anything else is Vercel. */
const ON_CLOUDFLARE = process.env.DEPLOY_TARGET === 'cloudflare';
const ALL_COUNTRIES = ['in', 'br', 'mx', 'id', 'ae', 'tr', 'ng'];
const DEFAULT_COUNTRY = 'in';

/**
 * Reads every page JSON and blog MDX to build a Map<urlPath, YYYY-MM-DD>.
 * urlPath is the pathname without leading/trailing slashes, e.g. "br/pricing".
 */
function buildContentDateMap() {
  /** @type {Map<string, string>} */
  const dateMap = new Map();

  // --- Pages (JSON manifests) ---
  const pagesDir = resolve(__dirname, 'src/content/pages');

  /** @param {string} dir  @param {string} prefix */
  function readPages(dir, prefix = '') {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const fullPath = resolve(dir, entry.name);
      if (entry.isDirectory()) {
        readPages(fullPath, prefix + entry.name + '/');
        continue;
      }
      if (!entry.name.endsWith('.json')) continue;

      const json = JSON.parse(readFileSync(fullPath, 'utf-8'));
      if (!json.updatedAt) continue;

      const rawSlug = (prefix + entry.name.replace('.json', '')).replace(/\/index$/, '');
      const pageSlug = rawSlug === 'home' ? '' : rawSlug;
      const countries = json.countries || ALL_COUNTRIES;

      for (const c of countries) {
        const urlPath =
          c === DEFAULT_COUNTRY
            ? pageSlug                                    // '' or 'pricing'
            : pageSlug ? `${c}/${pageSlug}` : c;          // 'br' or 'br/pricing'
        dateMap.set(urlPath, json.updatedAt);
      }
    }
  }

  // --- Blogs (MDX frontmatter) ---
  const blogDir = resolve(__dirname, 'src/content/blog');

  /** @param {string} dir */
  function readBlogs(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const fullPath = resolve(dir, entry.name);
      if (entry.isDirectory()) { readBlogs(fullPath); continue; }
      if (!/\.(md|mdx)$/.test(entry.name)) continue;

      const content = readFileSync(fullPath, 'utf-8');
      const fmMatch = content.match(/^---\n([\s\S]*?)\n---/);
      if (!fmMatch) continue;
      const fm = fmMatch[1];

      const updatedAt  = fm.match(/^updatedAt:\s*"?([^"\n]+)"?/m);
      const publishedAt = fm.match(/^publishedAt:\s*"?([^"\n]+)"?/m);
      const countryM   = fm.match(/^country:\s*"?([^"\n]+)"?/m);

      const date    = updatedAt?.[1] || publishedAt?.[1];
      const country = countryM?.[1];
      const slug    = entry.name.replace(/\.(md|mdx)$/, '');

      if (!date || !country) continue;

      const urlPath =
        country === DEFAULT_COUNTRY
          ? `blog/${slug}`
          : `${country}/blog/${slug}`;
      dateMap.set(urlPath, date);
    }
  }

  readPages(pagesDir);
  readBlogs(blogDir);

  // Meta rate table page (src/pages/whatsapp/meta-pricing.astro).
  const metaRates = JSON.parse(readFileSync(resolve(__dirname, 'src/data/meta-rates.json'), 'utf-8'));
  if (metaRates.updatedAt) dateMap.set('whatsapp/meta-pricing', metaRates.updatedAt);

  return dateMap;
}

const contentDateMap = buildContentDateMap();

// Posts with a future publishedAt: not built, and links to them render as plain text.
const scheduledList = scheduledBlogPosts(resolve(__dirname, 'src/content/blog'));
const scheduledPosts = new Set(scheduledList.map((p) => p.path));
if (scheduledPosts.size) console.log(`🗓️  ${scheduledPosts.size} scheduled post(s) held back: ${[...scheduledPosts].join(', ')}`);
const todayStr = new Date().toISOString().split('T')[0];
const todayCount = [...contentDateMap.values()].filter((d) => d === todayStr).length;
console.log(`📅 Content date map: ${contentDateMap.size} URLs mapped, ${todayCount} modified today (${todayStr})`);

/* ------------------------------------------------------------------ */

/**
 * Country-routed Astro config.
 * Per ASTRO_COUNTRY_PLAN.md §3 + §13.
 *
 * - output: 'static' — all content pages prerendered, api/geo + api/indexnow server-rendered
 * - No Astro i18n config — country is a normal path param
 * - Sitemap with 7-country hreflang map, lastmod from content dates
 * - Vercel adapter for the /api/geo edge endpoint
 */
export default defineConfig({
  site: SITE,
  trailingSlash: 'never',

  output: 'static',
  adapter: ON_CLOUDFLARE ? undefined : vercel({ edgeMiddleware: false }),

  vite: {
    plugins: [tailwindcss()],
    // Read by /api/cron/publish to decide whether a held-back post has come due.
    define: { __SCHEDULED_POSTS__: JSON.stringify(scheduledList) },
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
      },
    },
  },

  markdown: {
    shikiConfig: {
      // Browser page translation must not rewrite code samples.
      transformers: [{ pre(node) { node.properties.translate = 'no'; } }],
    },
  },

  integrations: [
    ...(ON_CLOUDFLARE ? [cloudflareBuild(scheduledList)] : []),
    sitemap({
      // Country copies of the WhatsApp docs are English duplicates that point
      // their canonical at /docs/whatsapp/*, so only the canonical URL is listed.
      // Blog category listings are noindex, so they stay out of the sitemap too,
      // as do /ng copies that canonicalise to the root page (src/lib/ng-pages.mjs).
      filter: (page) => {
        if (/\/(br|mx|id|ae|tr|ng)\/docs\/whatsapp\//.test(page) || /\/blog\/category\//.test(page)) return false;
        const ng = /^https:\/\/startmessaging\.com\/ng\/(.+?)\/?$/.exec(page);
        return !(ng && !ng[1].startsWith('blog') && ngRepeatsRoot(ng[1]));
      },
      i18n: {
        defaultLocale: 'in',
        locales: {
          in: 'en-IN',
          br: 'pt-BR',
          mx: 'es-MX',
          id: 'id-ID',
          ae: 'ar-AE',
          tr: 'tr-TR',
          ng: 'en-NG',
        },
      },
      /** @param {any} item */
      serialize(item) {
        const path = new URL(item.url).pathname.replace(/^\/|\/$/g, '');
        const dateStr = contentDateMap.get(path);

        if (dateStr) {
          item.lastmod = new Date(dateStr).toISOString();
        }

        if (/^https:\/\/startmessaging\.com(\/?$|\/whatsapp(?:\/|$)|\/docs\/whatsapp\/)/.test(item.url) && Array.isArray(item.links)) {
          item.links = item.links.filter((/** @type {any} */ l) => l.lang !== 'en-IN');
        }

        if (/\/blog\//.test(item.url)) {
          item.changefreq = 'weekly';
          item.priority = 0.7;
        } else {
          item.changefreq = 'monthly';
          item.priority = 0.5;
        }
        return item;
      },
    }),
    mdx({ remarkPlugins: [remarkGfm, remarkContentTokens, remarkUnlinkScheduled(scheduledPosts)] }),
    // IndexNow: submit only URLs whose content was modified today
    {
      name: 'indexnow-submit',
      hooks: {
        'astro:build:done': async () => {
          // Only the hosts' own production builds: Vercel sets VERCEL, Cloudflare
          // sets WORKERS_CI. A local build or a branch must not ping search engines.
          const { VERCEL, WORKERS_CI, WORKERS_CI_BRANCH } = process.env;
          if (VERCEL !== '1' && !(WORKERS_CI === '1' && WORKERS_CI_BRANCH === 'main')) return;

          const { submitToIndexNow } = await import('./src/lib/indexnow.ts');
          const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

          const urlsToSubmit = [];
          for (const [path, dateStr] of contentDateMap) {
            if (dateStr === today) {
              urlsToSubmit.push(path ? `${SITE}/${path}` : `${SITE}/`);
            }
          }

          if (urlsToSubmit.length === 0) {
            console.log('ℹ️  No content modified today — skipping IndexNow submission');
            return;
          }

          console.log(`📡 Submitting ${urlsToSubmit.length} modified-today URLs to IndexNow…`);

          try {
            const result = await submitToIndexNow(urlsToSubmit);
            if (result.success) {
              console.log('✅ IndexNow:', result.message);
            } else {
              console.warn('⚠️  IndexNow failed:', result.message);
            }
          } catch (error) {
            console.error('❌ IndexNow error:', error);
          }
        },
      },
    },
  ],
});
