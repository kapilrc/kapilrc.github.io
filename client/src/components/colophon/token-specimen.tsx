import { useEffect, useState } from 'react';
import type React from 'react';

interface TokenSpec {
  cssVar: string;
  label: string;
  role: string;
  swatchClass: string;
  contrastNote: string;
}

const COLOR_TOKENS: readonly TokenSpec[] = [
  {
    cssVar: '--background',
    label: 'Background Canvas',
    role: 'Primary drawing sheet (ink navy in dark / drafting paper in light)',
    swatchClass: 'bg-background border border-line',
    contrastNote: 'Base surface',
  },
  {
    cssVar: '--card',
    label: 'Elevated Plate',
    role: 'Card containers, inspectors, and specification panels',
    swatchClass: 'bg-card border border-line',
    contrastNote: 'Elevated surface',
  },
  {
    cssVar: '--line',
    label: 'Blueprint Rule',
    role: '1px hairlines, section dividers, and structural borders',
    swatchClass: 'bg-line',
    contrastNote: 'Structural stroke',
  },
  {
    cssVar: '--foreground',
    label: 'Primary Ink',
    role: 'Headings, high-contrast prose, and active UI labels',
    swatchClass: 'bg-foreground',
    contrastNote: 'AAA (> 15:1 on bg)',
  },
  {
    cssVar: '--muted-foreground',
    label: 'Secondary Ink',
    role: 'Annotations, captions, metadata, and supporting prose',
    swatchClass: 'bg-muted-foreground',
    contrastNote: 'AA (> 6.5:1 on bg)',
  },
  {
    cssVar: '--signal',
    label: 'Signal Amber',
    role: 'Primary CTAs, active topology node, eyebrows, focus rings',
    swatchClass: 'bg-signal',
    contrastNote: 'AA (> 5.0:1 on bg)',
  },
  {
    cssVar: '--trace',
    label: 'Trace Cyan',
    role: 'Diagram connectors, contract edges, interactive links',
    swatchClass: 'bg-trace',
    contrastNote: 'AA (> 6.2:1 on bg)',
  },
  {
    cssVar: '--ok',
    label: 'Nominal OK',
    role: 'Healthy nodes, passing budget checks, verified badges',
    swatchClass: 'bg-ok',
    contrastNote: 'AA (> 5.6:1 on bg)',
  },
  {
    cssVar: '--warn',
    label: 'Fault / Alert',
    role: 'Simulated failure states, blocked gates, over-budget alerts',
    swatchClass: 'bg-warn',
    contrastNote: 'AA (> 5.7:1 on bg)',
  },
];

function readResolvedTokens(): Record<string, string> {
  const style = window.getComputedStyle(document.documentElement);
  const values: Record<string, string> = {};
  for (const token of COLOR_TOKENS) {
    const raw = style.getPropertyValue(token.cssVar).trim();
    if (raw) {
      values[token.cssVar] = raw;
    }
  }
  return values;
}

export default function TokenSpecimen(): React.JSX.Element {
  const [resolvedValues, setResolvedValues] = useState<Record<string, string>>(
    {},
  );
  const [activeThemeLabel, setActiveThemeLabel] = useState<string>('LIVE');

  useEffect(() => {
    const sync = () => {
      setResolvedValues(readResolvedTokens());
      const isDark = document.documentElement.classList.contains('dark');
      setActiveThemeLabel(isDark ? 'DARK · INK NAVY' : 'LIGHT · DRAFTING PAPER');
    };

    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="colophon-tokens-title"
      className="border-t border-line pt-10 sm:pt-12"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div className="max-w-3xl">
          <div className="mb-2 flex items-center gap-3">
            <span className="eyebrow text-signal">
              PLATE 02 — BLUEPRINT DESIGN SYSTEM
            </span>
            <span aria-hidden="true" className="h-px max-w-16 flex-1 bg-line" />
          </div>
          <h2
            id="colophon-tokens-title"
            className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            Live Token &amp; Typography Specimen
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every surface, stroke, and diagram node reads from semantic CSS
            variables defined in Tailwind 4&apos;s{' '}
            <code className="font-mono text-xs text-trace">@theme</code> layer —
            toggle Dark / Light in the header to watch every swatch update live.
          </p>
        </div>

        <span className="hairline inline-flex items-center gap-2 rounded-[var(--radius)] bg-card px-3 py-1.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-signal" />
          MODE: {activeThemeLabel}
        </span>
      </div>

      {/* Semantic Color Swatches */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {COLOR_TOKENS.map((token) => (
          <article
            key={token.cssVar}
            className="hairline tick-corners flex items-start gap-3.5 rounded-[var(--radius)] bg-card/90 p-3.5"
          >
            <div
              aria-hidden="true"
              className={`h-11 w-11 shrink-0 rounded-[var(--radius-sm)] ${token.swatchClass}`}
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <h3 className="font-mono text-xs font-medium text-foreground">
                  {token.cssVar}
                </h3>
                <span className="font-mono text-[10px] tracking-wider text-trace uppercase">
                  {token.contrastNote}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-medium text-foreground/90">
                {token.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {token.role}
              </p>
              {resolvedValues[token.cssVar] ? (
                <p className="mt-1.5 truncate font-mono text-[10.5px] text-muted-foreground">
                  {resolvedValues[token.cssVar]}
                </p>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      {/* Typography Ramp & Blueprint Primitives */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Type Ramp */}
        <div className="hairline tick-corners rounded-[var(--radius)] bg-card/90 p-4 sm:p-5 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between border-b border-line pb-2.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            <span>TYPOGRAPHY RAMP</span>
            <span className="text-trace">SELF-HOSTED WOFF2</span>
          </div>

          <div className="space-y-5">
            <div>
              <p className="font-mono text-[11px] tracking-wider text-signal uppercase">
                DISPLAY · SPACE GROTESK VARIABLE (--font-display)
              </p>
              <p className="mt-1 font-display text-2xl leading-tight font-semibold tracking-tight text-foreground sm:text-3xl">
                Architecting Resilient Frontend Systems
              </p>
            </div>

            <div className="border-t border-line pt-4">
              <p className="font-mono text-[11px] tracking-wider text-signal uppercase">
                BODY · INTER VARIABLE (--font-sans)
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/90 sm:text-base">
                Clear hierarchy and calm density designed for technical review
                in under thirty seconds, meeting WCAG AA contrast ratios across
                both dark ink and drafting paper palettes.
              </p>
            </div>

            <div className="border-t border-line pt-4">
              <p className="font-mono text-[11px] tracking-wider text-signal uppercase">
                TECHNICAL · JETBRAINS MONO VARIABLE (--font-mono)
              </p>
              <p className="mt-1 font-mono text-xs leading-relaxed text-muted-foreground sm:text-sm">
                FIG. 04 · HOST_SHELL → REMOTE_BDR [MSAL · RBAC · OK]
              </p>
            </div>
          </div>
        </div>

        {/* Blueprint Utility Primitives */}
        <div className="hairline tick-corners rounded-[var(--radius)] bg-card/90 p-4 sm:p-5 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between border-b border-line pb-2.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            <span>BLUEPRINT PRIMITIVES</span>
            <span className="text-trace">@UTILITY</span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="hairline rounded-[var(--radius)] bg-background p-3">
              <span className="font-mono text-xs font-medium text-foreground">
                .hairline
              </span>
              <p className="mt-1 text-xs text-muted-foreground">
                Crisp 1px structural border mapped directly to{' '}
                <code className="font-mono text-trace">var(--line)</code>.
              </p>
            </div>

            <div className="hairline tick-corners rounded-[var(--radius)] bg-background p-3">
              <span className="font-mono text-xs font-medium text-foreground">
                .tick-corners
              </span>
              <p className="mt-1 text-xs text-muted-foreground">
                Drafting registration ticks rendered via CSS multi-layer linear
                gradients (zero extra DOM nodes).
              </p>
            </div>

            <div className="hairline rounded-[var(--radius)] bg-background p-3">
              <span className="eyebrow text-signal">04 — .eyebrow</span>
              <p className="mt-1 text-xs text-muted-foreground">
                Monospace uppercase annotation track for indexed section
                headings and drawing labels.
              </p>
            </div>

            <div className="hairline bg-grid rounded-[var(--radius)] bg-background p-3">
              <span className="font-mono text-xs font-medium text-foreground">
                .bg-grid
              </span>
              <p className="mt-1 text-xs text-muted-foreground">
                24px drafting canvas grid adapting subtly between dark ink and
                light paper themes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
