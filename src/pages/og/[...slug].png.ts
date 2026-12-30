/**
 * Dynamic OG image generator: /og/[...slug].png
 *
 * RUNTIME edge function — generates blog post OG images on first request,
 * cached at CDN edge permanently after. Zero build-time cost regardless
 * of blog post count.
 *
 * Handles:
 *   /og/default.png                        → branded fallback
 *   /og/in/blog/[slug].png                 → India blog posts
 *   /og/[country]/blog/[slug].png          → other country blog posts
 *
 * Static marketing pages use handcrafted JPGs in public/og/ directly.
 * Those never hit this endpoint.
 */

import type { APIRoute } from 'astro';
import { renderOgImage } from '../../lib/og-image';

export const prerender = false;

/** Only read by the Cloudflare build, which draws the images itself. */
export const getStaticPaths = () => [];

export const GET: APIRoute = ({ params }) => renderOgImage(params.slug);
