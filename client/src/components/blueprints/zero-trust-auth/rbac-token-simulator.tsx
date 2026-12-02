import { useMemo, useState } from 'react';
import type React from 'react';
import {
  CheckCircle2,
  KeyRound,
  Play,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  PROTECTED_SURFACES,
  SIMULATOR_ROLES,
  TOKEN_STATES,
  buildSimulatedJwtClaims,
  evaluateSurfaceDispatch,
  type DispatchEvaluation,
  type ProtectedSurface,
  type SimulatorRoleId,
  type StepTone,
  type TokenLifecycleState,
} from '@/data/blueprint-auth';
import { cn } from '@/lib/utils';
import MockAppViewport from './mock-app-viewport';

interface TraceLogEntry {
  id: number;
  roleLabel: string;
  tokenLabel: string;
  surface: ProtectedSurface;
  evaluation: DispatchEvaluation;
}

const TONE_CHIP_CLASS: Record<StepTone, string> = {
  ok: 'border-ok/40 bg-ok/10 text-ok',
  signal: 'border-signal/50 bg-signal/10 text-signal',
  trace: 'border-trace/50 bg-trace/10 text-trace',
  warn: 'border-warn/50 bg-warn/10 text-warn',
};

const TONE_DOT_CLASS: Record<StepTone, string> = {
  ok: 'bg-ok',
  signal: 'bg-signal',
  trace: 'bg-trace',
  warn: 'bg-warn',
};

export default function RbacTokenSimulator(): React.JSX.Element {
  const [roleId, setRoleId] = useState<SimulatorRoleId>('viewer');
  const [tokenState, setTokenState] = useState<TokenLifecycleState>('valid');
  const [traceLog, setTraceLog] = useState<TraceLogEntry[]>([]);
  const [liveStatus, setLiveStatus] = useState<string>('');

  const activeRole = useMemo(
    () =>
      SIMULATOR_ROLES.find((item) => item.id === roleId) ?? SIMULATOR_ROLES[0],
    [roleId],
  );

  const activeTokenMeta = useMemo(
    () =>
      TOKEN_STATES.find((item) => item.id === tokenState) ?? TOKEN_STATES[0],
    [tokenState],
  );

  const claims = useMemo(
    () => buildSimulatedJwtClaims(roleId, tokenState),
    [roleId, tokenState],
  );

  const formattedClaimsJson = useMemo(
    () => JSON.stringify(claims, null, 2),
    [claims],
  );

  const dispatchSurface = (surface: ProtectedSurface) => {
    const evaluation = evaluateSurfaceDispatch(roleId, tokenState, surface);
    setTraceLog((prev) => [
      {
        id: prev.length + 1,
        roleLabel: activeRole.label,
        tokenLabel: activeTokenMeta.label,
        surface,
        evaluation,
      },
      ...prev.slice(0, 7),
    ]);
    setLiveStatus(
      `${surface.method} ${surface.name} as ${activeRole.label} (${activeTokenMeta.label}): ${evaluation.outcomeCode}. ${evaluation.hostGuardDecision}`,
    );
  };

  const dispatchSurfaceById = (surfaceId: string) => {
    const surface = PROTECTED_SURFACES.find((item) => item.id === surfaceId);
    if (surface) {
      dispatchSurface(surface);
    }
  };

  const handleRestoreSession = (returnPath: string) => {
    setTokenState('valid');
    setLiveStatus(
      `Interactive OIDC sign-in completed for ${activeRole.label}. Valid token restored and returned to ${returnPath}.`,
    );
  };

  const dispatchAll = () => {
    const batch = PROTECTED_SURFACES.map((surface, index) => ({
      id: traceLog.length + index + 1,
      roleLabel: activeRole.label,
      tokenLabel: activeTokenMeta.label,
      surface,
      evaluation: evaluateSurfaceDispatch(roleId, tokenState, surface),
    })).reverse();
    setTraceLog((prev) => [...batch, ...prev].slice(0, 8));
    const allowedCount = batch.filter((entry) => entry.evaluation.allowed).length;
    setLiveStatus(
      `Evaluated all ${PROTECTED_SURFACES.length} endpoints as ${activeRole.label} (${activeTokenMeta.label}): ${allowedCount} allowed, ${PROTECTED_SURFACES.length - allowedCount} blocked.`,
    );
  };

  return (
    <section
      aria-labelledby="bp01-simulator-title"
      className="border-t border-line pt-10 sm:pt-12"
    >
      <div className="mb-6 max-w-3xl">
        <div className="mb-2 flex items-center gap-3">
          <span className="eyebrow text-signal">
            PLATE 02 / LIVE MOCK APP &amp; RBAC WORKBENCH
          </span>
          <span aria-hidden="true" className="h-px max-w-16 flex-1 bg-line" />
        </div>
        <h2
          id="bp01-simulator-title"
          className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Interactive Mock Enterprise Portal &amp; Guard Simulator
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Switch roles and token lifecycle states below to experience the live
          mock enterprise portal in action: navigate protected routes, trigger
          silent token refresh on Save Draft or Publish Rule, test 403 RBAC
          route guards, and inspect the live trace log and decoded JWT claims.
        </p>
      </div>

      {/* Screen-reader live status */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveStatus}
      </div>

      {/* Top Controls: Role + Token State */}
      <div className="hairline tick-corners mb-5 rounded-[var(--radius)] bg-card/90 p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Role Selector */}
          <div>
            <p className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              1. Active Session Role
            </p>
            <div
              role="group"
              aria-label="Select simulated user role"
              className="mt-2 flex flex-wrap gap-2"
            >
              {SIMULATOR_ROLES.map((role) => {
                const isSelected = role.id === roleId;
                return (
                  <button
                    key={role.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setRoleId(role.id)}
                    className={cn(
                      'rounded-[var(--radius)] border px-3 py-1.5 font-mono text-xs transition-colors',
                      isSelected
                        ? 'border-signal bg-signal font-medium text-signal-foreground'
                        : 'border-line bg-background text-muted-foreground hover:border-signal/60 hover:text-foreground',
                    )}
                  >
                    {role.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              <strong className="font-medium text-foreground">
                {activeRole.persona}:
              </strong>{' '}
              {activeRole.description}
            </p>
          </div>

          {/* Token Lifecycle State */}
          <div>
            <p className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              2. In-Memory Token Lifecycle
            </p>
            <div
              role="group"
              aria-label="Select simulated token lifecycle state"
              className="mt-2 flex flex-wrap gap-2"
            >
              {TOKEN_STATES.map((state) => {
                const isSelected = state.id === tokenState;
                return (
                  <button
                    key={state.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setTokenState(state.id)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-[var(--radius)] border px-3 py-1.5 font-mono text-xs transition-colors',
                      isSelected
                        ? 'border-signal bg-signal/15 font-medium text-foreground'
                        : 'border-line bg-background text-muted-foreground hover:border-signal/60 hover:text-foreground',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-2 w-2 rounded-full',
                        TONE_DOT_CLASS[state.tone],
                      )}
                    />
                    {state.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              <strong className="font-medium text-foreground">
                TTL {activeTokenMeta.ttlLabel}:
              </strong>{' '}
              {activeTokenMeta.summary}
            </p>
          </div>
        </div>
      </div>

      {/* Main Split: Live Mock HTML App Viewport (Left) + Guard Trace & JWT Inspector (Right) */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <MockAppViewport
            roleId={roleId}
            tokenState={tokenState}
            onDispatchSurface={dispatchSurfaceById}
            onRestoreSession={handleRestoreSession}
          />

          {/* 4 Protected Surfaces Direct Probe Matrix */}
          <div className="hairline tick-corners rounded-[var(--radius)] bg-card/90 p-4 sm:p-5">
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
              <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                3. Direct API Endpoint Probes ({PROTECTED_SURFACES.length})
              </span>
              <button
                type="button"
                onClick={dispatchAll}
                className="inline-flex items-center gap-1.5 rounded-[var(--radius)] border border-trace/50 bg-trace/10 px-2.5 py-1 font-mono text-[11px] font-medium text-trace transition-colors hover:bg-trace hover:text-trace-foreground"
              >
                <Play className="h-3 w-3" aria-hidden="true" />
                Test All 4 Surfaces
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROTECTED_SURFACES.map((surface) => {
                const preview = evaluateSurfaceDispatch(
                  roleId,
                  tokenState,
                  surface,
                );
                return (
                  <article
                    key={surface.id}
                    className="flex flex-col justify-between rounded-[var(--radius)] border border-line bg-background/75 p-3"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10.5px]">
                        <span className="rounded-[var(--radius-sm)] border border-line bg-card px-1.5 py-0.5 font-medium text-signal">
                          {surface.method}
                        </span>
                        <span className="font-medium text-foreground break-all">
                          {surface.endpoint}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-sm font-semibold text-foreground">
                        {surface.name}
                      </h3>
                      <p className="mt-1 font-mono text-[10px] text-muted-foreground">
                        REQ:{' '}
                        <span className="text-trace">
                          {surface.requiredRole}
                        </span>{' '}
                        / {surface.requiredScope}
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-2.5">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 rounded-[var(--radius-sm)] border px-1.5 py-0.5 font-mono text-[9.5px] font-medium uppercase',
                          TONE_CHIP_CLASS[preview.tone],
                        )}
                      >
                        {preview.allowed ? (
                          <CheckCircle2
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        ) : (
                          <ShieldAlert
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        )}
                        {preview.outcomeCode}
                      </span>
                      <button
                        type="button"
                        onClick={() => dispatchSurface(surface)}
                        className="hairline rounded-[var(--radius)] bg-card px-2.5 py-1 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-signal hover:text-signal"
                      >
                        Dispatch Request
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Simulated Trace Log & Decoded JWT Claims */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          {/* Live Trace Log */}
          <div className="hairline tick-corners rounded-[var(--radius)] bg-card/90 p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-line pb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-trace"
                  aria-hidden="true"
                />
                Guard &amp; Gateway Trace Log
              </span>
              {traceLog.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setTraceLog([])}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-signal"
                >
                  <Trash2 className="h-3 w-3" aria-hidden="true" />
                  Clear
                </button>
              ) : null}
            </div>

            {traceLog.length === 0 ? (
              <p className="rounded-[var(--radius)] border border-dashed border-line bg-background/60 p-4 font-mono text-xs leading-relaxed text-muted-foreground">
                Interact with the mock enterprise portal on the left or click{' '}
                <strong className="text-foreground">Dispatch Request</strong> to
                inspect live Host RBAC Guard, single-flight queue, and API
                Gateway evaluation traces.
              </p>
            ) : (
              <ol className="space-y-2.5">
                {traceLog.map((entry) => (
                  <li
                    key={entry.id}
                    className="rounded-[var(--radius)] border border-line bg-background/80 p-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="font-mono font-medium text-foreground">
                        {entry.surface.method} {entry.surface.name}
                      </span>
                      <span
                        className={cn(
                          'rounded-[var(--radius-sm)] border px-1.5 py-0.5 font-mono text-[10px] font-medium',
                          TONE_CHIP_CLASS[entry.evaluation.tone],
                        )}
                      >
                        {entry.evaluation.outcomeCode}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[10.5px] text-muted-foreground">
                      ROLE: {entry.roleLabel} · TOKEN: {entry.tokenLabel}
                    </p>
                    <dl className="mt-2 space-y-1 border-t border-line/70 pt-2 text-[11.5px] leading-relaxed">
                      <div>
                        <dt className="inline font-mono text-trace">
                          Host Guard:{' '}
                        </dt>
                        <dd className="inline text-muted-foreground">
                          {entry.evaluation.hostGuardDecision}
                        </dd>
                      </div>
                      <div>
                        <dt className="inline font-mono text-trace">Queue: </dt>
                        <dd className="inline text-muted-foreground">
                          {entry.evaluation.queueBehavior}
                        </dd>
                      </div>
                      <div>
                        <dt className="inline font-mono text-trace">
                          Gateway:{' '}
                        </dt>
                        <dd className="inline text-muted-foreground">
                          {entry.evaluation.gatewayDecision}
                        </dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ol>
            )}
          </div>

          {/* Decoded Simulated JWT Claims Viewer */}
          <div className="hairline tick-corners rounded-[var(--radius)] bg-card/90 p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                <KeyRound
                  className="h-3.5 w-3.5 text-signal"
                  aria-hidden="true"
                />
                Decoded JWT Claims
              </span>
              <span className="rounded-[var(--radius-sm)] border border-signal/50 bg-signal/10 px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-signal uppercase">
                SIMULATED DEMO TOKEN
              </span>
            </div>

            <div className="mb-2.5 flex flex-wrap gap-1.5">
              {claims.roles.map((roleClaim) => (
                <span
                  key={roleClaim}
                  className="rounded-[var(--radius-sm)] border border-trace/40 bg-trace/10 px-2 py-0.5 font-mono text-[10.5px] text-trace"
                >
                  {roleClaim}
                </span>
              ))}
            </div>

            <div className="min-w-0 overflow-x-auto rounded-[var(--radius)] border border-line bg-background p-3">
              <pre className="font-mono text-[11px] leading-relaxed text-foreground/90">
                <code>{formattedClaimsJson}</code>
              </pre>
            </div>
            <p className="mt-2 font-mono text-[10.5px] text-muted-foreground">
              Synthetic claim payload for interactive simulation only. Never
              contains real tenant IDs, secrets, or live credentials.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
