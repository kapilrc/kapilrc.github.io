/**
 * Build-time static prerenderer for GitHub Pages.
 *
 * Uses React's `renderToString` and wouter's `<Router ssrPath={url}>` via
 * `client/src/entry-server.tsx` instead of `vite-react-ssg` (which depends on
 * `react-router`). Emits prerendered HTML for every route in `scripts/routes.mjs`,
 * a prerendered `client/dist/404.html`, and `client/dist/sitemap.xml`.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ROUTES, SITE_URL } from "./routes.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "client", "dist");
const ssrDir = path.join(rootDir, "client", "dist-ssr");

function injectAppHtml(template, appHtml) {
  if (template.includes("<!--app-html-->")) {
    return template.replace("<!--app-html-->", appHtml);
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

function buildSitemapXml(routes) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = routes
    .map((route) => {
      const normalized = route === "/" ? "/" : `${route.replace(/\/+$/, "")}/`;
      const loc = `${SITE_URL}${normalized}`;
      return [
        "  <url>",
        `    <loc>${loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
    "",
  ].join("\n");
}

async function main() {
  const templatePath = path.join(distDir, "index.html");
  const template = await fs.readFile(templatePath, "utf8");

  const ssrEntryPath = path.join(ssrDir, "entry-server.js");
  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  for (const route of ROUTES) {
    const appHtml = render(route);
    const html = injectAppHtml(template, appHtml);
    const relativeOut =
      route === "/"
        ? "index.html"
        : path.join(route.replace(/^\/+/, ""), "index.html");
    const outPath = path.join(distDir, relativeOut);
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, html, "utf8");
  }

  const notFoundHtml = injectAppHtml(template, render("/404"));
  await fs.writeFile(path.join(distDir, "404.html"), notFoundHtml, "utf8");

  const sitemapXml = buildSitemapXml(ROUTES);
  await fs.writeFile(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

  await fs.rm(ssrDir, { recursive: true, force: true });

  console.log(
    `[prerender] rendered ${ROUTES.length} route(s) (${ROUTES.join(", ")}), 404.html, and sitemap.xml`,
  );
}

main().catch((err) => {
  console.error("[prerender] error:", err);
  process.exit(1);
});
