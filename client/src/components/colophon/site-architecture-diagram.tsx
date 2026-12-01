import type React from 'react';

interface PipelineStage {
  code: string;
  eyebrow: string;
  title: string;
  details: [string, string];
  x: number;
  y: number;
  width: number;
  height: number;
  accent: 'signal' | 'trace' | 'ok';
}

const PIPELINE_STAGES: readonly PipelineStage[] = [
  {
    code: '01',
    eyebrow: 'DATA LAYER',
    title: 'Typed Content',
    details: ['Strict TS Contracts', 'Single Source (v1 & v2)'],
    x: 20,
    y: 34,
    width: 178,
    height: 80,
    accent: 'trace',
  },
  {
    code: '02',
    eyebrow: 'UI & TOKENS',
    title: 'React 19 + TW4',
    details: ['Blueprint CSS Vars', 'WCAG AA Dark & Light'],
    x: 222,
    y: 34,
    width: 178,
    height: 80,
    accent: 'signal',
  },
  {
    code: '03',
    eyebrow: 'BUNDLER',
    title: 'Vite 8 + SSR',
    details: ['ESM Tree-Shaking', 'Async LazyMotion'],
    x: 424,
    y: 34,
    width: 178,
    height: 80,
    accent: 'trace',
  },
  {
    code: '04',
    eyebrow: 'CODE SPLIT',
    title: 'Lazy Chunks',
    details: ['v1 · #systems · ⌘K', '/colophon (0 kB entry)'],
    x: 626,
    y: 34,
    width: 174,
    height: 80,
    accent: 'signal',
  },
  {
    code: '05',
    eyebrow: 'PRERENDER + STATS',
    title: 'Async SSR & stats.json',
    details: [
      'renderToPipeableStream · Font Preload',
      'index.html · colophon · 404 · sitemap',
    ],
    x: 20,
    y: 174,
    width: 248,
    height: 86,
    accent: 'trace',
  },
  {
    code: '06',
    eyebrow: 'CI / CD GATE',
    title: 'GitHub Actions',
    details: [
      'Node 22 · typecheck · lint · build',
      'upload-pages-artifact · deploy-pages',
    ],
    x: 304,
    y: 174,
    width: 228,
    height: 86,
    accent: 'signal',
  },
  {
    code: '07',
    eyebrow: 'STATIC EDGE',
    title: 'GitHub Pages',
    details: [
      'Prerendered HTML + Hydrated SPA',
      'No-JS Readable · Zero Server Runtime',
    ],
    x: 568,
    y: 174,
    width: 232,
    height: 86,
    accent: 'ok',
  },
];

const ACCENT_STROKE: Record<PipelineStage['accent'], string> = {
  signal: 'stroke-signal',
  trace: 'stroke-trace',
  ok: 'stroke-ok',
};

const ACCENT_TEXT: Record<PipelineStage['accent'], string> = {
  signal: 'fill-signal',
  trace: 'fill-trace',
  ok: 'fill-ok',
};

const ACCENT_HEADER_FILL: Record<PipelineStage['accent'], string> = {
  signal: 'fill-signal/12',
  trace: 'fill-trace/12',
  ok: 'fill-ok/12',
};

export default function SiteArchitectureDiagram(): React.JSX.Element {
  return (
    <section
      aria-labelledby="colophon-arch-title"
      className="border-t border-line pt-10 sm:pt-12"
    >
      <div className="mb-6 max-w-3xl">
        <div className="mb-2 flex items-center gap-3">
          <span className="eyebrow text-signal">PLATE 01 — SITE ARCHITECTURE</span>
          <span aria-hidden="true" className="h-px max-w-16 flex-1 bg-line" />
        </div>
        <h2
          id="colophon-arch-title"
          className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Build, Split &amp; Prerender Pipeline
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Static delivery with full client interactivity: typed content feeds
          React 19 and Tailwind 4, Vite 8 separates heavy interactive surfaces
          into on-demand chunks, and an async SSR prerender emits complete HTML
          plus live build telemetry for GitHub Pages.
        </p>
      </div>

      <figure className="hairline tick-corners min-w-0 rounded-[var(--radius)] bg-card/90 p-3 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          <span>FIG. C1 — KAPILRC.GITHUB.IO DELIVERY SCHEMATIC</span>
          <span className="text-trace">STATIC HTML · HYDRATED SPA</span>
        </div>

        <svg
          viewBox="0 0 820 286"
          aria-hidden="true"
          focusable="false"
          className="h-auto w-full select-none"
        >
          {/* Blueprint framing marks */}
          <g className="stroke-line/60" strokeWidth="1" fill="none">
            <line x1="6" y1="10" x2="18" y2="10" />
            <line x1="6" y1="10" x2="6" y2="22" />
            <line x1="814" y1="10" x2="802" y2="10" />
            <line x1="814" y1="10" x2="814" y2="22" />
            <line x1="6" y1="276" x2="18" y2="276" />
            <line x1="6" y1="276" x2="6" y2="264" />
            <line x1="814" y1="276" x2="802" y2="276" />
            <line x1="814" y1="276" x2="814" y2="264" />
          </g>

          {/* Row 1 connectors */}
          <g
            fill="none"
            strokeWidth="1.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          >
            <path d="M 198 74 L 222 74" className="stroke-trace" />
            <path d="M 400 74 L 424 74" className="stroke-trace" />
            <path
              d="M 602 74 L 626 74"
              className="stroke-signal"
              strokeDasharray="4 3"
            />

            {/* Row 1 -> Row 2 orthogonal return bus */}
            <path
              d="M 513 114 L 513 144 L 144 144 L 144 174"
              className="stroke-trace"
            />
            <path
              d="M 713 114 L 713 144 L 513 144"
              className="stroke-signal"
              strokeDasharray="4 4"
            />

            {/* Row 2 connectors */}
            <path d="M 268 217 L 304 217" className="stroke-trace" />
            <path d="M 532 217 L 568 217" className="stroke-ok" />
          </g>

          {/* Bus annotation */}
          <text
            x="330"
            y="138"
            textAnchor="middle"
            className="fill-muted-foreground font-mono text-[9px] tracking-wider uppercase"
          >
            CLIENT ASSETS + SSR BUNDLE + STATS.JSON
          </text>

          {/* Stage boxes */}
          {PIPELINE_STAGES.map((stage) => (
            <g key={stage.code}>
              <rect
                x={stage.x}
                y={stage.y}
                width={stage.width}
                height={stage.height}
                rx="4"
                className={`fill-background ${ACCENT_STROKE[stage.accent]}`}
                strokeWidth="1.4"
              />
              <rect
                x={stage.x + 1}
                y={stage.y + 1}
                width={stage.width - 2}
                height="21"
                rx="3"
                className={ACCENT_HEADER_FILL[stage.accent]}
              />
              <text
                x={stage.x + 10}
                y={stage.y + 15}
                className={`font-mono text-[9px] font-medium tracking-wider uppercase ${ACCENT_TEXT[stage.accent]}`}
              >
                {stage.code} · {stage.eyebrow}
              </text>
              <text
                x={stage.x + 10}
                y={stage.y + 40}
                className="fill-foreground font-display text-[13px] font-semibold"
              >
                {stage.title}
              </text>
              <text
                x={stage.x + 10}
                y={stage.y + 56}
                className="fill-muted-foreground font-mono text-[9px]"
              >
                {stage.details[0]}
              </text>
              <text
                x={stage.x + 10}
                y={stage.y + 70}
                className="fill-muted-foreground font-mono text-[9px]"
              >
                {stage.details[1]}
              </text>
            </g>
          ))}

          {/* Terminal junction dots */}
          <g>
            <circle cx="198" cy="74" r="2.75" className="fill-trace" />
            <circle cx="222" cy="74" r="2.75" className="fill-trace" />
            <circle cx="400" cy="74" r="2.75" className="fill-trace" />
            <circle cx="424" cy="74" r="2.75" className="fill-trace" />
            <circle cx="602" cy="74" r="2.75" className="fill-signal" />
            <circle cx="626" cy="74" r="2.75" className="fill-signal" />
            <circle cx="513" cy="114" r="2.75" className="fill-trace" />
            <circle cx="713" cy="114" r="2.75" className="fill-signal" />
            <circle cx="144" cy="174" r="2.75" className="fill-trace" />
            <circle cx="268" cy="217" r="2.75" className="fill-trace" />
            <circle cx="304" cy="217" r="2.75" className="fill-trace" />
            <circle cx="532" cy="217" r="2.75" className="fill-ok" />
            <circle cx="568" cy="217" r="2.75" className="fill-ok" />
          </g>
        </svg>

        {/* Accessible stage summary grid for small screens & screen readers */}
        <ol className="mt-4 grid grid-cols-1 gap-2.5 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {PIPELINE_STAGES.map((stage) => (
            <li
              key={stage.code}
              className="rounded-[var(--radius)] border border-line/80 bg-background/70 p-2.5"
            >
              <div className="font-mono text-[10.5px] tracking-wider text-signal uppercase">
                {stage.code} · {stage.eyebrow}
              </div>
              <div className="mt-0.5 font-display text-sm font-semibold text-foreground">
                {stage.title}
              </div>
              <p className="mt-1 font-mono text-[11px] leading-relaxed text-muted-foreground">
                {stage.details[0]} · {stage.details[1]}
              </p>
            </li>
          ))}
        </ol>

        <figcaption className="sr-only">
          Architecture diagram showing how kapilrc.github.io builds and deploys:
          Typed Content Layer into React 19 and Tailwind 4 Blueprint Tokens,
          bundled via Vite 8 Client and SSR builds with Lazy Chunks for v1,
          systems Architecture Lab, Command Palette, and Colophon, followed by
          Async Prerender with stats.json telemetry, GitHub Actions CI gates,
          and static deployment on GitHub Pages.
        </figcaption>
      </figure>
    </section>
  );
}
