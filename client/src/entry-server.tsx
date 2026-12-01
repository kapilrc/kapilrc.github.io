/**
 * Server entry point for build-time static prerendering.
 *
 * Step 1 runs React 19's `prerenderToNodeStream` (`react-dom/static`) to resolve
 * all `React.lazy` boundaries asynchronously on the server.
 * Step 2 runs `renderToString` once those lazy wrappers are resolved in memory,
 * producing 100% in-place static HTML with zero `<div hidden>` streaming swap
 * divs or inline `$RC` scripts — so every section on `/` and `/colophon` is
 * immediately readable even with JavaScript disabled.
 */
import { renderToString } from 'react-dom/server';
import { prerenderToNodeStream } from 'react-dom/static';
import { Router } from 'wouter';
import { setSsrBuildStats, type BuildStats } from '@/lib/build-stats';
import App from './App';

export interface RenderOptions {
  buildStats?: BuildStats | null;
}

async function resolveLazyBoundaries(url: string): Promise<void> {
  const { prelude } = await prerenderToNodeStream(
    <Router ssrPath={url}>
      <App />
    </Router>,
  );

  for await (const chunk of prelude) {
    void chunk;
  }
}

export async function render(
  url: string,
  options?: RenderOptions,
): Promise<string> {
  setSsrBuildStats(options?.buildStats ?? null);

  try {
    await resolveLazyBoundaries(url);
    return renderToString(
      <Router ssrPath={url}>
        <App />
      </Router>,
    );
  } finally {
    setSsrBuildStats(null);
  }
}
