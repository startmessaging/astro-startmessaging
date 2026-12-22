/**
 * When a dated post goes live. Shared by the build (scheduled.mjs) and the
 * Cloudflare worker that asks for a rebuild, so it must not import node modules.
 */

// Frontmatter dates parse as 00:00 UTC. A post goes live at 09:00 IST on its
// date, which is 03:30 UTC, the same time the publish jobs run.
const GO_LIVE_OFFSET_MS = (3 * 60 + 30) * 60 * 1000;

/** True when a post dated `publishedAt` is due at `now`. */
export const isDue = (publishedAt, now = new Date()) =>
  new Date(publishedAt).getTime() + GO_LIVE_OFFSET_MS <= now.getTime();
