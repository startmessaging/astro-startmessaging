/**
 * Answers the one address that cannot be a file: /api/geo, which tells
 * CountryNotice where the visitor is. Same reply as src/pages/api/geo.ts gives
 * on Vercel. Every other request is served from the build by Cloudflare without
 * running this (see run_worker_first in wrangler.jsonc).
 */
export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/geo')
      return env.ASSETS.fetch(request);

    const country = request.headers.get('cf-ipcountry');
    return Response.json(
      // Unknown stays null: the page then leaves everything enabled.
      {
        country:
          country && /^[A-Z]{2}$/.test(country) && country !== 'XX'
            ? country
            : null,
      },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
          'X-Robots-Tag': 'noindex',
        },
      },
    );
  },
};
