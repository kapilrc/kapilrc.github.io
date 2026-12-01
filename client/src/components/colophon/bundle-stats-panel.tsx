import type React from 'react';
import { CheckCircle2, Info, TriangleAlert } from 'lucide-react';
import {
  INITIAL_JS_BUDGET_GZIP_BYTES,
  INITIAL_JS_STRETCH_GZIP_BYTES,
  type BuildStats,
  type BundleChunkStat,
} from '@/lib/build-stats';
import { cn } from '@/lib/utils';

export interface BundleStatsPanelProps {
  stats: BuildStats;
}

function formatKb(bytes: number): string {
  return `${(bytes / 1024).toFixed(2)} kB`;
}

function formatUtcTimestamp(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime()) || parsed.getUTCFullYear() <= 1971) {
    return 'Development session (build to generate timestamp)';
  }
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${parsed.getUTCFullYear()}-${pad(parsed.getUTCMonth() + 1)}-${pad(parsed.getUTCDate())} ${pad(parsed.getUTCHours())}:${pad(parsed.getUTCMinutes())} UTC`;
}

function sortChunks(chunks: readonly BundleChunkStat[]): BundleChunkStat[] {
  const kindOrder: Record<BundleChunkStat['kind'], number> = {
    js: 0,
    css: 1,
    font: 2,
  };
  return [...chunks].sort((a, b) => {
    if (kindOrder[a.kind] !== kindOrder[b.kind]) {
      return kindOrder[a.kind] - kindOrder[b.kind];
    }
    if (a.isEntry !== b.isEntry) return a.isEntry ? -1 : 1;
    return b.gzipBytes - a.gzipBytes;
  });
}

export default function BundleStatsPanel({
  stats,
}: BundleStatsPanelProps): React.JSX.Element {
  const budgetBytes =
    stats.initialJsBudgetGzipBytes > 0
      ? stats.initialJsBudgetGzipBytes
      : INITIAL_JS_BUDGET_GZIP_BYTES;
  const stretchBytes = INITIAL_JS_STRETCH_GZIP_BYTES;

  const isPlaceholder = Boolean(stats.isDevPlaceholder);
  const withinBudget = stats.initialJsGzipBytes <= budgetBytes;
  const withinStretch = stats.initialJsGzipBytes <= stretchBytes;

  const meterPercent = Math.min(
    100,
    Math.max(0, Math.round((stats.initialJsGzipBytes / budgetBytes) * 100)),
  );
  const stretchMarkerPercent = Math.min(
    100,
    Math.round((stretchBytes / budgetBytes) * 100),
  );

  const sortedChunks = sortChunks(stats.chunks);
  const lazyJsChunks = sortedChunks.filter(
    (chunk) => chunk.kind === 'js' && !chunk.isEntry,
  );

  return (
    <section
      aria-labelledby="colophon-bundle-title"
      className="border-t border-line pt-10 sm:pt-12"
    >
      <div className="mb-6 max-w-3xl">
        <div className="mb-2 flex items-center gap-3">
          <span className="eyebrow text-signal">
            PLATE 03 — BUILD TELEMETRY
          </span>
          <span aria-hidden="true" className="h-px max-w-16 flex-1 bg-line" />
        </div>
        <h2
          id="colophon-bundle-title"
          className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Real Build-Time Bundle &amp; Budget Report
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Measured directly from emitted{' '}
          <code className="font-mono text-xs text-trace">
            client/dist/assets
          </code>{' '}
          at Vite build close using Node{' '}
          <code className="font-mono text-xs text-trace">zlib.gzipSync</code>,
          then embedded into this prerendered route so numbers never go stale.
        </p>
      </div>

      {isPlaceholder ? (
        <div className="mb-5 flex items-start gap-3 rounded-[var(--radius)] border border-signal/50 bg-signal/10 p-3.5 text-sm">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-signal"
            aria-hidden="true"
          />
          <p className="text-foreground/90">
            Running in development mode — displaying placeholder telemetry. Run{' '}
            <code className="font-mono text-xs text-signal">npm run build</code>{' '}
            and{' '}
            <code className="font-mono text-xs text-signal">
              npm run preview
            </code>{' '}
            to inspect exact emitted production chunk sizes from{' '}
            <code className="font-mono text-xs text-trace">/stats.json</code>.
          </p>
        </div>
      ) : null}

      {/* Initial JS Budget Meter */}
      <div className="hairline tick-corners rounded-[var(--radius)] bg-card/90 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
              INITIAL ROUTE JS BUDGET (GZIPPED ENTRY)
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">
              {formatKb(stats.initialJsGzipBytes)}{' '}
              <span className="font-mono text-sm font-normal text-muted-foreground">
                / {formatKb(budgetBytes)} budget ({formatKb(stats.initialJsRawBytes)}{' '}
                raw)
              </span>
            </p>
          </div>

          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-[var(--radius)] border px-2.5 py-1 font-mono text-xs font-medium uppercase',
              isPlaceholder
                ? 'border-line bg-muted text-muted-foreground'
                : withinBudget
                  ? 'border-ok/40 bg-ok/10 text-ok'
                  : 'border-warn/50 bg-warn/10 text-warn',
            )}
          >
            {isPlaceholder ? (
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
            ) : withinBudget ? (
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <TriangleAlert className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {isPlaceholder
              ? 'DEV PLACEHOLDER'
              : withinStretch
                ? 'WITHIN STRETCH TARGET'
                : withinBudget
                  ? 'WITHIN BUDGET'
                  : 'OVER BUDGET'}
          </span>
        </div>

        {/* Visual Progress Meter with 80 kB Stretch Tick */}
        <div className="mt-4">
          <div
            role="meter"
            aria-label="Initial JavaScript gzipped payload versus 88 kB budget"
            aria-valuemin={0}
            aria-valuemax={Math.round(budgetBytes / 1024)}
            aria-valuenow={Number((stats.initialJsGzipBytes / 1024).toFixed(2))}
            className="relative h-3 w-full overflow-hidden rounded-xs border border-line bg-background"
          >
            <div
              className={cn(
                'h-full transition-all duration-300',
                withinBudget ? 'bg-ok' : 'bg-warn',
              )}
              style={{ width: `${meterPercent}%` }}
            />
            <div
              aria-hidden="true"
              title="80 kB gz stretch target"
              className="absolute inset-y-0 w-0.5 bg-signal"
              style={{ left: `${stretchMarkerPercent}%` }}
            />
          </div>
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
            <span>0 kB</span>
            <span className="text-signal">
              Stretch target: {formatKb(stretchBytes)} gz
            </span>
            <span>Budget ceiling: {formatKb(budgetBytes)} gz</span>
          </div>
        </div>
      </div>

      {/* 4 Telemetry Summary Cards */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="hairline rounded-[var(--radius)] bg-card/90 p-4">
          <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Entry JavaScript
          </p>
          <p className="mt-1 font-display text-xl font-semibold text-foreground">
            {formatKb(stats.initialJsGzipBytes)}{' '}
            <span className="font-mono text-xs font-normal text-trace">gz</span>
          </p>
          <p className="mt-1 font-mono text-[11px] text-muted-foreground">
            {formatKb(stats.initialJsRawBytes)} raw · {lazyJsChunks.length} lazy
            chunks deferred
          </p>
        </div>

        <div className="hairline rounded-[var(--radius)] bg-card/90 p-4">
          <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Stylesheet CSS
          </p>
          <p className="mt-1 font-display text-xl font-semibold text-foreground">
            {formatKb(stats.cssGzipBytes)}{' '}
            <span className="font-mono text-xs font-normal text-trace">gz</span>
          </p>
          <p className="mt-1 font-mono text-[11px] text-muted-foreground">
            {formatKb(stats.cssRawBytes)} raw (Tailwind 4 tokens)
          </p>
        </div>

        <div className="hairline rounded-[var(--radius)] bg-card/90 p-4">
          <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Active Latin Fonts
          </p>
          <p className="mt-1 font-display text-xl font-semibold text-foreground">
            {formatKb(stats.fontLatinBytes)}
          </p>
          <p className="mt-1 font-mono text-[11px] text-muted-foreground">
            3 WOFF2 subsets · Space Grotesk preloaded
          </p>
        </div>

        <div className="hairline rounded-[var(--radius)] bg-card/90 p-4">
          <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Prerendered Routes
          </p>
          <p className="mt-1 font-display text-xl font-semibold text-foreground">
            {stats.routes.length} static routes
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {stats.routes.map((route) => (
              <code
                key={route}
                className="rounded-[var(--radius-sm)] border border-line bg-background px-1.5 py-0.5 font-mono text-[10.5px] text-trace"
              >
                {route}
              </code>
            ))}
          </div>
        </div>
      </div>

      {/* Per-Chunk Asset Table */}
      <div className="hairline tick-corners mt-5 rounded-[var(--radius)] bg-card/90 p-3 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          <span>EMITTED ASSET BREAKDOWN ({sortedChunks.length} FILES)</span>
          <span>GENERATED: {formatUtcTimestamp(stats.generatedAt)}</span>
        </div>

        {sortedChunks.length === 0 ? (
          <p className="py-6 text-center font-mono text-xs text-muted-foreground">
            No production chunks recorded yet. Run a production build to
            populate chunk telemetry.
          </p>
        ) : (
          <div className="min-w-0 overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <caption className="sr-only">
                Per-chunk build asset table showing filename, type, loading role
                (entry or lazy), raw byte size, and gzipped byte size.
              </caption>
              <thead>
                <tr className="border-b border-line bg-muted/40 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                  <th scope="col" className="px-3 py-2 font-medium">
                    Asset
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Kind
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Load Role
                  </th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">
                    Raw
                  </th>
                  <th scope="col" className="px-3 py-2 text-right font-medium">
                    Gzip
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line font-mono">
                {sortedChunks.map((chunk) => {
                  const roleLabel =
                    chunk.kind === 'js'
                      ? chunk.isEntry
                        ? 'ENTRY'
                        : 'LAZY'
                      : chunk.isEntry
                        ? 'ENTRY'
                        : 'ASSET';

                  return (
                    <tr
                      key={`${chunk.kind}-${chunk.name}`}
                      className="hover:bg-muted/30"
                    >
                      <td className="px-3 py-2 text-foreground break-all">
                        {chunk.name}
                      </td>
                      <td className="px-3 py-2 text-muted-foreground uppercase">
                        {chunk.kind}
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap">
                        <span
                          className={cn(
                            'inline-flex rounded-[var(--radius-sm)] border px-2 py-0.5 text-[10px] font-medium tracking-wider uppercase',
                            roleLabel === 'ENTRY'
                              ? 'border-signal/50 bg-signal/10 text-signal'
                              : roleLabel === 'LAZY'
                                ? 'border-trace/50 bg-trace/10 text-trace'
                                : 'border-line bg-muted/50 text-muted-foreground',
                          )}
                        >
                          {roleLabel}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-right whitespace-nowrap text-muted-foreground">
                        {formatKb(chunk.rawBytes)}
                      </td>
                      <td className="px-3 py-2 text-right whitespace-nowrap font-medium text-foreground">
                        {formatKb(chunk.gzipBytes)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
