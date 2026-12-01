import type React from 'react';
import {
  SYSTEM_LAYER_LABELS,
  SYSTEM_NODES,
  type SystemNode,
} from '@/data/systems-lab';
import { cn } from '@/lib/utils';

export interface TopologyTableProps {
  selectedNodeId: string;
  failedNodeIds: ReadonlySet<string>;
  degradedNodeIds: ReadonlySet<string>;
  onSelectNode: (nodeId: string) => void;
  onInspectInCanvas?: (nodeId: string) => void;
}

function resolveStatus(
  node: SystemNode,
  failedNodeIds: ReadonlySet<string>,
  degradedNodeIds: ReadonlySet<string>,
): { label: string; tone: 'ok' | 'fault' | 'degraded' } {
  if (failedNodeIds.has(node.id)) {
    return {
      label: node.layer === 'governance' ? 'BLOCKED' : 'FAULT',
      tone: 'fault',
    };
  }
  if (degradedNodeIds.has(node.id)) {
    return { label: 'DEGRADED', tone: 'degraded' };
  }
  return { label: 'OK', tone: 'ok' };
}

export default function TopologyTable({
  selectedNodeId,
  failedNodeIds,
  degradedNodeIds,
  onSelectNode,
  onInspectInCanvas,
}: TopologyTableProps): React.JSX.Element {
  return (
    <div className="min-w-0 overflow-x-auto">
      <table className="w-full min-w-[680px] border-collapse text-left text-sm">
        <caption className="sr-only">
          Architecture Lab specification matrix listing all 8 system topology
          nodes, their runtime status, boundary contracts, MSAL auth and RBAC
          policies, and failure isolation modes.
        </caption>
        <thead>
          <tr className="border-b border-line bg-muted/40 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            <th scope="col" className="px-3 py-2.5 font-medium">
              Node &amp; Layer
            </th>
            <th scope="col" className="px-3 py-2.5 font-medium">
              Status
            </th>
            <th scope="col" className="px-3 py-2.5 font-medium">
              Boundary Contract
            </th>
            <th scope="col" className="px-3 py-2.5 font-medium">
              Auth &amp; RBAC Policy
            </th>
            <th scope="col" className="px-3 py-2.5 font-medium">
              Failure Isolation
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {SYSTEM_NODES.map((node) => {
            const isSelected = node.id === selectedNodeId;
            const status = resolveStatus(node, failedNodeIds, degradedNodeIds);

            return (
              <tr
                key={node.id}
                className={cn(
                  'align-top transition-colors',
                  status.tone === 'fault'
                    ? 'bg-warn/10'
                    : isSelected
                      ? 'bg-signal/10'
                      : 'hover:bg-muted/30',
                )}
              >
                <th scope="row" className="px-3 py-3 font-normal">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectNode(node.id);
                      onInspectInCanvas?.(node.id);
                    }}
                    className="group text-left"
                  >
                    <span className="block font-mono text-[11px] tracking-wider text-signal uppercase">
                      {node.code} · {SYSTEM_LAYER_LABELS[node.layer]}
                    </span>
                    <span className="mt-0.5 block font-display text-sm font-semibold text-foreground group-hover:text-signal">
                      {node.label}
                    </span>
                  </button>
                </th>
                <td className="px-3 py-3 whitespace-nowrap">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-[var(--radius)] border px-2 py-0.5 font-mono text-[10.5px] font-medium tracking-wider uppercase',
                      status.tone === 'fault'
                        ? 'border-warn/50 bg-warn/10 text-warn'
                        : status.tone === 'degraded'
                          ? 'border-signal/50 bg-signal/10 text-signal'
                          : 'border-ok/40 bg-ok/10 text-ok',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-1.5 w-1.5 rounded-full',
                        status.tone === 'fault'
                          ? 'bg-warn'
                          : status.tone === 'degraded'
                            ? 'bg-signal'
                            : 'bg-ok',
                      )}
                    />
                    {status.label}
                  </span>
                </td>
                <td className="px-3 py-3 text-xs leading-relaxed text-foreground/90">
                  {node.contract}
                </td>
                <td className="px-3 py-3 text-xs leading-relaxed text-muted-foreground">
                  {node.authPolicy}
                </td>
                <td className="px-3 py-3 text-xs leading-relaxed text-muted-foreground">
                  {node.failureMode}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
