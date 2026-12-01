import type React from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ShieldCheck,
  ZapOff,
} from 'lucide-react';
import {
  SYSTEM_LAYER_LABELS,
  SYSTEM_NODES,
  type SystemNode,
} from '@/data/systems-lab';
import { cn } from '@/lib/utils';

export interface NodeInspectorProps {
  node: SystemNode;
  failedNodeIds: ReadonlySet<string>;
  degradedNodeIds: ReadonlySet<string>;
  onSelectNode: (nodeId: string) => void;
  onToggleFailure: (nodeId: string) => void;
  onResetFailures: () => void;
}

export default function NodeInspector({
  node,
  failedNodeIds,
  degradedNodeIds,
  onSelectNode,
  onToggleFailure,
  onResetFailures,
}: NodeInspectorProps): React.JSX.Element {
  const currentIndex = SYSTEM_NODES.findIndex((item) => item.id === node.id);
  const prevNode =
    SYSTEM_NODES[(currentIndex - 1 + SYSTEM_NODES.length) % SYSTEM_NODES.length];
  const nextNode = SYSTEM_NODES[(currentIndex + 1) % SYSTEM_NODES.length];

  const isFailed = failedNodeIds.has(node.id);
  const isDegraded = !isFailed && degradedNodeIds.has(node.id);

  const healthyCount = SYSTEM_NODES.filter(
    (item) => !failedNodeIds.has(item.id) && !degradedNodeIds.has(item.id),
  ).length;

  const hostHealthy =
    !failedNodeIds.has('host-shell') && !degradedNodeIds.has('host-shell');

  const degradedLabels = SYSTEM_NODES.filter((item) =>
    degradedNodeIds.has(item.id),
  ).map((item) => item.shortLabel);

  const failedLabels = SYSTEM_NODES.filter((item) =>
    failedNodeIds.has(item.id),
  ).map((item) => item.shortLabel);

  const statusText = isFailed
    ? node.layer === 'governance'
      ? 'GATE BLOCKED'
      : 'FAULT SIMULATED'
    : isDegraded
      ? 'DEGRADED BOUNDARY'
      : 'NOMINAL · OK';

  return (
    <aside
      aria-label={`Inspector for ${node.label}`}
      className="hairline tick-corners flex min-w-0 flex-col rounded-[var(--radius)] bg-card/90 p-4 sm:p-5"
    >
      {/* Inspector Header + Prev/Next */}
      <div className="flex items-start justify-between gap-3 border-b border-line pb-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider uppercase">
            <span className="text-signal">{node.code}</span>
            <span aria-hidden="true" className="text-line">
              /
            </span>
            <span className="text-muted-foreground">
              {SYSTEM_LAYER_LABELS[node.layer]}
            </span>
          </div>
          <h3 className="mt-1 font-display text-lg font-semibold text-foreground sm:text-xl">
            {node.label}
          </h3>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => prevNode && onSelectNode(prevNode.id)}
            aria-label={`Inspect previous node: ${prevNode?.label ?? ''}`}
            className="hairline inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius)] bg-background text-muted-foreground transition-colors hover:border-signal hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => nextNode && onSelectNode(nextNode.id)}
            aria-label={`Inspect next node: ${nextNode?.label ?? ''}`}
            className="hairline inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius)] bg-background text-muted-foreground transition-colors hover:border-signal hover:text-foreground"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Live Health Badge + Summary */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-[var(--radius)] border px-2 py-0.5 font-mono text-[11px] font-medium tracking-wider uppercase',
            isFailed
              ? 'border-warn/50 bg-warn/10 text-warn'
              : isDegraded
                ? 'border-signal/50 bg-signal/10 text-signal'
                : 'border-ok/40 bg-ok/10 text-ok',
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'h-1.5 w-1.5 rounded-full',
              isFailed ? 'bg-warn' : isDegraded ? 'bg-signal' : 'bg-ok',
            )}
          />
          {statusText}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">
          {currentIndex + 1} / {SYSTEM_NODES.length} NODES
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {node.summary}
      </p>

      {/* Failure Isolation Simulator */}
      <div
        className={cn(
          'mt-4 rounded-[var(--radius)] border p-3',
          isFailed
            ? 'border-warn/60 bg-warn/10'
            : 'border-line bg-background/70',
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-medium tracking-wider text-foreground uppercase">
              {node.canSimulateFailure
                ? (node.failureActionLabel ?? 'Simulate Remote Failure')
                : 'Resilience Boundary Anchor'}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {node.canSimulateFailure
                ? 'Inject a fault on this boundary to verify blast-radius isolation.'
                : 'Host & shared token contracts are verified at build time; inject faults on a remote or service node.'}
            </p>
          </div>

          {node.canSimulateFailure ? (
            <button
              type="button"
              role="switch"
              aria-checked={isFailed}
              aria-label={`${node.failureActionLabel ?? 'Simulate Remote Failure'} for ${node.label}`}
              onClick={() => onToggleFailure(node.id)}
              className={cn(
                'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors',
                isFailed
                  ? 'border-warn bg-warn text-background'
                  : 'border-line bg-muted text-muted-foreground hover:border-signal',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'inline-block h-5 w-5 rounded-full bg-background shadow-xs transition-transform',
                  isFailed ? 'translate-x-6' : 'translate-x-0.5',
                )}
              />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSelectNode('remote-bdr')}
              className="shrink-0 rounded-[var(--radius)] border border-signal/50 bg-signal/10 px-2.5 py-1.5 font-mono text-[11px] font-medium text-signal transition-colors hover:bg-signal hover:text-signal-foreground"
            >
              Test Remote Fault
            </button>
          )}
        </div>

        {/* Active Blast Radius Readout */}
        {failedNodeIds.size > 0 ? (
          <div className="mt-3 border-t border-line/80 pt-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-warn uppercase">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                Blast Radius Report
              </span>
              <button
                type="button"
                onClick={onResetFailures}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-trace hover:underline"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            </div>
            <ul className="mt-2 space-y-1 text-muted-foreground">
              <li className="flex items-start gap-1.5">
                <ZapOff
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warn"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-medium text-foreground">
                    Faulted:
                  </strong>{' '}
                  {failedLabels.join(', ')}
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <ShieldCheck
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ok"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-medium text-foreground">
                    Isolated &amp; OK:
                  </strong>{' '}
                  {hostHealthy ? 'Host Shell + ' : ''}
                  {hostHealthy ? healthyCount - 1 : healthyCount} sibling
                  {healthyCount - (hostHealthy ? 1 : 0) === 1
                    ? ' node'
                    : ' nodes'}{' '}
                  unaffected
                  {degradedLabels.length > 0
                    ? ` (${degradedLabels.join(', ')} degraded)`
                    : ' (0 cascades)'}
                </span>
              </li>
            </ul>
          </div>
        ) : null}
      </div>

      {/* Specification Readouts */}
      <dl className="mt-4 space-y-3.5 text-sm">
        <div className="border-t border-line pt-3">
          <dt className="font-mono text-[11px] font-medium tracking-wider text-trace uppercase">
            Contract &amp; Boundary
          </dt>
          <dd className="mt-1 leading-relaxed text-foreground/90">
            {node.contract}
          </dd>
        </div>

        <div className="border-t border-line pt-3">
          <dt className="font-mono text-[11px] font-medium tracking-wider text-trace uppercase">
            Shared Dependencies
          </dt>
          <dd className="mt-1.5">
            <ul className="space-y-1 text-xs leading-relaxed text-muted-foreground">
              {node.sharedDeps.map((dep) => (
                <li key={dep} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-signal"
                  />
                  <span>{dep}</span>
                </li>
              ))}
            </ul>
          </dd>
        </div>

        <div className="border-t border-line pt-3">
          <dt className="font-mono text-[11px] font-medium tracking-wider text-trace uppercase">
            Auth &amp; RBAC Boundary
          </dt>
          <dd className="mt-1 leading-relaxed text-foreground/90">
            {node.authPolicy}
          </dd>
        </div>

        <div className="border-t border-line pt-3">
          <dt className="font-mono text-[11px] font-medium tracking-wider text-trace uppercase">
            Failure Isolation Policy
          </dt>
          <dd className="mt-1 leading-relaxed text-foreground/90">
            {node.failureMode}
          </dd>
        </div>
      </dl>
    </aside>
  );
}
