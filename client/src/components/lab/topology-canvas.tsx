import { useRef, useState } from 'react';
import type React from 'react';
import {
  SYSTEM_EDGES,
  SYSTEM_NODES,
  type SystemNode,
} from '@/data/systems-lab';
import { cn } from '@/lib/utils';

export type NodeHealth = 'ok' | 'fault' | 'degraded';

export interface TopologyCanvasProps {
  selectedNodeId: string;
  failedNodeIds: ReadonlySet<string>;
  degradedNodeIds: ReadonlySet<string>;
  onSelectNode: (nodeId: string) => void;
}

function getNodeHealth(
  nodeId: string,
  failedNodeIds: ReadonlySet<string>,
  degradedNodeIds: ReadonlySet<string>,
): NodeHealth {
  if (failedNodeIds.has(nodeId)) return 'fault';
  if (degradedNodeIds.has(nodeId)) return 'degraded';
  return 'ok';
}

function getStatusLabel(node: SystemNode, health: NodeHealth): string {
  if (health === 'fault') {
    return node.layer === 'governance' ? 'BLOCKED' : 'FAULT';
  }
  if (health === 'degraded') return 'DEGRADED';
  return 'OK';
}

export default function TopologyCanvas({
  selectedNodeId,
  failedNodeIds,
  degradedNodeIds,
  onSelectNode,
}: TopologyCanvasProps): React.JSX.Element {
  const [focusedNodeId, setFocusedNodeId] = useState<string | null>(null);
  const nodeRefs = useRef<Record<string, SVGGElement | null>>({});

  const focusAndSelect = (index: number) => {
    const wrapped = (index + SYSTEM_NODES.length) % SYSTEM_NODES.length;
    const target = SYSTEM_NODES[wrapped];
    if (!target) return;
    onSelectNode(target.id);
    nodeRefs.current[target.id]?.focus();
  };

  const handleNodeKeyDown = (
    event: React.KeyboardEvent<SVGGElement>,
    node: SystemNode,
    index: number,
  ) => {
    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault();
        onSelectNode(node.id);
        break;
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        focusAndSelect(index + 1);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        focusAndSelect(index - 1);
        break;
      case 'Home':
        event.preventDefault();
        focusAndSelect(0);
        break;
      case 'End':
        event.preventDefault();
        focusAndSelect(SYSTEM_NODES.length - 1);
        break;
      default:
        break;
    }
  };

  const connectedNodeIds = new Set<string>();
  for (const edge of SYSTEM_EDGES) {
    if (edge.from === selectedNodeId) connectedNodeIds.add(edge.to);
    if (edge.to === selectedNodeId) connectedNodeIds.add(edge.from);
  }

  const hasFault = failedNodeIds.size > 0;

  return (
    <figure className="hairline tick-corners relative min-w-0 rounded-[var(--radius)] bg-card/90 p-3 sm:p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5 font-mono text-[11px] tracking-wider uppercase">
        <span className="text-muted-foreground">
          FIG. 04 — MFE &amp; PLATFORM TOPOLOGY
        </span>
        <span
          className={cn(
            'inline-flex items-center gap-1.5',
            hasFault ? 'text-warn' : 'text-ok',
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'h-2 w-2 rounded-full',
              hasFault ? 'bg-warn' : 'bg-ok',
            )}
          />
          {hasFault ? 'FAULT SIMULATION ACTIVE' : 'ALL BOUNDARIES NOMINAL'}
        </span>
      </div>

      <svg
        viewBox="0 0 780 462"
        role="group"
        aria-label="Interactive micro-frontend and platform architecture topology diagram. Use Tab or Arrow keys to navigate nodes and Enter or Space to inspect."
        className="h-auto w-full select-none"
      >
        {/* Inner blueprint corner marks */}
        <g
          aria-hidden="true"
          className="stroke-line/60"
          strokeWidth="1"
          fill="none"
        >
          <line x1="4" y1="8" x2="16" y2="8" />
          <line x1="4" y1="8" x2="4" y2="20" />
          <line x1="776" y1="8" x2="764" y2="8" />
          <line x1="776" y1="8" x2="776" y2="20" />
          <line x1="4" y1="454" x2="16" y2="454" />
          <line x1="4" y1="454" x2="4" y2="442" />
          <line x1="776" y1="454" x2="764" y2="454" />
          <line x1="776" y1="454" x2="776" y2="442" />
        </g>

        {/* Topology edges */}
        <g
          aria-hidden="true"
          fill="none"
          strokeLinecap="square"
          strokeLinejoin="miter"
        >
          {SYSTEM_EDGES.map((edge) => {
            const touchesFailed =
              failedNodeIds.has(edge.from) || failedNodeIds.has(edge.to);
            const touchesSelected =
              edge.from === selectedNodeId || edge.to === selectedNodeId;
            const touchesDegraded =
              degradedNodeIds.has(edge.from) || degradedNodeIds.has(edge.to);

            let strokeClass = 'stroke-line';
            let strokeWidth = 1.25;
            let dashArray: string | undefined = edge.dashed ? '4 4' : undefined;

            if (touchesFailed) {
              strokeClass = 'stroke-warn';
              strokeWidth = 1.75;
              dashArray = '5 4';
            } else if (touchesSelected) {
              strokeClass = 'stroke-trace';
              strokeWidth = 2;
            } else if (touchesDegraded) {
              strokeClass = 'stroke-signal/70';
              strokeWidth = 1.5;
              dashArray = '4 4';
            }

            const dotClass = touchesFailed
              ? 'fill-warn'
              : touchesSelected
                ? 'fill-trace'
                : 'fill-line';

            return (
              <g key={edge.id}>
                <path
                  d={edge.path}
                  className={cn('transition-colors duration-200', strokeClass)}
                  strokeWidth={strokeWidth}
                  strokeDasharray={dashArray}
                />
                <circle
                  cx={edge.ports.x1}
                  cy={edge.ports.y1}
                  r={touchesSelected || touchesFailed ? 3 : 2.25}
                  className={cn('transition-colors duration-200', dotClass)}
                />
                <circle
                  cx={edge.ports.x2}
                  cy={edge.ports.y2}
                  r={touchesSelected || touchesFailed ? 3 : 2.25}
                  className={cn('transition-colors duration-200', dotClass)}
                />
              </g>
            );
          })}
        </g>

        {/* Interactive architecture nodes */}
        {SYSTEM_NODES.map((node, index) => {
          const { x, y, width, height } = node.layout;
          const isSelected = node.id === selectedNodeId;
          const isFocused = node.id === focusedNodeId;
          const isConnected = connectedNodeIds.has(node.id);
          const health = getNodeHealth(
            node.id,
            failedNodeIds,
            degradedNodeIds,
          );
          const statusLabel = getStatusLabel(node, health);

          const borderClass =
            health === 'fault'
              ? 'stroke-warn'
              : isSelected
                ? 'stroke-signal'
                : health === 'degraded'
                  ? 'stroke-signal/70'
                  : isConnected
                    ? 'stroke-trace'
                    : 'stroke-line';

          const headerFillClass =
            health === 'fault'
              ? 'fill-warn/15'
              : isSelected
                ? 'fill-signal/15'
                : isConnected
                  ? 'fill-trace/10'
                  : 'fill-muted/50';

          const codeTextClass =
            health === 'fault'
              ? 'fill-warn'
              : isSelected
                ? 'fill-signal'
                : isConnected
                  ? 'fill-trace'
                  : 'fill-muted-foreground';

          const statusDotClass =
            health === 'fault'
              ? 'fill-warn'
              : health === 'degraded'
                ? 'fill-signal'
                : 'fill-ok';

          const statusTextClass =
            health === 'fault'
              ? 'fill-warn'
              : health === 'degraded'
                ? 'fill-signal'
                : 'fill-ok';

          const isDimmed = health === 'degraded' && !isSelected;

          return (
            <g
              key={node.id}
              ref={(el) => {
                nodeRefs.current[node.id] = el;
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={`${node.code} ${node.label}, ${node.layerLabel}, status ${statusLabel}`}
              onClick={() => onSelectNode(node.id)}
              onKeyDown={(event) => handleNodeKeyDown(event, node, index)}
              onFocus={() => setFocusedNodeId(node.id)}
              onBlur={() =>
                setFocusedNodeId((current) =>
                  current === node.id ? null : current,
                )
              }
              className={cn(
                'cursor-pointer outline-none transition-opacity duration-200',
                isDimmed ? 'opacity-75' : 'opacity-100',
              )}
            >
              {/* Explicit keyboard focus halo in --signal */}
              {isFocused ? (
                <rect
                  x={x - 4}
                  y={y - 4}
                  width={width + 8}
                  height={height + 8}
                  rx="6"
                  fill="none"
                  className="stroke-signal"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
              ) : null}

              {/* Node chassis */}
              <rect
                x={x}
                y={y}
                width={width}
                height={height}
                rx="4"
                className={cn(
                  'fill-background transition-colors duration-200',
                  borderClass,
                )}
                strokeWidth={isSelected || health === 'fault' ? 2 : 1.25}
                strokeDasharray={health === 'degraded' ? '5 3' : undefined}
              />

              {/* Header band */}
              <rect
                x={x + 1}
                y={y + 1}
                width={width - 2}
                height="22"
                rx="3"
                className={cn(
                  'transition-colors duration-200',
                  headerFillClass,
                )}
              />

              {/* Code + layer label */}
              <text
                x={x + 12}
                y={y + 16}
                className={cn(
                  'font-mono text-[9.5px] font-medium tracking-wider uppercase',
                  codeTextClass,
                )}
              >
                {node.code} · {node.layerLabel}
              </text>

              {/* Live status indicator */}
              <circle
                cx={x + width - (statusLabel.length * 6.2 + 18)}
                cy={y + 12.5}
                r="3.2"
                className={statusDotClass}
              />
              <text
                x={x + width - 11}
                y={y + 16}
                textAnchor="end"
                className={cn(
                  'font-mono text-[9px] font-medium tracking-wider uppercase',
                  statusTextClass,
                )}
              >
                {statusLabel}
              </text>

              {/* Node title */}
              <text
                x={x + 12}
                y={y + 42}
                className="fill-foreground font-display text-[13.5px] font-semibold"
              >
                {node.label}
              </text>

              {/* Node subtitle */}
              <text
                x={x + 12}
                y={y + 59}
                className="fill-muted-foreground font-mono text-[9.5px]"
              >
                {node.subtitle}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legend & keyboard hint */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5 font-mono text-[10.5px] text-muted-foreground">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2 w-2 rounded-xs bg-signal" />
            Selected
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2 w-2 rounded-xs bg-trace" />
            Connected Edge
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2 w-2 rounded-xs bg-ok" />
            OK
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2 w-2 rounded-xs bg-warn" />
            Simulated Fault
          </span>
        </div>
        <span>CLICK OR TAB / ARROWS TO INSPECT</span>
      </div>

      <figcaption className="sr-only">
        Interactive architecture topology showing the Admin Shell MFE Host, MSAL
        Auth and RBAC Broker, BDR Module, NBA Engine, Rules Engine, Custom
        Design System, API Gateway and Data Layer, and Agentic Validation and
        CI/CD Pipeline. Selecting any node reveals its boundary contract, shared
        dependencies, auth policy, and failure isolation behavior.
      </figcaption>
    </figure>
  );
}
