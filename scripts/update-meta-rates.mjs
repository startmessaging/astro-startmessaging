/**
 * Refreshes src/data/meta-rates.json from Meta's official USD rate card.
 *
 *   npm run rates:meta
 *
 * Meta changes WhatsApp rates on the 1st of a quarter. The rate card is an
 * .xlsx (served with a .csv name) behind a signed, expiring CDN link on the
 * pricing page, so the link is read fresh from the page on every run. Needs
 * the `unzip` CLI (macOS / Linux). Fails loudly instead of writing bad data.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PRICING_URL = 'https://developers.facebook.com/docs/whatsapp/pricing';
const OUT = new URL('../src/data/meta-rates.json', import.meta.url);

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");

async function rateCardUrl() {
  const html = await (
    await fetch(PRICING_URL, { headers: { 'User-Agent': 'Mozilla/5.0' } })
  ).text();
  const labels = [...html.matchAll(/USD list rates/g)].map((m) => m.index);
  for (const at of labels) {
    const links = [
      ...html
        .slice(Math.max(0, at - 1500), at)
        .matchAll(/l\.php\?u=(https?%3A%2F%2F[^&"\\]+)/g),
    ];
    if (links.length) return decodeURIComponent(links.at(-1)[1]);
  }
  throw new Error('USD list-rates link not found on the Meta pricing page');
}

function readSheet(xlsxPath) {
  const unzip = (entry) =>
    execFileSync('unzip', ['-p', xlsxPath, entry], {
      encoding: 'utf8',
      maxBuffer: 64 << 20,
    });
  const shared = [
    ...unzip('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g),
  ].map((m) =>
    decode(
      [...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join(''),
    ),
  );
  return [
    ...unzip('xl/worksheets/sheet1.xml').matchAll(
      /<row[^>]*>([\s\S]*?)<\/row>/g,
    ),
  ].map((row) =>
    [...row[1].matchAll(/<c ([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)].map((c) => {
      const v = /<v>([\s\S]*?)<\/v>/.exec(c[2] ?? '')?.[1];
      if (v === undefined) return '';
      return /t="s"/.test(c[1]) ? shared[Number(v)] : decode(v);
    }),
  );
}

const rate = (v) =>
  /^n\/a$/i.test(v) || v === '' ? null : Number(Number(v).toFixed(6));

const url = await rateCardUrl();
const dir = mkdtempSync(join(tmpdir(), 'meta-rates-'));
const file = join(dir, 'rates.xlsx');
writeFileSync(file, Buffer.from(await (await fetch(url)).arrayBuffer()));

const rows = readSheet(file);
const title = rows[0]?.[0] ?? '';
const effective = /effective (\w+ \d{1,2}, \d{4})/.exec(title)?.[1];
const header = rows.findIndex((r) => r[0] === 'Market');
if (!effective || header < 0)
  throw new Error(`Unexpected rate card layout: "${title}"`);

const markets = [];
for (const r of rows.slice(header + 1)) {
  if (!r[0]) break;
  if (r[1] !== 'USD')
    throw new Error(`Unexpected currency for ${r[0]}: ${r[1]}`);
  markets.push({
    market: r[0],
    marketing: rate(r[2]),
    utility: rate(r[3]),
    authentication: rate(r[4]),
    authenticationInternational: rate(r[5]),
    service: rate(r[6]),
  });
}
if (
  markets.length < 40 ||
  markets.some((m) => m.marketing === null || Number.isNaN(m.marketing))
) {
  throw new Error(`Rate card parse looks wrong: ${markets.length} markets`);
}

const effectiveFrom = new Date(`${effective} UTC`).toISOString().slice(0, 10);
// updatedAt feeds the sitemap lastmod and IndexNow: move it only when the rates change.
const previous = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : null;
const unchanged =
  previous?.effectiveFrom === effectiveFrom &&
  JSON.stringify(previous.markets) === JSON.stringify(markets);
const updatedAt = unchanged
  ? previous.updatedAt
  : new Date().toISOString().slice(0, 10);
const data = {
  source: PRICING_URL,
  currency: 'USD',
  effectiveFrom,
  updatedAt,
  markets,
};
writeFileSync(OUT, JSON.stringify(data, null, 2) + '\n');
console.log(
  `meta-rates.json: ${markets.length} markets, effective ${effectiveFrom}`,
);
