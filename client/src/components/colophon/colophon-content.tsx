import type React from 'react';
import type { BuildStats } from '@/lib/build-stats';
import BundleStatsPanel from './bundle-stats-panel';
import SiteArchitectureDiagram from './site-architecture-diagram';
import TokenSpecimen from './token-specimen';

export interface ColophonContentProps {
  stats: BuildStats;
}

export default function ColophonContent({
  stats,
}: ColophonContentProps): React.JSX.Element {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="mb-10 max-w-3xl sm:mb-12">
        <div className="mb-3 flex items-center gap-3">
          <span className="eyebrow text-signal">
            00 — UNDER THE HOOD / COLOPHON
          </span>
          <span aria-hidden="true" className="h-px max-w-16 flex-1 bg-line" />
        </div>
        <h1 className="font-display text-[length:var(--text-section)] leading-[1.12] font-semibold tracking-tight text-foreground">
          How This Portfolio Is Architected
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
          A technical specification sheet for{' '}
          <code className="font-mono text-sm text-trace">
            kapilrc.github.io
          </code>
          : static prerendering with async streaming, semantic Blueprint design
          tokens that meet WCAG AA in both themes, and live build-time bundle
          telemetry measured straight from the production output.
        </p>
      </header>

      <div className="space-y-12 sm:space-y-16">
        <SiteArchitectureDiagram />
        <TokenSpecimen />
        <BundleStatsPanel stats={stats} />
      </div>
    </div>
  );
}
