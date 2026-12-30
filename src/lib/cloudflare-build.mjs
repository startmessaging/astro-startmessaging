/**
 * Turns the build into plain files for a Cloudflare Worker with static assets
 * (wrangler.jsonc). Pages are identical to the Vercel build; what Vercel does on
 * request happens here at build time, except /api/*, which cloudflare/worker.mjs
 * answers.
 *
 *  - share images: every /og/*.png a page points at is drawn once
 *  - _redirects: copied from vercel.json, so both hosts share one list, plus
 *    /page/ to /page for every page
 *  - cloudflare/scheduled.json: held-back posts, for the worker's cron
 *  - _headers: long cache for hashed files, and no indexing on test addresses
 */
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HEADERS = `/*
  Strict-Transport-Security: max-age=63072000
  X-Content-Type-Options: nosniff

/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/og/*
  Cache-Control: public, max-age=86400

/llms.txt
  Content-Type: text/plain; charset=utf-8

/pricing.md
  Content-Type: text/markdown; charset=utf-8

# Test addresses must never reach a search engine. Matched by host, so the same
# build is indexable on startmessaging.com.
https://:worker.:account.workers.dev/*
  X-Robots-Tag: noindex, nofollow
`;

/** @param {{ path: string, date: string }[]} scheduled posts this build leaves out */
export function cloudflareBuild(scheduled) {
  return {
    name: 'cloudflare-build',
    hooks: {
      'astro:route:setup': ({ route }) => {
        // Nothing renders on request here: the worker answers /api/*, and the
        // share images are drawn below once the pages that use them exist.
        if (/src\/pages\/(api|og)\//.test(route.component))
          route.prerender = true;
      },
      'astro:build:done': async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        writeFileSync('cloudflare/scheduled.json', JSON.stringify(scheduled));

        const files = readdirSync(out, { recursive: true }).filter((f) =>
          f.endsWith('.html'),
        );
        const html = files.map((f) => readFileSync(join(out, f), 'utf-8'));

        const wanted = new Set();
        for (const page of html) {
          for (const [, path] of page.matchAll(
            /content="https:\/\/startmessaging\.com(\/og\/[^"?#]+\.png)"/g,
          )) {
            if (!existsSync(join(out, path))) wanted.add(path);
          }
        }
        const { renderOgImage } = await import('./og-image.ts');
        for (const path of wanted) {
          const image = await renderOgImage(
            path.slice('/og/'.length, -'.png'.length),
          ).arrayBuffer();
          const file = join(out, path);
          mkdirSync(dirname(file), { recursive: true });
          writeFileSync(file, Buffer.from(image));
        }

        const { redirects } = JSON.parse(readFileSync('vercel.json', 'utf-8'));
        // Cloudflare drops a trailing slash with a temporary 307. Vercel answers a
        // permanent 308, which search engines treat as final, so spell those out.
        const slashes = files
          .filter((f) => f.endsWith('/index.html'))
          .map(
            (f) =>
              `/${f.slice(0, -'index.html'.length)} /${f.slice(0, -'/index.html'.length)} 308`,
          );
        const lines = [
          // With and without the slash: an old address has no page left for
          // Cloudflare to match, so /old/ would otherwise be a 404.
          ...redirects.flatMap((r) =>
            [r.source, `${r.source}/`].map(
              (from) => `${from} ${r.destination} ${r.permanent ? 308 : 307}`,
            ),
          ),
          ...slashes,
        ];
        // Past the limit Cloudflare ignores the rest without failing the deploy.
        if (lines.length > 2000)
          throw new Error(
            `${lines.length} redirects; Cloudflare reads only 2000`,
          );
        writeFileSync(join(out, '_redirects'), lines.join('\n') + '\n');
        writeFileSync(join(out, '_headers'), HEADERS);
        rmSync(join(out, 'api'), { recursive: true, force: true });
        logger.info(
          `${wanted.size} share images, ${redirects.length} redirects`,
        );
      },
    },
  };
}
