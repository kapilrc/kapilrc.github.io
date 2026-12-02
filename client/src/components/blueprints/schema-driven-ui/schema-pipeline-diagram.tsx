import { useState } from 'react';
import type React from 'react';
import {
  SCHEMA_PIPELINE_STAGES,
  type PipelineStageSpec,
} from '@/data/blueprint-schema-ui';
import { cn } from '@/lib/utils';

const ACCENT_STROKE: Record<PipelineStageSpec['accent'], string> = {
  trace: 'stroke-trace',
  signal: 'stroke-signal',
  ok: 'stroke-ok',
};

const ACCENT_TEXT: Record<PipelineStageSpec['accent'], string> = {
  trace: 'fill-trace',
  signal: 'fill-signal',
  ok: 'fill-ok',
};

const ACCENT_FILL: Record<PipelineStageSpec['accent'], string> = {
  trace: 'fill-trace/12',
  signal: 'fill-signal/15',
  ok: 'fill-ok/12',
};

export default function SchemaPipelineDiagram(): React.JSX.Element {
  const [selectedId, setSelectedId] = useState<string>(
    SCHEMA_PIPELINE_STAGES[0].id,
  );

  const selectedStage =
    SCHEMA_PIPELINE_STAGES.find((stage) => stage.id === selectedId) ??
    SCHEMA_PIPELINE_STAGES[0];

  return (
    <section
      aria-labelledby="bp02-pipeline-title"
      className="border-t border-line pt-10 sm:pt-12"
    >
      <div className="mb-6 max-w-3xl">
        <div className="mb-2 flex items-center gap-3">
          <span className="eyebrow text-signal">
            PLATE 01 / DECLARATIVE RENDER PIPELINE
          </span>
          <span aria-hidden="true" className="h-px max-w-16 flex-1 bg-line" />
        </div>
        <h2
          id="bp02-pipeline-title"
          className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          From JSON Schema Contract to Validated Surface
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Select any stage to inspect how declarative JSON contracts pass
          through the versioned Component Registry, pure DAG Rule Evaluator, and
          active-branch Validation Gate before emitting live UI and structured
          exports.
        </p>
      </div>

      <figure className="hairline tick-corners min-w-0 rounded-[var(--radius)] bg-card/90 p-3 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          <span>FIG. BP02.1 / SCHEMA EXECUTION PIPELINE</span>
          <span className="text-trace">NO EVAL · PURE DAG · STABLE KEYS</span>
        </div>

        {/* Interactive Blueprint SVG */}
        <div className="min-w-0 overflow-x-auto">
          <svg
            viewBox="0 0 820 150"
            role="group"
            aria-label="Five-stage schema-driven UI execution pipeline"
            className="h-auto w-full min-w-[640px] select-none"
          >
            {/* Connectors */}
            <g fill="none" strokeWidth="1.5" strokeLinecap="square">
              {SCHEMA_PIPELINE_STAGES.slice(0, -1).map((stage, index) => {
                const next = SCHEMA_PIPELINE_STAGES[index + 1];
                const startX = stage.x + 144;
                const endX = next.x;
                const isAdjacentSelected =
                  stage.id === selectedStage.id || next.id === selectedStage.id;
                return (
                  <g key={`conn-${stage.id}`}>
                    <line
                      x1={startX}
                      y1="74"
                      x2={endX - 6}
                      y2="74"
                      className={
                        isAdjacentSelected ? 'stroke-signal' : 'stroke-trace'
                      }
                    />
                    <polygon
                      points={`${endX},74 ${endX - 7},70 ${endX - 7},78`}
                      className={
                        isAdjacentSelected ? 'fill-signal' : 'fill-trace'
                      }
                    />
                  </g>
                );
              })}
            </g>

            {/* Stage Nodes */}
            {SCHEMA_PIPELINE_STAGES.map((stage) => {
              const isSelected = stage.id === selectedStage.id;
              return (
                <g
                  key={stage.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${stage.code} ${stage.label}: ${stage.subtitle}`}
                  onClick={() => setSelectedId(stage.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedId(stage.id);
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  <rect
                    x={stage.x}
                    y="24"
                    width="144"
                    height="100"
                    rx="4"
                    className={cn(
                      'fill-background transition-colors duration-200',
                      isSelected ? 'stroke-signal' : ACCENT_STROKE[stage.accent],
                    )}
                    strokeWidth={isSelected ? 2 : 1.25}
                  />
                  <rect
                    x={stage.x + 1}
                    y="25"
                    width="142"
                    height="22"
                    rx="3"
                    className={
                      isSelected ? 'fill-signal/20' : ACCENT_FILL[stage.accent]
                    }
                  />
                  <text
                    x={stage.x + 10}
                    y="39"
                    className={cn(
                      'font-mono text-[9px] font-medium tracking-wider uppercase',
                      isSelected ? 'fill-signal' : ACCENT_TEXT[stage.accent],
                    )}
                  >
                    {stage.code}
                  </text>
                  <text
                    x={stage.x + 10}
                    y="69"
                    className="fill-foreground font-display text-[11.5px] font-semibold"
                  >
                    {stage.label}
                  </text>
                  <text
                    x={stage.x + 10}
                    y="92"
                    className="fill-muted-foreground font-mono text-[8.8px]"
                  >
                    {stage.subtitle}
                  </text>
                  <text
                    x={stage.x + 10}
                    y="113"
                    className={cn(
                      'font-mono text-[8.5px] uppercase',
                      isSelected ? 'fill-signal' : 'fill-muted-foreground',
                    )}
                  >
                    {isSelected ? 'ACTIVE STAGE' : 'CLICK TO INSPECT'}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Active Stage Specification Readout */}
        <div
          role="status"
          aria-live="polite"
          className="mt-4 rounded-[var(--radius)] border border-signal/50 bg-background/85 p-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium text-signal uppercase">
              {selectedStage.code} / {selectedStage.label}
            </span>
            <span className="font-mono text-[11px] text-trace">
              {selectedStage.subtitle}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
            {selectedStage.detail}
          </p>
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            <span className="text-ok">GUARANTEE: </span>
            {selectedStage.guarantee}
          </p>
        </div>

        {/* Full Readable Stage Cards (always in prerendered HTML) */}
        <ol className="mt-4 grid grid-cols-1 gap-2.5 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-5">
          {SCHEMA_PIPELINE_STAGES.map((stage) => {
            const isSelected = stage.id === selectedStage.id;
            return (
              <li key={`card-${stage.id}`}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(stage.id)}
                  className={cn(
                    'flex h-full w-full flex-col rounded-[var(--radius)] border p-2.5 text-left transition-colors',
                    isSelected
                      ? 'border-signal bg-signal/10'
                      : 'border-line/80 bg-background/70 hover:border-trace/60',
                  )}
                >
                  <span className="font-mono text-[10px] tracking-wider text-signal uppercase">
                    {stage.code}
                  </span>
                  <span className="mt-0.5 font-display text-xs font-semibold text-foreground">
                    {stage.label}
                  </span>
                  <span className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                    {stage.subtitle}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <figcaption className="sr-only">
          Five-stage schema-driven UI pipeline: JSON Schema Contract into
          Component Registry, DAG Rule Evaluator, Validation Gate, and Live
          Surface with normalized CSV and JSON export.
        </figcaption>
      </figure>
    </section>
  );
}
