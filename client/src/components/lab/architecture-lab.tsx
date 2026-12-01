import { useMemo, useState } from 'react';
import type React from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Network,
  RotateCcw,
  Table2,
} from 'lucide-react';
import { Link } from 'wouter';
import Section from '@/components/layout/section';
import {
  DEFAULT_SELECTED_NODE_ID,
  SYSTEM_NODES,
} from '@/data/systems-lab';
import { cn } from '@/lib/utils';
import NodeInspector from './node-inspector';
import TopologyCanvas from './topology-canvas';
import TopologyTable from './topology-table';

type LabViewMode = 'topology' | 'table';

export default function ArchitectureLab(): React.JSX.Element {
  const [viewMode, setViewMode] = useState<LabViewMode>('topology');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    DEFAULT_SELECTED_NODE_ID,
  );
  const [failedNodeIds, setFailedNodeIds] = useState<string[]>([]);
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('');

  const failedSet = useMemo(() => new Set(failedNodeIds), [failedNodeIds]);

  const degradedSet = useMemo(() => {
    const affected = new Set<string>();
    for (const id of failedNodeIds) {
      const node = SYSTEM_NODES.find((item) => item.id === id);
      if (!node) continue;
      for (const targetId of node.affectedNodeIds) {
        if (!failedSet.has(targetId)) {
          affected.add(targetId);
        }
      }
    }
    return affected;
  }, [failedNodeIds, failedSet]);

  const selectedNode = useMemo(
    () =>
      SYSTEM_NODES.find((item) => item.id === selectedNodeId) ??
      SYSTEM_NODES[0],
    [selectedNodeId],
  );

  const handleToggleFailure = (nodeId: string) => {
    const targetNode = SYSTEM_NODES.find((item) => item.id === nodeId);
    if (!targetNode || !targetNode.canSimulateFailure) return;

    const currentlyFailed = failedSet.has(nodeId);
    const nextFailed = currentlyFailed
      ? failedNodeIds.filter((id) => id !== nodeId)
      : [...failedNodeIds, nodeId];

    setFailedNodeIds(nextFailed);

    const nextFailedSet = new Set(nextFailed);
    const nextDegraded = new Set<string>();
    for (const id of nextFailed) {
      const item = SYSTEM_NODES.find((n) => n.id === id);
      if (!item) continue;
      for (const depId of item.affectedNodeIds) {
        if (!nextFailedSet.has(depId)) nextDegraded.add(depId);
      }
    }

    const okCount = SYSTEM_NODES.filter(
      (n) => !nextFailedSet.has(n.id) && !nextDegraded.has(n.id),
    ).length;

    if (currentlyFailed) {
      setLiveAnnouncement(
        nextFailed.length === 0
          ? `Fault cleared on ${targetNode.label} (${targetNode.code}). All ${SYSTEM_NODES.length} topology nodes are nominal (OK).`
          : `Fault cleared on ${targetNode.label} (${targetNode.code}). ${okCount} of ${SYSTEM_NODES.length} nodes are OK.`,
      );
    } else {
      const degradedCount = targetNode.affectedNodeIds.length;
      const isolationNote =
        degradedCount === 0
          ? `Blast radius isolated strictly to ${targetNode.code}; Admin Shell and ${okCount - 1} sibling nodes remain OK.`
          : `${degradedCount} downstream boundary node${degradedCount === 1 ? '' : 's'} degraded; Admin Shell and ${okCount - 1} sibling nodes remain OK.`;
      setLiveAnnouncement(
        `Simulated fault active on ${targetNode.label} (${targetNode.code}). ${isolationNote}`,
      );
    }
  };

  const handleResetFailures = () => {
    setFailedNodeIds([]);
    setLiveAnnouncement(
      `Simulation reset. All ${SYSTEM_NODES.length} architecture topology nodes restored to OK.`,
    );
  };

  const healthyCount = SYSTEM_NODES.filter(
    (node) => !failedSet.has(node.id) && !degradedSet.has(node.id),
  ).length;

  return (
    <Section
      id="systems"
      index="04"
      eyebrow="ARCHITECTURE LAB"
      title="Interactive System Topology"
      lede="Explore the host-and-remote micro-frontend topology behind the Admin Shell platform. Select any node to inspect contracts, shared dependencies, and MSAL RBAC boundaries—or inject a remote fault to observe blast-radius isolation."
    >
      {/* Screen-reader polite status announcements */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Controls & Status Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Architecture Lab view mode"
          className="hairline inline-flex rounded-[var(--radius)] bg-card p-1"
        >
          <button
            type="button"
            aria-pressed={viewMode === 'topology'}
            onClick={() => setViewMode('topology')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-3 py-1.5 font-mono text-xs transition-colors',
              viewMode === 'topology'
                ? 'bg-signal font-medium text-signal-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Network className="h-3.5 w-3.5" aria-hidden="true" />
            Interactive Topology
          </button>
          <button
            type="button"
            aria-pressed={viewMode === 'table'}
            onClick={() => setViewMode('table')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-3 py-1.5 font-mono text-xs transition-colors',
              viewMode === 'table'
                ? 'bg-signal font-medium text-signal-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
            Spec Table
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-[var(--radius)] border px-2.5 py-1',
              failedNodeIds.length > 0
                ? 'border-warn/50 bg-warn/10 text-warn'
                : 'border-ok/40 bg-ok/10 text-ok',
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                'h-2 w-2 rounded-full',
                failedNodeIds.length > 0 ? 'bg-warn' : 'bg-ok',
              )}
            />
            {failedNodeIds.length > 0
              ? `${failedNodeIds.length} FAULT · ${healthyCount}/${SYSTEM_NODES.length} OK`
              : `${SYSTEM_NODES.length}/${SYSTEM_NODES.length} NODES OK`}
          </span>

          {failedNodeIds.length > 0 ? (
            <button
              type="button"
              onClick={handleResetFailures}
              className="hairline inline-flex items-center gap-1.5 rounded-[var(--radius)] bg-card px-2.5 py-1 text-foreground transition-colors hover:border-signal hover:text-signal"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset Faults
            </button>
          ) : null}
        </div>
      </div>

      {/* Primary Lab Surface */}
      {viewMode === 'topology' ? (
        <div className="space-y-5">
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <TopologyCanvas
                selectedNodeId={selectedNode.id}
                failedNodeIds={failedSet}
                degradedNodeIds={degradedSet}
                onSelectNode={setSelectedNodeId}
              />
            </div>
            <div className="min-w-0 lg:col-span-5">
              <NodeInspector
                node={selectedNode}
                failedNodeIds={failedSet}
                degradedNodeIds={degradedSet}
                onSelectNode={setSelectedNodeId}
                onToggleFailure={handleToggleFailure}
                onResetFailures={handleResetFailures}
              />
            </div>
          </div>

          {/* Native <details> guarantees the semantic table is always present in prerendered HTML and usable with JS disabled */}
          <details className="hairline group rounded-[var(--radius)] bg-card/75">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-mono text-xs tracking-wider text-muted-foreground uppercase transition-colors hover:text-foreground">
              <span className="inline-flex items-center gap-2">
                <Table2 className="h-3.5 w-3.5 text-trace" aria-hidden="true" />
                Accessible Specification Table ({SYSTEM_NODES.length} Topology
                Nodes)
              </span>
              <ChevronDown
                className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="border-t border-line p-2 sm:p-3">
              <TopologyTable
                selectedNodeId={selectedNode.id}
                failedNodeIds={failedSet}
                degradedNodeIds={degradedSet}
                onSelectNode={setSelectedNodeId}
              />
            </div>
          </details>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="hairline tick-corners rounded-[var(--radius)] bg-card/90 p-2 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line px-1 pb-2.5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
              <span>SPEC MATRIX — {SYSTEM_NODES.length} BOUNDARY NODES</span>
              <span>SELECT A NODE TO INSPECT IN TOPOLOGY</span>
            </div>
            <TopologyTable
              selectedNodeId={selectedNode.id}
              failedNodeIds={failedSet}
              degradedNodeIds={degradedSet}
              onSelectNode={setSelectedNodeId}
              onInspectInCanvas={(id) => {
                setSelectedNodeId(id);
                setViewMode('topology');
              }}
            />
          </div>
        </div>
      )}

      {/* Subtle Blueprint link to /colophon ("Under the Hood") */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius)] border border-dashed border-line bg-card/50 px-4 py-3">
        <p className="font-mono text-xs text-muted-foreground">
          <span className="text-trace">PLATE 04.B</span> — Curious how this
          portfolio itself is engineered, prerendered, and budgeted?
        </p>
        <Link
          href="/colophon"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-signal transition-colors hover:underline"
        >
          Inspect this site&apos;s architecture &amp; bundle stats
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
