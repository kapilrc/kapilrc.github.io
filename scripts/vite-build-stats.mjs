import fs from 'node:fs/promises';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const INITIAL_JS_BUDGET_GZIP_BYTES = 88 * 1024;

function toBuffer(source) {
  if (typeof source === 'string') {
    return Buffer.from(source, 'utf8');
  }
  return Buffer.from(source);
}

function isActiveLatinFont(name) {
  return (
    name.endsWith('.woff2') &&
    name.includes('-latin-') &&
    !name.includes('-latin-ext-')
  );
}

/**
 * Emits `client/dist/stats.json` at the end of the client Vite build (skipped for `--ssr`).
 * Measures exact raw & gzip sizes for JS chunks (entry vs lazy), CSS, and active Latin fonts.
 */
export function buildStatsPlugin({ routes = ['/'] } = {}) {
  let isSsrBuild = false;
  let outDir = '';

  return {
    name: 'kapil-build-stats',
    configResolved(config) {
      isSsrBuild = Boolean(config.build.ssr);
      outDir = config.build.outDir;
    },
    async writeBundle(_options, bundle) {
      if (isSsrBuild) return;

      const chunks = [];
      let initialJsRawBytes = 0;
      let initialJsGzipBytes = 0;
      let cssRawBytes = 0;
      let cssGzipBytes = 0;
      let fontLatinBytes = 0;

      for (const output of Object.values(bundle)) {
        const name = path.basename(output.fileName);

        if (output.type === 'chunk' && name.endsWith('.js')) {
          const buf = Buffer.from(output.code, 'utf8');
          const rawBytes = buf.length;
          const gzipBytes = gzipSync(buf, { level: 9 }).length;
          const isEntry = Boolean(output.isEntry);

          if (isEntry) {
            initialJsRawBytes += rawBytes;
            initialJsGzipBytes += gzipBytes;
          }

          chunks.push({
            name,
            kind: 'js',
            rawBytes,
            gzipBytes,
            isEntry,
          });
        } else if (output.type === 'asset' && name.endsWith('.css')) {
          const buf = toBuffer(output.source);
          const rawBytes = buf.length;
          const gzipBytes = gzipSync(buf, { level: 9 }).length;
          cssRawBytes += rawBytes;
          cssGzipBytes += gzipBytes;

          chunks.push({
            name,
            kind: 'css',
            rawBytes,
            gzipBytes,
            isEntry: true,
          });
        } else if (output.type === 'asset' && isActiveLatinFont(name)) {
          const buf = toBuffer(output.source);
          const rawBytes = buf.length;
          const gzipBytes = gzipSync(buf, { level: 9 }).length;
          fontLatinBytes += rawBytes;

          chunks.push({
            name,
            kind: 'font',
            rawBytes,
            gzipBytes,
            isEntry: true,
          });
        }
      }

      const kindOrder = { js: 0, css: 1, font: 2 };
      chunks.sort((a, b) => {
        if (kindOrder[a.kind] !== kindOrder[b.kind]) {
          return kindOrder[a.kind] - kindOrder[b.kind];
        }
        if (a.isEntry !== b.isEntry) {
          return a.isEntry ? -1 : 1;
        }
        return b.gzipBytes - a.gzipBytes;
      });

      const stats = {
        generatedAt: new Date().toISOString(),
        initialJsRawBytes,
        initialJsGzipBytes,
        initialJsBudgetGzipBytes: INITIAL_JS_BUDGET_GZIP_BYTES,
        cssRawBytes,
        cssGzipBytes,
        fontLatinBytes,
        chunks,
        routes,
      };

      const statsPath = path.join(outDir, 'stats.json');
      await fs.writeFile(statsPath, `${JSON.stringify(stats, null, 2)}\n`, 'utf8');
    },
  };
}
