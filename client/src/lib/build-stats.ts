export interface BundleChunkStat {
  name: string;
  kind: 'js' | 'css' | 'font';
  rawBytes: number;
  gzipBytes: number;
  isEntry: boolean;
}

export interface BuildStats {
  generatedAt: string;
  initialJsRawBytes: number;
  initialJsGzipBytes: number;
  initialJsBudgetGzipBytes: number;
  cssRawBytes: number;
  cssGzipBytes: number;
  fontLatinBytes: number;
  chunks: BundleChunkStat[];
  routes: string[];
  isDevPlaceholder?: boolean;
}

export const INITIAL_JS_BUDGET_GZIP_BYTES = 88 * 1024;
export const INITIAL_JS_STRETCH_GZIP_BYTES = 80 * 1024;

const DEV_PLACEHOLDER_STATS: BuildStats = {
  generatedAt: '1970-01-01T00:00:00.000Z',
  initialJsRawBytes: 0,
  initialJsGzipBytes: 0,
  initialJsBudgetGzipBytes: INITIAL_JS_BUDGET_GZIP_BYTES,
  cssRawBytes: 0,
  cssGzipBytes: 0,
  fontLatinBytes: 0,
  chunks: [],
  routes: ['/', '/colophon'],
  isDevPlaceholder: true,
};

let ssrBuildStats: BuildStats | null = null;
let cachedClientBuildStats: BuildStats | null = null;

/**
 * Sets build stats for the current synchronous/streaming SSR render pass.
 * Called by `entry-server.tsx` during build-time prerendering.
 */
export function setSsrBuildStats(stats: BuildStats | null): void {
  ssrBuildStats = stats;
}

function isValidBuildStats(value: unknown): value is BuildStats {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<BuildStats>;
  return (
    typeof candidate.generatedAt === 'string' &&
    typeof candidate.initialJsRawBytes === 'number' &&
    typeof candidate.initialJsGzipBytes === 'number' &&
    Array.isArray(candidate.chunks) &&
    Array.isArray(candidate.routes)
  );
}

/**
 * Reads build stats synchronously without causing SSR/hydration mismatch:
 * - On SSR: returns stats injected by `scripts/prerender.mjs` via `setSsrBuildStats`.
 * - On client hydration of `/colophon`: parses `<script id="__BUILD_STATS__">`.
 * - Otherwise (client SPA nav before fetch or `vite dev`): returns cached stats or dev placeholder.
 */
export function readInitialBuildStats(): BuildStats {
  if (typeof document === 'undefined') {
    return ssrBuildStats ?? DEV_PLACEHOLDER_STATS;
  }

  if (cachedClientBuildStats) {
    return cachedClientBuildStats;
  }

  const scriptEl = document.getElementById('__BUILD_STATS__');
  if (scriptEl?.textContent) {
    try {
      const parsed: unknown = JSON.parse(scriptEl.textContent);
      if (isValidBuildStats(parsed)) {
        cachedClientBuildStats = parsed;
        return parsed;
      }
    } catch {
      // Ignore malformed inline script and fall back to placeholder
    }
  }

  return DEV_PLACEHOLDER_STATS;
}

/**
 * Fetches `/stats.json` emitted by `scripts/vite-build-stats.mjs` during client SPA navigation.
 * Falls back gracefully to a clearly marked dev placeholder in `vite dev`.
 */
export async function fetchBuildStats(): Promise<BuildStats> {
  if (cachedClientBuildStats && !cachedClientBuildStats.isDevPlaceholder) {
    return cachedClientBuildStats;
  }

  if (typeof fetch === 'undefined') {
    return readInitialBuildStats();
  }

  try {
    const response = await fetch('/stats.json', {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      return DEV_PLACEHOLDER_STATS;
    }
    const contentType = response.headers.get('content-type') ?? '';
    if (!contentType.includes('json')) {
      return DEV_PLACEHOLDER_STATS;
    }
    const parsed: unknown = await response.json();
    if (isValidBuildStats(parsed)) {
      cachedClientBuildStats = parsed;
      return parsed;
    }
  } catch {
    // Dev server or offline fallback
  }

  return DEV_PLACEHOLDER_STATS;
}
