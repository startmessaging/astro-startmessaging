import { getCollection } from 'astro:content';
import { isLive } from './scheduled.mjs';

/**
 * Every blog post that is live right now. Use this instead of
 * `getCollection('blog')` everywhere, so a post with a future `publishedAt`
 * stays off the site until its date (see src/lib/scheduled.mjs).
 */
export function getPublishedPosts() {
  const now = new Date();
  return getCollection('blog', ({ data }) => isLive(data.publishedAt, now));
}
