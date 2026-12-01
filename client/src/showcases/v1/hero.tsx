import { ArrowDownRight, Command, FileText, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '@/data';
import HeroSchematic from './hero-schematic';

export interface HeroProps {
  onOpenCommandPalette?: (trigger?: HTMLElement | null) => void;
}

export default function Hero({ onOpenCommandPalette }: HeroProps = {}) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative scroll-mt-20 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Blueprint sheet header bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="eyebrow text-signal">01 — ARCHITECTURE DOSSIER</span>
            <span aria-hidden="true" className="hidden h-3.5 w-px bg-line sm:inline-block" />
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-trace" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>

          {PROFILE.availability ? (
            <div className="inline-flex items-center gap-2 font-mono text-xs text-foreground">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full bg-ok"
              />
              <span>Open to roles &amp; consulting</span>
            </div>
          ) : null}
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary identity & narrative */}
          <div className="lg:col-span-7">
            <h1
              id="hero-title"
              className="font-display text-[length:var(--text-display)] leading-[1.04] font-bold tracking-tight text-foreground"
            >
              {PROFILE.name}
            </h1>

            <p className="mt-3 font-mono text-sm leading-relaxed font-medium text-signal sm:text-base">
              {PROFILE.title}
            </p>

            <p className="mt-5 max-w-2xl font-display text-[length:var(--text-subhead)] leading-snug font-medium text-foreground">
              {PROFILE.tagline}
            </p>

            <div className="mt-5 max-w-2xl space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {PROFILE.summary.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* CAD dimension-line flourish */}
            <div
              className="mt-7 flex items-center gap-2 font-mono text-xs text-muted-foreground"
              aria-label={`${PROFILE.yearsExperience}+ years of engineering and architecture experience`}
            >
              <span aria-hidden="true" className="h-3.5 w-px bg-signal" />
              <span aria-hidden="true" className="text-signal">
                ←
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
              <span className="shrink-0 rounded-sm border border-line bg-card px-2.5 py-0.5 text-foreground">
                {PROFILE.yearsExperience}+ years
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
              <span aria-hidden="true" className="text-signal">
                →
              </span>
              <span aria-hidden="true" className="h-3.5 w-px bg-signal" />
            </div>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius)] bg-signal px-5 text-sm font-semibold text-signal-foreground transition-colors hover:bg-signal/90"
              >
                <span>See the work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hairline inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius)] bg-card px-5 text-sm font-medium text-foreground transition-colors hover:border-signal hover:text-signal"
              >
                <FileText className="h-4 w-4 text-trace" aria-hidden="true" />
                <span>Download résumé</span>
              </a>

              <a
                href="#contact"
                className="hairline inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius)] bg-background/80 px-5 text-sm font-medium text-foreground transition-colors hover:border-trace hover:text-trace"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact</span>
              </a>
            </div>

            {/* Availability & command palette hint */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line/70 pt-5 text-xs text-muted-foreground">
              {PROFILE.availability ? (
                <p className="max-w-lg leading-relaxed">{PROFILE.availability}</p>
              ) : null}

              {onOpenCommandPalette ? (
                <button
                  type="button"
                  onClick={(e) => onOpenCommandPalette(e.currentTarget)}
                  className="hairline inline-flex shrink-0 items-center gap-2 rounded-[var(--radius)] bg-card px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-signal hover:text-foreground"
                >
                  <Command className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                  <span>Quick actions</span>
                  <kbd className="rounded-sm border border-line bg-background px-1.5 py-0.5 text-[11px] text-foreground">
                    ⌘K
                  </kbd>
                </button>
              ) : (
                <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <kbd className="rounded-sm border border-line bg-card px-1.5 py-0.5 text-[11px] text-foreground">
                    ⌘K
                  </kbd>
                  <span>for quick navigation</span>
                </span>
              )}
            </div>
          </div>

          {/* Blueprint system schematic */}
          <div className="lg:col-span-5">
            <HeroSchematic />
          </div>
        </div>
      </div>
    </section>
  );
}
