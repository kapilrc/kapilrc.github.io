import type React from 'react';
import { ArrowLeft, ArrowUpRight, Blocks, GitBranch, Key } from 'lucide-react';
import { Link } from 'wouter';
import LiveSchemaWorkbench from './live-schema-workbench';
import SchemaAdrPanel from './schema-adr-panel';
import SchemaPipelineDiagram from './schema-pipeline-diagram';

const SCHEMA_INVARIANTS = [
  {
    code: 'INV-01',
    icon: Blocks,
    title: 'Versioned Component Registry',
    detail:
      'Every schema widget resolves through a typed React component registry with safe fallback boundaries for unknown blocks.',
  },
  {
    code: 'INV-02',
    icon: GitBranch,
    title: 'Pure DAG Visibility Rules',
    detail:
      'Conditional branching runs through a declarative predicate AST (eq, neq, lte, gte, includes) with zero JS eval().',
  },
  {
    code: 'INV-03',
    icon: Key,
    title: 'Stable Export Field Keys',
    detail:
      'Analytics, JSON, and CSV exports bind to immutable machine keys so visual block reordering never corrupts data pipelines.',
  },
] as const;

export default function SchemaDrivenUiShowcase(): React.JSX.Element {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Blueprint Header */}
      <header className="mb-10 sm:mb-12">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <span className="eyebrow text-signal">
            BP-02 / REFERENCE ARCHITECTURE
          </span>
          <span aria-hidden="true" className="h-px max-w-16 flex-1 bg-line" />
          <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-ok/40 bg-ok/10 px-2 py-0.5 font-mono text-[10.5px] font-medium tracking-wider text-ok uppercase">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ok" />
            LIVE INTERACTIVE BLUEPRINT
          </span>
        </div>

        <h1 className="font-display text-[length:var(--text-section)] leading-[1.12] font-semibold tracking-tight text-foreground">
          Schema-Driven Dynamic UI &amp; Conditional Form Engine
        </h1>

        <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          An NDA-free, working reference architecture demonstrating how Headless
          CMS layouts, multi-step B2B surveys, and enterprise onboarding flows
          compose dynamically from declarative JSON contracts with pure DAG
          branching, active-branch validation, and stable key exports.
        </p>

        {/* Three Architectural Invariants */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-3">
          {SCHEMA_INVARIANTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.code}
                className="hairline tick-corners rounded-[var(--radius)] bg-card/85 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-wider text-trace uppercase">
                    {item.code}
                  </span>
                  <Icon className="h-4 w-4 text-signal" aria-hidden="true" />
                </div>
                <h2 className="mt-2 font-display text-base font-semibold text-foreground">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </header>

      {/* Interactive Plates */}
      <div className="space-y-12 sm:space-y-16">
        <SchemaPipelineDiagram />
        <LiveSchemaWorkbench />
        <SchemaAdrPanel />
      </div>

      {/* Footer Navigation */}
      <nav
        aria-label="Blueprint navigation"
        className="mt-12 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius)] border border-dashed border-line bg-card/60 px-4 py-3.5"
      >
        <Link
          href="/blueprints/zero-trust-auth-rbac"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-signal transition-colors hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          BP-01: Zero-Trust Auth &amp; RBAC
        </Link>
        <Link
          href="/blueprints"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-trace hover:underline"
        >
          All Reference Blueprints
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
