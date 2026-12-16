import type { APIRoute } from 'astro';

export const prerender = false;

/**
 * GET /api/geo
 *
 * Returns the detected country for the requesting IP.
 * Uses Cloudflare/Vercel/Netlify geo headers when available,
 * otherwise falls back to a basic IP → country lookup.
 *
 * Response: { "country": "BR" }   (ISO 3166-1 alpha-2)
 *
 * The CountryNotice component calls this endpoint client-side
 * to detect country mismatch and suggest switching.
 */
const PRIVATE_IP = /^(::1|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|fc|fd|fe80)/i;

/** Dev-only fallback: no platform geo header locally, so ask a public IP service. */
async function lookupCountry(ip: string | null): Promise<string | null> {
  try {
    const target = ip && !PRIVATE_IP.test(ip) ? ip : ''; // '' = this machine's public IP
    const res = await fetch(`https://ipwho.is/${target}?fields=success,country_code`, {
      signal: AbortSignal.timeout(2500),
    });
    const data = await res.json();
    return data?.success ? String(data.country_code) : null;
  } catch {
    return null;
  }
}

export const GET: APIRoute = async ({ request }) => {
  // 1. Platform geo headers (production)
  const cfCountry = request.headers.get('cf-ipcountry');            // Cloudflare
  const vercelCountry = request.headers.get('x-vercel-ip-country'); // Vercel
  const netlifyCountry = request.headers.get('x-country');          // Netlify

  let detected: string | null = cfCountry || vercelCountry || netlifyCountry || null;

  // 2. Local dev has no such header. Look the IP up instead, so VPN tests work.
  //    Production never sends visitor IPs to a third party.
  if (!detected && import.meta.env.DEV) {
    const fwd = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? null;
    detected = await lookupCountry(fwd);
  }

  // Unknown stays null: the client then leaves everything enabled (never guesses India).
  return new Response(
    JSON.stringify({ country: detected && /^[A-Za-z]{2}$/.test(detected) ? detected.toUpperCase() : null }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store, max-age=0',
      },
    }
  );
};
