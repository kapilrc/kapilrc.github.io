import { useEffect, useState } from 'react';
import type React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  AUTH_ACTORS,
  AUTH_SCENARIOS,
  type AuthActorId,
  type AuthScenarioId,
  type StepTone,
} from '@/data/blueprint-auth';
import { cn } from '@/lib/utils';

const ACTOR_X: Record<AuthActorId, number> = {
  'remote-ui': 84,
  'auth-broker': 247,
  'refresh-queue': 410,
  idp: 573,
  'api-gateway': 736,
};

const TONE_STROKE: Record<StepTone, string> = {
  trace: 'stroke-trace',
  signal: 'stroke-signal',
  ok: 'stroke-ok',
  warn: 'stroke-warn',
};

const TONE_FILL: Record<StepTone, string> = {
  trace: 'fill-trace',
  signal: 'fill-signal',
  ok: 'fill-ok',
  warn: 'fill-warn',
};

const TONE_BADGE_CLASS: Record<StepTone, string> = {
  trace: 'border-trace/50 bg-trace/10 text-trace',
  signal: 'border-signal/50 bg-signal/10 text-signal',
  ok: 'border-ok/40 bg-ok/10 text-ok',
  warn: 'border-warn/50 bg-warn/10 text-warn',
};

const TONE_DOT_CLASS: Record<StepTone, string> = {
  trace: 'bg-trace',
  signal: 'bg-signal',
  ok: 'bg-ok',
  warn: 'bg-warn',
};

export default function AuthSequenceDiagram(): React.JSX.Element {
  const [scenarioId, setScenarioId] =
    useState<AuthScenarioId>('refresh-storm');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const scenario =
    AUTH_SCENARIOS.find((item) => item.id === scenarioId) ?? AUTH_SCENARIOS[0];
  const stepCount = scenario.steps.length;
  const activeStep = scenario.steps[activeStepIndex] ?? scenario.steps[0];

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev >= stepCount - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1700);

    return () => window.clearInterval(timer);
  }, [isPlaying, stepCount]);

  const handleSelectScenario = (nextId: AuthScenarioId) => {
    setScenarioId(nextId);
    setActiveStepIndex(0);
    setIsPlaying(false);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setActiveStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setActiveStepIndex((prev) => Math.min(stepCount - 1, prev + 1));
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (activeStepIndex >= stepCount - 1) {
      setActiveStepIndex(0);
    }
    setIsPlaying(true);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setActiveStepIndex(0);
  };

  const activeActors = new Set<AuthActorId>([activeStep.from, activeStep.to]);

  return (
    <section
      aria-labelledby="bp01-sequence-title"
      className="border-t border-line pt-10 sm:pt-12"
    >
      <div className="mb-6 max-w-3xl">
        <div className="mb-2 flex items-center gap-3">
          <span className="eyebrow text-signal">
            PLATE 01 / PROTOCOL SEQUENCE EXPLORER
          </span>
          <span aria-hidden="true" className="h-px max-w-16 flex-1 bg-line" />
        </div>
        <h2
          id="bp01-sequence-title"
          className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Interactive Auth, Refresh &amp; 401 Queue Flows
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Step through five production authentication scenarios across the
          micro-frontend host broker, single-flight 401 queue, OIDC identity
          provider, and API Gateway.
        </p>
      </div>

      {/* Scenario Selector */}
      <div
        role="group"
        aria-label="Authentication flow scenarios"
        className="mb-4 flex flex-wrap gap-2"
      >
        {AUTH_SCENARIOS.map((item) => {
          const isSelected = item.id === scenario.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelectScenario(item.id)}
              className={cn(
                'inline-flex items-center gap-2 rounded-[var(--radius)] border px-3 py-2 font-mono text-xs transition-colors',
                isSelected
                  ? 'border-signal bg-signal font-medium text-signal-foreground'
                  : 'border-line bg-card text-muted-foreground hover:border-signal/60 hover:text-foreground',
              )}
            >
              <span className="opacity-80">{item.code}</span>
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Scenario Header + Playback Bar */}
      <div className="hairline tick-corners rounded-[var(--radius)] bg-card/90 p-3 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-3.5">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] tracking-wider text-signal uppercase">
                {scenario.code}
              </span>
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10.5px] font-medium tracking-wider uppercase',
                  TONE_BADGE_CLASS[scenario.tone],
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    TONE_DOT_CLASS[scenario.tone],
                  )}
                />
                {scenario.badge}
              </span>
            </div>
            <h3 className="mt-1 font-display text-lg font-semibold text-foreground sm:text-xl">
              {scenario.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {scenario.summary}
            </p>
          </div>

          {/* Playback Controls */}
          <div
            role="group"
            aria-label="Sequence playback controls"
            className="flex max-w-full flex-wrap items-center gap-1.5 lg:shrink-0"
          >
            <button
              type="button"
              onClick={handlePrev}
              disabled={activeStepIndex === 0}
              aria-label="Previous sequence step"
              className="hairline inline-flex items-center gap-1 rounded-[var(--radius)] bg-background px-2.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-signal disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Prev
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={activeStepIndex >= stepCount - 1}
              aria-label="Next sequence step"
              className="hairline inline-flex items-center gap-1 rounded-[var(--radius)] bg-background px-2.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-signal disabled:cursor-not-allowed disabled:opacity-45"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-pressed={isPlaying}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-[var(--radius)] border px-2.5 py-1.5 font-mono text-xs transition-colors',
                isPlaying
                  ? 'border-signal bg-signal/15 text-signal'
                  : 'border-line bg-background text-foreground hover:border-signal',
              )}
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {isPlaying ? 'Pause' : 'Auto-Play'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset sequence to step 1"
              className="hairline inline-flex items-center gap-1 rounded-[var(--radius)] bg-background px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-signal hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {/* Live Step Narration Banner */}
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius)] border border-line bg-background/80 px-3.5 py-2.5"
        >
          <div className="min-w-0 flex-1 text-xs leading-relaxed text-foreground sm:text-sm">
            <span className="mr-2 font-mono text-[11px] font-medium tracking-wider text-signal uppercase">
              STEP 0{activeStep.step} / 0{stepCount}:
            </span>
            <span>{activeStep.detail}</span>
          </div>
          {activeStep.status ? (
            <span
              className={cn(
                'shrink-0 rounded-[var(--radius-sm)] border px-2 py-0.5 font-mono text-[10.5px] font-medium uppercase',
                TONE_BADGE_CLASS[activeStep.tone],
              )}
            >
              {activeStep.status}
            </span>
          ) : null}
        </div>

        {/* SVG Sequence Diagram */}
        <figure className="mt-4 min-w-0">
          <div className="min-w-0 overflow-x-auto">
            <svg
              viewBox="0 0 820 408"
              aria-hidden="true"
              focusable="false"
              className="h-auto w-full min-w-[600px] select-none"
            >
              {/* Inner corner ticks */}
              <g className="stroke-line/60" strokeWidth="1" fill="none">
                <line x1="4" y1="6" x2="14" y2="6" />
                <line x1="4" y1="6" x2="4" y2="16" />
                <line x1="816" y1="6" x2="806" y2="6" />
                <line x1="816" y1="6" x2="816" y2="16" />
                <line x1="4" y1="402" x2="14" y2="402" />
                <line x1="4" y1="402" x2="4" y2="392" />
                <line x1="816" y1="402" x2="806" y2="402" />
                <line x1="816" y1="402" x2="816" y2="392" />
              </g>

              {/* Vertical actor lifelines */}
              <g fill="none">
                {AUTH_ACTORS.map((actor) => {
                  const isActiveActor = activeActors.has(actor.id);
                  return (
                    <line
                      key={`line-${actor.id}`}
                      x1={actor.centerX}
                      y1="66"
                      x2={actor.centerX}
                      y2="392"
                      strokeDasharray="4 4"
                      strokeWidth={isActiveActor ? 1.5 : 1}
                      className={cn(
                        'transition-colors duration-200',
                        isActiveActor ? 'stroke-trace/80' : 'stroke-line/80',
                      )}
                    />
                  );
                })}
              </g>

              {/* Actor headers */}
              {AUTH_ACTORS.map((actor) => {
                const isActiveActor = activeActors.has(actor.id);
                const x = actor.centerX - 71;
                return (
                  <g key={actor.id}>
                    <rect
                      x={x}
                      y="16"
                      width="142"
                      height="50"
                      rx="4"
                      className={cn(
                        'fill-background transition-colors duration-200',
                        isActiveActor ? 'stroke-signal' : 'stroke-line',
                      )}
                      strokeWidth={isActiveActor ? 1.75 : 1.2}
                    />
                    <rect
                      x={x + 1}
                      y="17"
                      width="140"
                      height="16"
                      rx="3"
                      className={
                        isActiveActor ? 'fill-signal/15' : 'fill-muted/50'
                      }
                    />
                    <text
                      x={actor.centerX}
                      y="28"
                      textAnchor="middle"
                      className={cn(
                        'font-mono text-[8.5px] font-medium tracking-wider uppercase',
                        isActiveActor
                          ? 'fill-signal'
                          : 'fill-muted-foreground',
                      )}
                    >
                      {actor.code}
                    </text>
                    <text
                      x={actor.centerX}
                      y="45"
                      textAnchor="middle"
                      className="fill-foreground font-display text-[11.5px] font-semibold"
                    >
                      {actor.label}
                    </text>
                    <text
                      x={actor.centerX}
                      y="59"
                      textAnchor="middle"
                      className="fill-muted-foreground font-mono text-[8.5px]"
                    >
                      {actor.subtitle}
                    </text>
                  </g>
                );
              })}

              {/* Sequence message arrows */}
              {scenario.steps.map((step, index) => {
                const rowY = 104 + index * 50;
                const fromX = ACTOR_X[step.from];
                const toX = ACTOR_X[step.to];
                const isActive = index === activeStepIndex;
                const isPast = index < activeStepIndex;
                const isSelf = step.from === step.to;

                const strokeClass = isActive
                  ? TONE_STROKE[step.tone]
                  : isPast
                    ? 'stroke-trace/75'
                    : 'stroke-line';

                const fillClass = isActive
                  ? TONE_FILL[step.tone]
                  : isPast
                    ? 'fill-trace/75'
                    : 'fill-line';

                const labelText = `0${step.step} ${step.label}`;
                const pillWidth = Math.min(
                  270,
                  Math.max(132, labelText.length * 5.8 + 22),
                );

                if (isSelf) {
                  const loopLeft = step.from === 'api-gateway';
                  const loopEdgeX = loopLeft ? fromX - 42 : fromX + 42;
                  const arrowTipX = fromX + (loopLeft ? -2 : 2);
                  const arrowPoints = loopLeft
                    ? `${arrowTipX},${rowY + 12} ${arrowTipX - 8},${rowY + 8} ${arrowTipX - 8},${rowY + 16}`
                    : `${arrowTipX},${rowY + 12} ${arrowTipX + 8},${rowY + 8} ${arrowTipX + 8},${rowY + 16}`;
                  const rawPillX = loopLeft
                    ? fromX - pillWidth - 8
                    : fromX + 8;
                  const pillX = Math.max(
                    12,
                    Math.min(808 - pillWidth, rawPillX),
                  );

                  return (
                    <g
                      key={`${scenario.id}-s${step.step}`}
                      className={cn(
                        'transition-opacity duration-200',
                        isActive
                          ? 'opacity-100'
                          : isPast
                            ? 'opacity-90'
                            : 'opacity-55',
                      )}
                    >
                      <path
                        d={`M ${fromX} ${rowY - 6} L ${loopEdgeX} ${rowY - 6} L ${loopEdgeX} ${rowY + 12} L ${fromX} ${rowY + 12}`}
                        fill="none"
                        className={strokeClass}
                        strokeWidth={isActive ? 2.1 : 1.35}
                      />
                      <circle
                        cx={fromX}
                        cy={rowY - 6}
                        r={isActive ? 3.2 : 2.3}
                        className={fillClass}
                      />
                      <polygon points={arrowPoints} className={fillClass} />
                      <rect
                        x={pillX}
                        y={rowY - 26}
                        width={pillWidth}
                        height="17"
                        rx="3"
                        className={cn(
                          'fill-background',
                          isActive ? strokeClass : 'stroke-line/80',
                        )}
                        strokeWidth={isActive ? 1.25 : 0.9}
                      />
                      <text
                        x={pillX + pillWidth / 2}
                        y={rowY - 14.5}
                        textAnchor="middle"
                        className={cn(
                          'font-mono text-[9px]',
                          isActive
                            ? 'fill-foreground font-medium'
                            : 'fill-muted-foreground',
                        )}
                      >
                        {labelText}
                      </text>
                    </g>
                  );
                }

                const goingRight = toX > fromX;
                const lineEndX = goingRight ? toX - 7 : toX + 7;
                const arrowPoints = goingRight
                  ? `${toX},${rowY} ${toX - 8},${rowY - 4} ${toX - 8},${rowY + 4}`
                  : `${toX},${rowY} ${toX + 8},${rowY - 4} ${toX + 8},${rowY + 4}`;
                const midX = (fromX + toX) / 2;
                const pillX = Math.max(
                  12,
                  Math.min(808 - pillWidth, midX - pillWidth / 2),
                );

                return (
                  <g
                    key={`${scenario.id}-s${step.step}`}
                    className={cn(
                      'transition-opacity duration-200',
                      isActive
                        ? 'opacity-100'
                        : isPast
                          ? 'opacity-90'
                          : 'opacity-55',
                    )}
                  >
                    <line
                      x1={fromX}
                      y1={rowY}
                      x2={lineEndX}
                      y2={rowY}
                      className={strokeClass}
                      strokeWidth={isActive ? 2.2 : 1.4}
                      strokeDasharray={step.dashed ? '5 3' : undefined}
                    />
                    <circle
                      cx={fromX}
                      cy={rowY}
                      r={isActive ? 3.4 : 2.4}
                      className={fillClass}
                    />
                    <polygon points={arrowPoints} className={fillClass} />
                    <rect
                      x={pillX}
                      y={rowY - 22}
                      width={pillWidth}
                      height="17"
                      rx="3"
                      className={cn(
                        'fill-background',
                        isActive ? strokeClass : 'stroke-line/80',
                      )}
                      strokeWidth={isActive ? 1.25 : 0.9}
                    />
                    <text
                      x={pillX + pillWidth / 2}
                      y={rowY - 10.5}
                      textAnchor="middle"
                      className={cn(
                        'font-mono text-[9px]',
                        isActive
                          ? 'fill-foreground font-medium'
                          : 'fill-muted-foreground',
                      )}
                    >
                      {labelText}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <figcaption className="sr-only">
            Sequence diagram for {scenario.title}. {scenario.summary}
          </figcaption>
        </figure>

        {/* Full Readable Step List (always in prerendered DOM & interactive) */}
        <div className="mt-4 border-t border-line pt-4">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            <span>PROTOCOL TRACE STEPS (SELECT ANY STEP TO INSPECT)</span>
            <span className="text-trace">INVARIANT CHECK</span>
          </div>
          <ol className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {scenario.steps.map((step, index) => {
              const isSelected = index === activeStepIndex;
              return (
                <li key={`${scenario.id}-list-${step.step}`}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStepIndex(index);
                    }}
                    className={cn(
                      'flex w-full items-start gap-2.5 rounded-[var(--radius)] border p-2.5 text-left transition-colors',
                      isSelected
                        ? 'border-signal bg-signal/10'
                        : 'border-line/80 bg-background/70 hover:border-trace/60',
                    )}
                  >
                    <span
                      className={cn(
                        'mt-0.5 inline-flex h-5 w-6 shrink-0 items-center justify-center rounded-[var(--radius-sm)] font-mono text-[10.5px] font-medium',
                        isSelected
                          ? 'bg-signal text-signal-foreground'
                          : 'bg-muted text-muted-foreground',
                      )}
                    >
                      0{step.step}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-xs font-medium text-foreground">
                        {step.label}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                        {step.detail}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <p className="mt-3 rounded-[var(--radius)] border border-dashed border-line bg-background/60 px-3 py-2 font-mono text-xs text-muted-foreground">
            <span className="text-signal">ARCHITECTURAL INVARIANT: </span>
            {scenario.keyInvariant}
          </p>
        </div>
      </div>
    </section>
  );
}
