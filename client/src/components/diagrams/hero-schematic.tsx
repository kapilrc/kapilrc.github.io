import { useEffect, useRef } from 'react';

interface EdgeSpec {
  id: string;
  d: string;
  tone: 'trace' | 'signal' | 'line';
  dashed?: boolean;
  delayMs: number;
}

const EDGES: EdgeSpec[] = [
  // Host Shell -> 3 Remotes
  { id: 'host-r1', d: 'M 176 112 L 176 138 L 96 138 L 96 162', tone: 'trace', delayMs: 80 },
  { id: 'host-r2', d: 'M 270 112 L 270 162', tone: 'trace', delayMs: 140 },
  { id: 'host-r3', d: 'M 364 112 L 364 138 L 444 138 L 444 162', tone: 'trace', delayMs: 200 },
  // Remotes -> Design System
  { id: 'ds-r1', d: 'M 96 224 L 96 248', tone: 'line', dashed: true, delayMs: 260 },
  { id: 'ds-r2', d: 'M 224 224 L 224 248', tone: 'line', dashed: true, delayMs: 300 },
  // Remotes -> API Gateway
  { id: 'api-r2', d: 'M 316 224 L 316 248', tone: 'trace', delayMs: 340 },
  { id: 'api-r3', d: 'M 444 224 L 444 248', tone: 'trace', delayMs: 380 },
  // Design System & API Gateway -> Agentic / AI Pipeline
  { id: 'ds-ai', d: 'M 156 316 L 156 340', tone: 'signal', delayMs: 440 },
  { id: 'api-ai', d: 'M 384 316 L 384 340', tone: 'signal', delayMs: 480 },
];

const STROKE_CLASS: Record<EdgeSpec['tone'], string> = {
  trace: 'stroke-trace',
  signal: 'stroke-signal',
  line: 'stroke-line',
};

export default function HeroSchematic() {
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Client-only progressive stroke draw (zero SSR opacity:0, instant when reduced motion is preferred)
  useEffect(() => {
    const svg = svgRef.current;
    if (
      !svg ||
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof Element.prototype.animate !== 'function'
    ) {
      return;
    }

    const animations: Animation[] = [];
    const paths = svg.querySelectorAll<SVGPathElement>('path[data-edge-delay]');

    paths.forEach((path) => {
      const delay = Number(path.dataset.edgeDelay ?? '0');
      const isDashed = path.dataset.edgeDashed === 'true';

      const keyframes: Keyframe[] = isDashed
        ? [{ opacity: 0.15 }, { opacity: 1 }]
        : [
            { strokeDasharray: '1', strokeDashoffset: '1', opacity: 0.25 },
            { strokeDasharray: '1', strokeDashoffset: '0', opacity: 1 },
          ];

      animations.push(
        path.animate(keyframes, {
          duration: 620,
          delay,
          easing: 'ease-out',
          fill: 'backwards',
        }),
      );
    });

    return () => {
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <figure className="hairline tick-corners relative rounded-[var(--radius)] bg-card/85 p-3 sm:p-4">
      <div className="mb-2 flex items-center justify-between border-b border-line pb-2 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
        <span>FIG. 01 — SYSTEM TOPOLOGY</span>
        <span className="text-trace">MFE · API · AGENTIC</span>
      </div>

      <svg
        ref={svgRef}
        viewBox="0 0 540 420"
        aria-hidden="true"
        focusable="false"
        className="h-auto w-full select-none"
      >
        {/* Subtle inner blueprint framing ticks */}
        <g className="stroke-line/60" strokeWidth="1" fill="none">
          <line x1="10" y1="18" x2="22" y2="18" />
          <line x1="10" y1="18" x2="10" y2="30" />
          <line x1="530" y1="18" x2="518" y2="18" />
          <line x1="530" y1="18" x2="530" y2="30" />
          <line x1="10" y1="408" x2="22" y2="408" />
          <line x1="10" y1="408" x2="10" y2="396" />
          <line x1="530" y1="408" x2="518" y2="408" />
          <line x1="530" y1="408" x2="530" y2="396" />
        </g>

        {/* Progressive routing connectors */}
        <g fill="none" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
          {EDGES.map((edge) => (
            <path
              key={edge.id}
              d={edge.d}
              pathLength={edge.dashed ? undefined : 1}
              data-edge-delay={edge.delayMs}
              data-edge-dashed={edge.dashed ? 'true' : 'false'}
              className={STROKE_CLASS[edge.tone]}
              strokeDasharray={edge.dashed ? '4 4' : undefined}
            />
          ))}
        </g>

        {/* NODE 01: Host Shell */}
        <g>
          <rect
            x="96"
            y="34"
            width="348"
            height="78"
            rx="4"
            className="fill-background stroke-signal"
            strokeWidth="1.5"
          />
          <rect x="96" y="34" width="348" height="22" rx="4" className="fill-signal/15" />
          <text
            x="110"
            y="49"
            className="fill-signal font-mono text-[10px] font-medium tracking-widest uppercase"
          >
            N-01 · HOST SHELL
          </text>
          <text
            x="430"
            y="49"
            textAnchor="end"
            className="fill-muted-foreground font-mono text-[9.5px]"
          >
            MSAL · RBAC
          </text>
          <text
            x="110"
            y="77"
            className="fill-foreground font-display text-[14px] font-semibold"
          >
            Micro-Frontend Container
          </text>
          <text x="110" y="96" className="fill-muted-foreground font-mono text-[10px]">
            Vite / Webpack Module Federation · Dynamic Remotes
          </text>
        </g>

        {/* NODE 02: Remote A (BDR) */}
        <g>
          <rect
            x="18"
            y="162"
            width="156"
            height="62"
            rx="4"
            className="fill-background stroke-trace"
            strokeWidth="1.25"
          />
          <text x="28" y="180" className="fill-trace font-mono text-[9.5px] tracking-wider">
            REMOTE A
          </text>
          <text
            x="28"
            y="198"
            className="fill-foreground font-display text-[12.5px] font-semibold"
          >
            BDR Module
          </text>
          <text x="28" y="213" className="fill-muted-foreground font-mono text-[9px]">
            CSS Isolation · MFE
          </text>
        </g>

        {/* NODE 03: Remote B (NBA) */}
        <g>
          <rect
            x="192"
            y="162"
            width="156"
            height="62"
            rx="4"
            className="fill-background stroke-trace"
            strokeWidth="1.25"
          />
          <text x="202" y="180" className="fill-trace font-mono text-[9.5px] tracking-wider">
            REMOTE B
          </text>
          <text
            x="202"
            y="198"
            className="fill-foreground font-display text-[12.5px] font-semibold"
          >
            NBA Engine
          </text>
          <text x="202" y="213" className="fill-muted-foreground font-mono text-[9px]">
            React · Query · State
          </text>
        </g>

        {/* NODE 04: Remote C (Rules Engine) */}
        <g>
          <rect
            x="366"
            y="162"
            width="156"
            height="62"
            rx="4"
            className="fill-background stroke-trace"
            strokeWidth="1.25"
          />
          <text x="376" y="180" className="fill-trace font-mono text-[9.5px] tracking-wider">
            REMOTE C
          </text>
          <text
            x="376"
            y="198"
            className="fill-foreground font-display text-[12.5px] font-semibold"
          >
            Rules Engine
          </text>
          <text x="376" y="213" className="fill-muted-foreground font-mono text-[9px]">
            Async Load · TDD
          </text>
        </g>

        {/* NODE 05: Design System */}
        <g>
          <rect
            x="54"
            y="248"
            width="204"
            height="68"
            rx="4"
            className="fill-background stroke-line"
            strokeWidth="1.25"
          />
          <text
            x="68"
            y="267"
            className="fill-muted-foreground font-mono text-[9.5px] tracking-wider"
          >
            N-02 · UI INFRASTRUCTURE
          </text>
          <text
            x="68"
            y="286"
            className="fill-foreground font-display text-[13px] font-semibold"
          >
            Design System
          </text>
          <text x="68" y="303" className="fill-muted-foreground font-mono text-[9.5px]">
            Tokens · Primitives · A11y
          </text>
        </g>

        {/* NODE 06: API Gateway */}
        <g>
          <rect
            x="282"
            y="248"
            width="204"
            height="68"
            rx="4"
            className="fill-background stroke-trace"
            strokeWidth="1.25"
          />
          <text x="296" y="267" className="fill-trace font-mono text-[9.5px] tracking-wider">
            N-03 · PLATFORM LAYER
          </text>
          <text
            x="296"
            y="286"
            className="fill-foreground font-display text-[13px] font-semibold"
          >
            API Gateway &amp; Data
          </text>
          <text x="296" y="303" className="fill-muted-foreground font-mono text-[9.5px]">
            Node · Python · GraphQL · REST
          </text>
        </g>

        {/* NODE 07: Agentic / AI Pipeline */}
        <g>
          <rect
            x="66"
            y="340"
            width="408"
            height="60"
            rx="4"
            className="fill-background stroke-signal"
            strokeWidth="1.5"
          />
          <circle cx="84" cy="360" r="4" className="fill-ok" />
          <text
            x="96"
            y="363"
            className="fill-signal font-mono text-[9.5px] font-medium tracking-widest uppercase"
          >
            N-04 · AGENTIC / AI PIPELINE
          </text>
          <text x="82" y="384" className="fill-foreground font-mono text-[9.5px]">
            Specs → Custom Skills → MCP Tools → Validation Loops
          </text>
        </g>

        {/* Junction dots rendered above node borders for clean terminal visibility */}
        <g>
          <circle cx="176" cy="112" r="3" className="fill-trace" />
          <circle cx="270" cy="112" r="3" className="fill-trace" />
          <circle cx="364" cy="112" r="3" className="fill-trace" />
          <circle cx="96" cy="162" r="3" className="fill-trace" />
          <circle cx="270" cy="162" r="3" className="fill-trace" />
          <circle cx="444" cy="162" r="3" className="fill-trace" />
          <circle cx="156" cy="340" r="3" className="fill-signal" />
          <circle cx="384" cy="340" r="3" className="fill-signal" />
        </g>
      </svg>

      <div className="mt-2 flex items-center justify-between border-t border-line pt-2 font-mono text-[10.5px] text-muted-foreground">
        <span>BOUNDARIES: ISOLATED</span>
        <a
          href="#systems"
          className="text-trace transition-colors hover:text-signal"
        >
          OPEN INTERACTIVE LAB →
        </a>
      </div>

      <figcaption className="sr-only">
        Architectural schematic illustrating a Micro-Frontend Host Shell with MSAL and RBAC
        orchestrating three dynamic remote modules (BDR, NBA Engine, Rules Engine), supported by a
        shared Design System, an API Gateway and Data layer (Node, Python, GraphQL, REST), and an
        Agentic AI Pipeline running specs, custom skills, MCP tools, and validation loops.
      </figcaption>
    </figure>
  );
}
