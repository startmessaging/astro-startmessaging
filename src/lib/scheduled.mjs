/**
 * Scheduled blog posts.
 *
 * A post whose `publishedAt` is in the future is not built: no page, no card on
 * the blog index or category pages, no feed entry, no sitemap entry. Links to it
 * from other posts are rendered as plain text until it goes live, so nothing
 * points at a 404. A Vercel Cron job calls /api/cron/publish at
 * 09:00 IST; when a held-back post has come due it triggers a production build,
 * and that build picks the post up. .github/workflows/publish-scheduled-posts.yml
 * is the backup: it rebuilds if a due post still answers 404.
 *
 * `astro dev` shows scheduled posts so they can be previewed. Set
 * SHOW_SCHEDULED=1 to include them in a local `astro build` as well.
 *
 * Plain .mjs because astro.config.mjs imports it too.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const PREVIEW = process.env.SHOW_SCHEDULED === '1' || process.argv.includes('dev');

// Frontmatter dates parse as 00:00 UTC. A post goes live at 09:00 IST on its
// date, which is 03:30 UTC, the same time the publish workflow runs.
const GO_LIVE_OFFSET_MS = (3 * 60 + 30) * 60 * 1000;

/** True when a post dated `publishedAt` should be on the site at `now`. */
export function isLive(publishedAt, now = new Date()) {
  if (PREVIEW) return true;
  return new Date(publishedAt).getTime() + GO_LIVE_OFFSET_MS <= now.getTime();
}

/**
 * Posts that are not live yet, read straight from frontmatter so the Astro
 * config can use it. `path` is the URL path ("/blog/slug", "/br/blog/slug").
 * @param {string} blogDir absolute path of src/content/blog
 * @returns {{ path: string, date: string }[]}
 */
export function scheduledBlogPosts(blogDir, now = new Date()) {
  const posts = [];
  for (const country of readdirSync(blogDir, { withFileTypes: true })) {
    if (!country.isDirectory()) continue;
    for (const file of readdirSync(resolve(blogDir, country.name))) {
      if (!/\.mdx?$/.test(file)) continue;
      const head = readFileSync(resolve(blogDir, country.name, file), 'utf-8').slice(0, 1500);
      const date = head.match(/^publishedAt:\s*"?(\d{4}-\d{2}-\d{2})/m)?.[1];
      if (!date || isLive(date, now)) continue;
      const slug = file.replace(/\.mdx?$/, '');
      posts.push({ path: country.name === 'in' ? `/blog/${slug}` : `/${country.name}/blog/${slug}`, date });
    }
  }
  return posts;
}

/** URL paths of the posts that are not live yet. @returns {Set<string>} */
export function scheduledBlogPaths(blogDir, now = new Date()) {
  return new Set(scheduledBlogPosts(blogDir, now).map((p) => p.path));
}

/**
 * Remark plugin: a link to a scheduled post becomes its own text. The sentence
 * stays, the href does not, and the link appears by itself on the build that
 * publishes the target.
 * @param {Set<string>} scheduled result of scheduledBlogPaths()
 */
export function remarkUnlinkScheduled(scheduled) {
  const isScheduled = (url) =>
    typeof url === 'string' && scheduled.has(url.split(/[#?]/)[0].replace(/\/$/, ''));

  const walk = (node) => {
    if (!Array.isArray(node.children)) return;
    node.children = node.children.flatMap((child) => {
      walk(child);
      return child.type === 'link' && isScheduled(child.url) ? child.children : [child];
    });
  };

  return () => (tree) => {
    if (scheduled.size) walk(tree);
  };
}
