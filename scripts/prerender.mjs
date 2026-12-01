/**
 * Build-time static prerenderer for GitHub Pages.
 *
 * Uses React's async `renderToPipeableStream` (`onAllReady`) and wouter's
 * `<Router ssrPath={url}>` via `client/src/entry-server.tsx`.
 * - Reads `client/dist/stats.json` emitted by `scripts/vite-build-stats.mjs`
 * - Injects `<link rel="preload" as="font" type="font/woff2" crossorigin>` for Space Grotesk Latin
 * - Prerenders every route in `scripts/routes.mjs` (embedding `__BUILD_STATS__` on `/colophon`)
 * - Emits `client/dist/404.html` and `client/dist/sitemap.xml`
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ROUTES, SITE_URL } from './routes.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'client', 'dist');
const assetsDir = path.join(distDir, 'assets');
const ssrDir = path.join(rootDir, 'client', 'dist-ssr');

function injectAppHtml(template, appHtml) {
  if (template.includes('<!--app-html-->')) {
    return template.replace('<!--app-html-->', appHtml);
  }
  if (template.includes('<div id="root"></div>')) {
    return template.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`,
    );
  }
  throw new Error(
    'Prerender failed: could not locate <!--app-html--> or <div id="root"></div> in client/dist/index.html',
  );
}

function injectFontPreload(html, fontFileName) {
  if (!fontFileName) return html;
  const preloadTag = `    <link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${fontFileName}" />\n`;
  if (html.includes(preloadTag.trim())) return html;
  return html.replace('</head>', `${preloadTag}  </head>`);
}

function injectBuildStatsScript(html, stats) {
  if (!stats) return html;
  const safeJson = JSON.stringify(stats).replace(/</g, '\\u003c');
  const scriptTag = `    <script id="__BUILD_STATS__" type="application/json">${safeJson}</script>\n`;
  return html.replace('</body>', `${scriptTag}  </body>`);
}

function applyRouteHeadMeta(html, route) {
  if (route === '/colophon') {
    return html
      .replace(
        /<title>[\s\S]*?<\/title>/,
        '<title>Under the Hood — Kapil Choudhari | Site Architecture, Tokens &amp; Bundle Stats</title>',
      )
      .replace(
        /<link rel="canonical" href="[^"]*"\s*\/>/,
        `<link rel="canonical" href="${SITE_URL}/colophon/" />`,
      );
  }
  return html;
}

function buildSitemapXml(routes) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = routes
    .map((route) => {
      const normalized = route === '/' ? '/' : `${route.replace(/\/+$/, '')}/`;
      const loc = `${SITE_URL}${normalized}`;
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');
}

async function findDisplayFontAsset() {
  try {
    const entries = await fs.readdir(assetsDir);
    return (
      entries.find(
        (name) =>
          name.startsWith('space-grotesk-latin-wght-normal-') &&
          name.endsWith('.woff2'),
      ) ?? null
    );
  } catch {
    return null;
  }
}

async function readBuildStats() {
  const statsPath = path.join(distDir, 'stats.json');
  try {
    const raw = await fs.readFile(statsPath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  const rawTemplate = await fs.readFile(templatePath, 'utf8');
  const displayFontFile = await findDisplayFontAsset();
  const baseTemplate = injectFontPreload(rawTemplate, displayFontFile);
  const buildStats = await readBuildStats();

  const ssrEntryPath = path.join(ssrDir, 'entry-server.js');
  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  for (const route of ROUTES) {
    const appHtml = await render(route, { buildStats });
    let html = injectAppHtml(applyRouteHeadMeta(baseTemplate, route), appHtml);
    if (route === '/colophon') {
      html = injectBuildStatsScript(html, buildStats);
    }

    if (route === '/') {
      const outPath = path.join(distDir, 'index.html');
      await fs.writeFile(outPath, html, 'utf8');
    } else {
      const trimmed = route.replace(/^\/+|\/+$/g, '');
      const dirIndexOut = path.join(distDir, trimmed, 'index.html');
      const flatHtmlOut = path.join(distDir, `${trimmed}.html`);
      await fs.mkdir(path.dirname(dirIndexOut), { recursive: true });
      await fs.writeFile(dirIndexOut, html, 'utf8');
      await fs.writeFile(flatHtmlOut, html, 'utf8');
    }
  }

  const notFoundAppHtml = await render('/404', { buildStats });
  const notFoundHtml = injectAppHtml(baseTemplate, notFoundAppHtml);
  await fs.writeFile(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

  const sitemapXml = buildSitemapXml(ROUTES);
  await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  await fs.rm(ssrDir, { recursive: true, force: true });

  console.log(
    `[prerender] rendered ${ROUTES.length} route(s) (${ROUTES.join(', ')}), 404.html, sitemap.xml${displayFontFile ? `, preloaded ${displayFontFile}` : ''}`,
  );
}

main().catch((err) => {
  console.error('[prerender] error:', err);
  process.exit(1);
});
