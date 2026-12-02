import type React from 'react';
import { Link } from 'wouter';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { BLUEPRINTS } from '@/data';

export default function BlueprintsCallout(): React.JSX.Element {
  const liveBlueprints = BLUEPRINTS.filter((bp) => bp.status === 'live');
  const queuedCount = BLUEPRINTS.filter((bp) => bp.status === 'queued').length;

  return (
    <aside
      aria-labelledby="blueprints-callout-title"
      className="border-t border-line py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="hairline tick-corners rounded-[var(--radius)] border-signal/45 bg-card/90 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="eyebrow text-signal">REFERENCE ARCHITECTURE BLUEPRINTS</span>
              <span className="inline-flex items-center gap-1.5 rounded-sm border border-ok/40 bg-ok/10 px-2 py-0.5 font-mono text-[11px] font-medium tracking-wider text-ok uppercase">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ok" />
                <span>{liveBlueprints.length} LIVE</span>
              </span>
            </div>

            <span className="font-mono text-xs text-muted-foreground">
              {BLUEPRINTS.length} NDA-free specs ({queuedCount} queued)
            </span>
          </div>

          <div className="mt-5 space-y-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-trace">
                  <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Live Interactive Systems · Mock Enterprise Viewports · ADRs</span>
                </div>

                <h2
                  id="blueprints-callout-title"
                  className="mt-2 font-display text-xl leading-snug font-semibold text-foreground sm:text-2xl"
                >
                  Inspect working frontend architectures, not just slideware
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Explore live enterprise blueprints covering zero-trust OIDC/MSAL auth and RBAC,
                  schema-driven dynamic UI authoring, conditional visibility graphs, and production
                  Architecture Decision Records.
                </p>
              </div>

              <Link
                href="/blueprints"
                className="hairline inline-flex h-10 items-center justify-center gap-2 self-start rounded-[var(--radius)] bg-background px-4 text-sm font-medium text-foreground transition-colors hover:border-trace hover:text-trace lg:shrink-0"
              >
                <span>All {BLUEPRINTS.length} Blueprints</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Direct launch links for all live blueprints */}
            <div className="grid grid-cols-1 gap-3 border-t border-line/70 pt-4 sm:grid-cols-2">
              {liveBlueprints.map((bp, idx) => (
                <Link
                  key={bp.slug}
                  href={bp.route}
                  className={
                    idx === 0
                      ? 'group flex items-center justify-between gap-3 rounded-[var(--radius)] bg-signal px-4 py-3 text-sm font-semibold text-signal-foreground transition-colors hover:bg-signal/90'
                      : 'hairline group flex items-center justify-between gap-3 rounded-[var(--radius)] bg-background px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-signal hover:text-signal'
                  }
                >
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase opacity-80">
                      {bp.code} · {bp.category}
                    </span>
                    <span className="mt-0.5 block truncate">{bp.title}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
