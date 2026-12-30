/**
 * Two things a static site cannot do by itself. Cloudflare serves every other
 * request straight from the build without running this (see run_worker_first in
 * wrangler.jsonc).
 *
 *  - /api/geo tells CountryNotice where the visitor is, with the same reply as
 *    src/pages/api/geo.ts gives on Vercel.
 *  - The cron publishes scheduled posts. A build leaves out posts dated in the
 *    future and lists them in scheduled.json; once one is due this asks for a new
 *    build, which includes it. Later runs then find nothing due, and if the build
 *    failed they ask again.
 */
import { isDue } from '../src/lib/go-live.mjs';
import held from './scheduled.json';

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/geo') return env.ASSETS.fetch(request);

    const country = request.headers.get('cf-ipcountry');
    return Response.json(
      // Unknown stays null: the page then leaves everything enabled.
      { country: country && /^[A-Z]{2}$/.test(country) && country !== 'XX' ? country : null },
      { headers: { 'Cache-Control': 'no-store, max-age=0', 'X-Robots-Tag': 'noindex' } },
    );
  },

  async scheduled(event, env) {
    const due = held.filter((post) => isDue(post.date, new Date(event.scheduledTime)));
    console.log(`${held.length} posts held back, ${due.length} due`, due.map((post) => post.path).join(' '));
    if (due.length === 0) return;

    // Thrown so the run shows as failed in the Cloudflare dashboard.
    if (!env.DEPLOY_HOOK_URL) throw new Error('A post is due but the DEPLOY_HOOK_URL secret is not set');
    const res = await fetch(env.DEPLOY_HOOK_URL, { method: 'POST' });
    if (!res.ok) throw new Error(`The deploy hook answered ${res.status}`);
  },
};
