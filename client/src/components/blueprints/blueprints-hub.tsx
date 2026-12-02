import type React from 'react';
import { Link } from 'wouter';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  type LucideIcon,
} from 'lucide-react';
import { BLUEPRINTS } from '@/data';

const BLUEPRINT_ICONS: Record<string, LucideIcon> = {
  'zero-trust-auth-rbac': ShieldCheck,
  'schema-driven-ui-engine': SlidersHorizontal,
};

export default function BlueprintsHub(): React.JSX.Element {
  const liveBlueprints = BLUEPRINTS.filter((bp) => bp.status === 'live');
  const queuedBlueprints = BLUEPRINTS.filter((bp) => bp.status === 'queued');

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
      {/* Blueprint header block */}
      <header className="border-b border-line pb-8">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <span className="eyebrow text-signal">REFERENCE ARCHITECTURE / SERIES</span>
          <span aria-hidden="true" className="h-px max-w-16 flex-1 bg-line" />
        </div>

        <h1 className="font-display text-[length:var(--text-display)] leading-[1.06] font-bold tracking-tight text-foreground">
          Reference Architecture Blueprints
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Interactive, NDA-free working systems illustrating how I design production frontend
          platforms: explicit module contracts, zero-trust identity boundaries, schema-driven
          surfaces, and documented Architecture Decision Records.
        </p>

        {/* Series status telemetry bar */}
        <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="inline-flex items-center gap-2 rounded-sm border border-ok/40 bg-ok/10 px-2.5 py-1 text-ok">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ok" />
            <span>{liveBlueprints.length} LIVE INTERACTIVE</span>
          </span>
          <span className="hairline inline-flex items-center gap-2 rounded-sm bg-card px-2.5 py-1 text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-trace" aria-hidden="true" />
            <span>{queuedBlueprints.length} QUEUED</span>
          </span>
          <span className="hairline inline-flex items-center gap-2 rounded-sm bg-background px-2.5 py-1 text-muted-foreground">
            <Layers className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
            <span>{BLUEPRINTS.length} TOTAL SPECIFICATIONS</span>
          </span>
        </div>
      </header>

      {/* Live interactive blueprints */}
      <section aria-labelledby="live-blueprints-heading" className="mt-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
          <h2 id="live-blueprints-heading" className="eyebrow text-foreground">
            {liveBlueprints.length === 1
              ? 'Featured Live Blueprint'
              : 'Live Interactive Blueprints'}
          </h2>
          <span className="font-mono text-xs text-ok">
            {String(liveBlueprints.length).padStart(2, '0')} live &amp; inspectable
          </span>
        </div>

        <div className="space-y-6">
          {liveBlueprints.map((bp) => {
            const Icon = BLUEPRINT_ICONS[bp.slug] ?? Layers;

            return (
              <article
                key={bp.slug}
                className="hairline tick-corners rounded-[var(--radius)] border-signal/50 bg-card/95 p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                    <span className="font-semibold text-signal">{bp.code}</span>
                    <span aria-hidden="true" className="text-muted-foreground">
                      /
                    </span>
                    <span className="text-trace">{bp.category}</span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-ok/40 bg-ok/10 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-ok uppercase">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ok" />
                    <span>LIVE</span>
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                      <Icon className="h-4 w-4 text-signal" aria-hidden="true" />
                      <span>Interactive Architecture · Live Mock App · ADRs</span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl leading-snug font-semibold text-foreground sm:text-3xl">
                      {bp.title}
                    </h3>

                    <p className="mt-2 font-mono text-xs leading-relaxed text-trace sm:text-sm">
                      {bp.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {bp.summary}
                    </p>

                    <div className="mt-6">
                      <Link
                        href={bp.route}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius)] bg-signal px-5 text-sm font-semibold text-signal-foreground transition-colors hover:bg-signal/90"
                      >
                        <span>Launch Interactive Blueprint</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="hairline flex flex-col justify-between rounded-sm bg-background/80 p-5 lg:col-span-5">
                    <div>
                      <h4 className="eyebrow mb-3 text-trace">What You Can Inspect</h4>
                      <ul className="space-y-2.5 text-sm leading-relaxed text-foreground/90">
                        {bp.capabilities.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-ok"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 border-t border-line/70 pt-4">
                      <ul className="flex flex-wrap gap-1.5">
                        {bp.patterns.map((pattern) => (
                          <li
                            key={pattern}
                            className="hairline rounded-sm bg-card px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                          >
                            {pattern}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Queued roadmap blueprints */}
      {queuedBlueprints.length > 0 ? (
        <section aria-labelledby="queued-blueprints-heading" className="mt-14">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
            <h2 id="queued-blueprints-heading" className="eyebrow text-foreground">
              Queued Architecture Roadmap
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              {String(queuedBlueprints.length).padStart(2, '0')} specifications planned
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {queuedBlueprints.map((bp) => (
              <article
                key={bp.slug}
                className="hairline flex flex-col justify-between rounded-[var(--radius)] bg-card/75 p-5 sm:p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2 border-b border-line/70 pb-3">
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="font-semibold text-trace">{bp.code}</span>
                      <span aria-hidden="true" className="text-muted-foreground">
                        /
                      </span>
                      <span className="text-muted-foreground">{bp.category}</span>
                    </div>

                    <span className="hairline rounded-sm bg-muted/60 px-2 py-0.5 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                      QUEUED
                    </span>
                  </div>

                  <h3 className="font-display text-lg leading-snug font-semibold text-foreground">
                    {bp.title}
                  </h3>

                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-muted-foreground">
                    {bp.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-foreground/85">{bp.summary}</p>

                  <ul className="mt-4 space-y-1.5 border-t border-line/70 pt-3.5 text-xs leading-relaxed text-muted-foreground">
                    {bp.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-line" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-line/70 pt-3.5">
                  <ul className="flex flex-wrap gap-1.5">
                    {bp.patterns.map((pattern) => (
                      <li
                        key={pattern}
                        className="hairline rounded-sm bg-background/70 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {pattern}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
