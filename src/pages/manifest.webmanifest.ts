/**
 * Web App Manifest: /manifest.webmanifest
 * Per ASTRO_COUNTRY_PLAN.md §9.
 */
import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = async () => {
  const manifest = {
    name: 'StartMessaging',
    short_name: 'StartMsg',
    description: 'WhatsApp CRM and Business API (Meta Tech Provider), plus an SMS OTP API for India',
    start_url: '/',
    display: 'standalone',
    background_color: '#f7f7ff',
    theme_color: '#27187e',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icons/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
        purpose: 'apple touch icon',
      },
    ],
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: {
      'Content-Type': 'application/manifest+json; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
