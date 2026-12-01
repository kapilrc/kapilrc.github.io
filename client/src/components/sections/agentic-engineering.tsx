import { useRef, useState } from 'react';
import type React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Cpu,
  FileCode2,
  Plug,
  ShieldCheck,
} from 'lucide-react';
import { AGENTIC_STAGES } from '@/data';
import Section from '@/components/layout/section';
import Reveal from '@/components/sections/reveal';
import { cn } from '@/lib/utils';

const STAGE_ICONS = [FileCode2, Cpu, Plug, CheckCircle2] as const;

const AI_CREDENTIALS = [
  'Claude Code — Agentic Coding',
  'MS AI-900',
  'Google AI White Belt',
] as const;

export default function AgenticEngineering(): React.JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectStage = (nextIndex: number, moveFocus = false) => {
    const bounded = (nextIndex + AGENTIC_STAGES.length) % AGENTIC_STAGES.length;
    setActiveIndex(bounded);
    if (moveFocus) {
      tabRefs.current[bounded]?.focus();
    }
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        selectStage(idx + 1, true);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        selectStage(idx - 1, true);
        break;
      case 'Home':
        event.preventDefault();
        selectStage(0, true);
        break;
      case 'End':
        event.preventDefault();
        selectStage(AGENTIC_STAGES.length - 1, true);
        break;
      default:
        break;
    }
  };

  return (
    <Section
      id="ai"
      index="05"
      eyebrow="AGENTIC ENGINEERING"
      title="Spec-driven AI workflows"
      lede="How I integrate agentic coding into enterprise software delivery — pairing explicit contracts, reusable agent skills, MCP tooling, and automated validation loops."
    >
      <Reveal className="space-y-6">
        {/* Schematic 4-stage interactive pipeline header */}
        <div className="hairline tick-corners rounded-[var(--radius)] bg-card/90 p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            <span>FIG. 05 — AGENTIC SDLC PIPELINE</span>
            <span className="text-trace">SPECS → SKILLS → MCP → VALIDATION</span>
          </div>

          {/* Keyboard-accessible stage tablist (all 4 titles + summaries always visible in DOM) */}
          <div
            role="tablist"
            aria-label="Agentic engineering workflow stages"
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {AGENTIC_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx] ?? Cpu;
              const isActive = idx === activeIndex;
              const tabId = `ai-tab-${stage.id}`;
              const panelId = `ai-panel-${stage.id}`;

              return (
                <button
                  key={stage.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={panelId}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => selectStage(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={cn(
                    'hairline group relative flex flex-col items-start rounded-sm p-4 text-left transition-colors',
                    isActive
                      ? 'border-signal bg-background text-foreground'
                      : 'bg-background/55 text-muted-foreground hover:border-trace hover:text-foreground',
                  )}
                >
                  <div className="mb-2.5 flex w-full items-center justify-between gap-2">
                    <span
                      className={cn(
                        'font-mono text-[11px] font-medium tracking-widest uppercase',
                        isActive ? 'text-signal' : 'text-trace',
                      )}
                    >
                      {stage.code}
                    </span>
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0',
                        isActive ? 'text-signal' : 'text-muted-foreground group-hover:text-trace',
                      )}
                      aria-hidden="true"
                    />
                  </div>

                  <span className="font-display text-sm leading-snug font-semibold text-foreground sm:text-base">
                    {stage.title}
                  </span>

                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {stage.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Stage detail panels — all 4 kept in DOM for prerender completeness */}
          <div className="mt-6 border-t border-line pt-6">
            {AGENTIC_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const tabId = `ai-tab-${stage.id}`;
              const panelId = `ai-panel-${stage.id}`;

              return (
                <div
                  key={stage.id}
                  id={panelId}
                  role="tabpanel"
                  aria-labelledby={tabId}
                  hidden={!isActive}
                  className={cn(!isActive && 'hidden')}
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="eyebrow text-signal">
                        {stage.code} — {stage.shortLabel}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-semibold text-foreground sm:text-xl">
                        {stage.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => selectStage(idx - 1)}
                        aria-label="Previous workflow stage"
                        className="hairline inline-flex h-8 items-center gap-1 rounded-sm bg-background px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:border-trace hover:text-foreground"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="hidden sm:inline">Prev</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => selectStage(idx + 1)}
                        aria-label="Next workflow stage"
                        className="hairline inline-flex h-8 items-center gap-1 rounded-sm bg-background px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:border-signal hover:text-foreground"
                      >
                        <span className="hidden sm:inline">Next</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* 4-cell Blueprint specification matrix */}
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="hairline rounded-sm bg-background/75 p-4">
                      <h4 className="eyebrow mb-1.5 text-trace">01 · Inputs</h4>
                      <p className="text-sm leading-relaxed text-foreground/90">{stage.inputs}</p>
                    </div>

                    <div className="hairline rounded-sm bg-background/75 p-4">
                      <h4 className="eyebrow mb-1.5 text-signal">02 · Mechanism</h4>
                      <p className="text-sm leading-relaxed text-foreground/90">
                        {stage.mechanism}
                      </p>
                    </div>

                    <div className="hairline rounded-sm bg-background/75 p-4">
                      <h4 className="eyebrow mb-1.5 flex items-center gap-1.5 text-foreground">
                        <ShieldCheck className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                        <span>03 · Guardrails</span>
                      </h4>
                      <p className="text-sm leading-relaxed text-foreground/90">
                        {stage.guardrails}
                      </p>
                    </div>

                    <div className="hairline rounded-sm bg-background/75 p-4">
                      <h4 className="eyebrow mb-1.5 text-ok">04 · Enterprise Quality Checks</h4>
                      <p className="text-sm leading-relaxed text-foreground/90">
                        {stage.qualityChecks}
                      </p>
                    </div>
                  </div>

                  {/* Stage tooling chips */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line/70 pt-4">
                    <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                      Tooling &amp; practice:
                    </span>
                    <ul className="flex flex-wrap gap-1.5">
                      {stage.tools.map((tool) => (
                        <li
                          key={tool}
                          className="hairline rounded-sm bg-background px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Verified AI certifications grounding bar */}
        <div className="hairline flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius)] bg-card/75 px-4 py-3 text-xs">
          <div className="inline-flex items-center gap-2 font-mono text-muted-foreground">
            <BadgeCheck className="h-4 w-4 shrink-0 text-ok" aria-hidden="true" />
            <span className="uppercase tracking-wider text-foreground">Verified AI credentials</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-muted-foreground">
            {AI_CREDENTIALS.map((credential, idx) => (
              <span key={credential} className="inline-flex items-center gap-3">
                {idx > 0 ? <span aria-hidden="true">·</span> : null}
                <span>{credential}</span>
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
