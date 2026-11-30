/**
 * Scheduled-post publisher, called by Vercel Cron (see `crons` in vercel.json).
 *
 * The deployed build knows which posts it held back (`__SCHEDULED_POSTS__`,
 * injected from astro.config.mjs). When one of them has come due, this asks
 * Vercel for a new production build, which publishes it. The new build no
 * longer lists that post, so later calls do nothing: the route is idempotent.
 *
 * Environment (Vercel project settings, Production):
 *   CRON_SECRET          any long random string; Vercel Cron sends it as a Bearer token
 *   VERCEL_DEPLOY_HOOK   the production Deploy Hook URL
 */
import type { APIRoute } from 'astro';
import { isLive } from '../../../lib/scheduled.mjs';

export const prerender = false;

declare const __SCHEDULED_POSTS__: { path: string; date: string }[];

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

export const GET: APIRoute = async ({ request }) => {
  const secret = process.env.CRON_SECRET;
  if (!secret) return json({ ok: false, message: 'CRON_SECRET is not set' }, 500);
  if (request.headers.get('authorization') !== `Bearer ${secret}`) {
    return json({ ok: false, message: 'Unauthorized' }, 401);
  }

  const now = new Date();
  const due = __SCHEDULED_POSTS__.filter((p) => isLive(p.date, now));
  if (due.length === 0) {
    return json({ ok: true, triggered: false, held: __SCHEDULED_POSTS__.length });
  }

  const hook = process.env.VERCEL_DEPLOY_HOOK;
  if (!hook) return json({ ok: false, message: 'VERCEL_DEPLOY_HOOK is not set', due }, 500);

  const res = await fetch(hook, { method: 'POST' });
  return json({ ok: res.ok, triggered: res.ok, due }, res.ok ? 200 : 502);
};
