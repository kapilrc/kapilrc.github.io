/**
 * Build-time static prerenderer for GitHub Pages.
 *
 * Uses React 19's `prerenderToNodeStream` + `renderToString` and wouter's
 * `<Router ssrPath={url}>` via `client/src/entry-server.tsx`.
 * - Reads `client/dist/stats.json` emitted by `scripts/vite-build-stats.mjs`
 * - Injects `<link rel="preload" as="font" type="font/woff2" crossorigin>` for Space Grotesk Latin
 * - Injects per-route SEO metadata (`title`, `description`, `canonical`, OG, Twitter)
 * - Prerenders every route in `scripts/routes.mjs` into both `<route>/index.html` and `<route>.html`
 * - Embeds `__BUILD_STATS__` on `/colophon` and emits `client/dist/404.html` + `client/dist/sitemap.xml`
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

const ROUTE_META = {
  '/colophon': {
    title:
      'Under the Hood | Kapil Choudhari: Site Architecture, Tokens & Bundle Stats',
    description:
      'Technical colophon for kapilrc.github.io: site architecture diagram, live Blueprint design tokens, and real build-time JavaScript, CSS, and font bundle telemetry.',
    canonical: `${SITE_URL}/colophon/`,
  },
  '/blueprints': {
    title: 'Reference Architecture Blueprints | Kapil Choudhari',
    description:
      'Interactive, NDA-free frontend and full-stack reference architecture blueprints covering Zero-Trust Auth and RBAC, schema-driven UI engines, performance labs, and agentic engineering.',
    canonical: `${SITE_URL}/blueprints/`,
  },
  '/blueprints/zero-trust-auth-rbac': {
    title: 'BP-01: Zero-Trust Frontend Auth & RBAC | Kapil Choudhari',
    description:
      'Interactive reference architecture blueprint demonstrating OIDC and MSAL silent token refresh, single-flight 401 request queueing, live RBAC claim enforcement, and architecture decision records.',
    canonical: `${SITE_URL}/blueprints/zero-trust-auth-rbac/`,
  },
  '/blueprints/schema-driven-ui-engine': {
    title: 'BP-02: Schema-Driven Dynamic UI & Conditional Form Engine | Kapil Choudhari',
    description:
      'Interactive reference architecture blueprint demonstrating JSON schema rendering, DAG conditional visibility rules, live authoring workbench, validation gates, and architecture decision records.',
    canonical: `${SITE_URL}/blueprints/schema-driven-ui-engine/`,
  },
};

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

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

function replaceMetaContent(html, attrName, attrValue, newContent) {
  const escapedContent = escapeHtml(newContent);
  const pattern = new RegExp(
    `(<meta\\s+${attrName}="${attrValue}"\\s+content=")[^"]*(")`,
    'm',
  );
  if (pattern.test(html)) {
    return html.replace(pattern, `$1${escapedContent}$2`);
  }
  const multilinePattern = new RegExp(
    `(<meta\\s+[\\s\\S]*?${attrName}="${attrValue}"[\\s\\S]*?content=")[^"]*(")`,
    'm',
  );
  return html.replace(multilinePattern, `$1${escapedContent}$2`);
}

function applyRouteHeadMeta(html, route) {
  const meta = ROUTE_META[route];
  if (!meta) return html;

  let next = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
    );

  next = replaceMetaContent(next, 'name', 'description', meta.description);
  next = replaceMetaContent(next, 'property', 'og:title', meta.title);
  next = replaceMetaContent(next, 'property', 'og:description', meta.description);
  next = replaceMetaContent(next, 'property', 'og:url', meta.canonical);
  next = replaceMetaContent(next, 'name', 'twitter:title', meta.title);
  next = replaceMetaContent(next, 'name', 'twitter:description', meta.description);

  return next;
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
      await fs.mkdir(path.dirname(flatHtmlOut), { recursive: true });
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
