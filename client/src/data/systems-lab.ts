/**
 * Verified architecture topology data for the `#systems` Architecture Lab.
 * Grounded strictly in verified platform engineering experience (Admin Shell MFE,
 * BDR / NBA / Rules Engine remotes, Custom Design System, MSAL Auth & RBAC,
 * MuleSoft / GraphQL / REST API Gateway, and Agentic Validation & CI/CD Pipeline).
 */

export type SystemLayer = 'host' | 'remote' | 'shared' | 'platform' | 'governance';

export interface NodeLayout {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SystemNode {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
  layer: SystemLayer;
  layerLabel: string;
  subtitle: string;
  summary: string;
  contract: string;
  sharedDeps: string[];
  authPolicy: string;
  failureMode: string;
  canSimulateFailure: boolean;
  failureActionLabel?: string;
  affectedNodeIds: string[];
  layout: NodeLayout;
}

export interface SystemEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  path: string;
  ports: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
  };
  dashed?: boolean;
}

export const SYSTEM_LAYER_LABELS: Record<SystemLayer, string> = {
  host: 'Host Container',
  remote: 'Dynamic Remote',
  shared: 'Shared UI Layer',
  platform: 'Platform Service',
  governance: 'Quality & Delivery',
};

export const DEFAULT_SELECTED_NODE_ID = 'host-shell';

export const SYSTEM_NODES: readonly SystemNode[] = [
  {
    id: 'host-shell',
    code: 'N-01',
    label: 'Admin Shell (MFE Host)',
    shortLabel: 'Admin Shell',
    layer: 'host',
    layerLabel: 'HOST SHELL',
    subtitle: 'Vite · Webpack Module Federation · Dynamic Remotes',
    summary:
      'Unified micro-frontend host container that orchestrates top-level navigation, dynamic remote mounting, session lifecycle, and cross-module error isolation across distributed domain teams.',
    contract:
      'Resolves remoteEntry manifests dynamically at runtime, wraps each remote slot in an isolated React ErrorBoundary + Suspense boundary, and passes read-only route and identity context.',
    sharedDeps: [
      'React & React DOM (singleton, strict semver contract)',
      'Custom Design System tokens & primitives',
      'MSAL session & RBAC capability context',
    ],
    authPolicy:
      'Primary MSAL host boundary (migrated from Okta). Owns token acquisition, silent refresh, and protected-route gating before any remote bundle mounts.',
    failureMode:
      'Host chrome, navigation, and session controls stay operational when any individual remote throws or fails to fetch. Failed mount slots degrade to a scoped retry fallback.',
    canSimulateFailure: false,
    affectedNodeIds: [],
    layout: { x: 28, y: 28, width: 452, height: 76 },
  },
  {
    id: 'msal-auth',
    code: 'N-02',
    label: 'MSAL Auth & RBAC Broker',
    shortLabel: 'MSAL Auth',
    layer: 'platform',
    layerLabel: 'IDENTITY',
    subtitle: 'Okta → MSAL · Silent Refresh',
    summary:
      'Centralized Microsoft Authentication Library (MSAL) broker replacing legacy Okta flows to standardize token lifecycle, silent renewal, and role-based access control across host and remotes.',
    contract:
      'Provides typed acquireTokenSilent() accessor, permission-check predicates, and route-guard hooks without exposing raw token-refresh mechanics to remote feature code.',
    sharedDeps: [
      'MSAL Browser / React singleton instance',
      'Shared RBAC role & permission schema',
    ],
    authPolicy:
      'Enforces OAuth 2.0 / OIDC scopes and fine-grained RBAC claims on both protected routes and outbound enterprise API headers.',
    failureMode:
      'If silent refresh fails or identity tokens expire, protected API calls are gated immediately and the shell surfaces a scoped re-authentication prompt without unmounting host chrome.',
    canSimulateFailure: true,
    failureActionLabel: 'Simulate Auth Outage',
    affectedNodeIds: ['api-gateway'],
    layout: { x: 512, y: 28, width: 240, height: 76 },
  },
  {
    id: 'remote-bdr',
    code: 'N-03',
    label: 'BDR Module',
    shortLabel: 'BDR Remote',
    layer: 'remote',
    layerLabel: 'REMOTE A',
    subtitle: 'CSS Encapsulation · MFE Slot',
    summary:
      'Domain remote application dynamically mounted inside the Admin Shell with strict style encapsulation so domain UI changes never leak across sibling micro-frontends.',
    contract:
      'Exports a default mountable module via Module Federation, consumes host auth claims read-only, and scopes all stylesheets inside its encapsulation boundary.',
    sharedDeps: [
      'React singleton from Host Shell',
      'Custom Design System primitives & tokens',
    ],
    authPolicy:
      'Inherits MSAL session and BDR-scoped RBAC permissions from Host Shell; unauthorized views are blocked at the route-guard boundary.',
    failureMode:
      'Contained strictly inside the BDR ErrorBoundary slot. Host Shell, NBA Engine, Rules Engine, and shared platform layers remain healthy (OK) with zero cascade.',
    canSimulateFailure: true,
    failureActionLabel: 'Simulate Remote Failure',
    affectedNodeIds: [],
    layout: { x: 28, y: 154, width: 220, height: 74 },
  },
  {
    id: 'remote-nba',
    code: 'N-04',
    label: 'NBA Engine',
    shortLabel: 'NBA Remote',
    layer: 'remote',
    layerLabel: 'REMOTE B',
    subtitle: 'React Query · Scoped State',
    summary:
      'Domain remote loaded on demand into the Admin Shell, managing isolated server-state caching and module-scoped Redux state for Next Best Action workflows.',
    contract:
      'Exposes a versioned Module Federation entry point with isolated QueryClient/store boundaries so remote cache invalidations do not collide with sibling apps.',
    sharedDeps: [
      'React singleton from Host Shell',
      'Custom Design System tokens & form primitives',
      'Typed API Gateway client contract',
    ],
    authPolicy:
      'Consumes MSAL bearer tokens via the host auth accessor and enforces NBA-specific RBAC capabilities before executing mutations.',
    failureMode:
      'Contained strictly inside the NBA ErrorBoundary slot. Host Shell, BDR Module, and Rules Engine remain fully operational (OK) with independent retry.',
    canSimulateFailure: true,
    failureActionLabel: 'Simulate Remote Failure',
    affectedNodeIds: [],
    layout: { x: 280, y: 154, width: 220, height: 74 },
  },
  {
    id: 'remote-rules',
    code: 'N-05',
    label: 'Rules Engine',
    shortLabel: 'Rules Remote',
    layer: 'remote',
    layerLabel: 'REMOTE C',
    subtitle: 'Async Mount · Vitest & Cypress',
    summary:
      'Configurable rules-authoring remote module delivered independently under a TDD workflow (Vitest, React Testing Library, Cypress) and mounted asynchronously by the shell.',
    contract:
      'Publishes a typed federation contract with schema-validated payloads (Zod / Yup) and communicates with enterprise services strictly through the API Gateway.',
    sharedDeps: [
      'React singleton from Host Shell',
      'Validation schemas & API contract types',
    ],
    authPolicy:
      'Protected by fine-grained RBAC rules-admin claims enforced by the MSAL host guard and verified server-side at the API boundary.',
    failureMode:
      'Contained strictly inside the Rules Engine ErrorBoundary slot. Host Shell, BDR Module, and NBA Engine continue operating uninterrupted (OK).',
    canSimulateFailure: true,
    failureActionLabel: 'Simulate Remote Failure',
    affectedNodeIds: [],
    layout: { x: 532, y: 154, width: 220, height: 74 },
  },
  {
    id: 'design-system',
    code: 'N-06',
    label: 'Custom Design System',
    shortLabel: 'Design System',
    layer: 'shared',
    layerLabel: 'SHARED UI',
    subtitle: 'Tokens · A11y Primitives · Scoped Styles',
    summary:
      'Reusable component library and design-token package shared across the host container and remote applications to enforce visual coherence, WCAG AA contrast, and style encapsulation.',
    contract:
      'Versioned semantic token CSS variables and accessible UI primitives with strict backwards-compatible minor releases so remotes upgrade independently.',
    sharedDeps: [
      'Semantic CSS custom properties (zero hard-coded theme values)',
      'Accessible keyboard & ARIA primitive contracts',
    ],
    authPolicy:
      'Stateless UI presentation layer — contains no identity tokens, session logic, or direct API credentials.',
    failureMode:
      'Guarded at build and CI time via strict TypeScript contracts and visual/component test suites; pinned semver ranges prevent runtime breaking shifts across remotes.',
    canSimulateFailure: false,
    affectedNodeIds: [],
    layout: { x: 28, y: 274, width: 346, height: 72 },
  },
  {
    id: 'api-gateway',
    code: 'N-07',
    label: 'API Gateway & Data Layer',
    shortLabel: 'API Gateway',
    layer: 'platform',
    layerLabel: 'PLATFORM',
    subtitle: 'MuleSoft · GraphQL · REST · Node / Python',
    summary:
      'Enterprise integration boundary mediating MuleSoft, GraphQL, and REST services alongside Node.js, Python, and data stores (MongoDB, Firebase, Firestore) behind consistent typed contracts.',
    contract:
      'Exposes versioned GraphQL and REST endpoints with schema validation, structured error envelopes, and client-side prefetching/caching conventions.',
    sharedDeps: [
      'Typed request/response DTO contracts',
      'MSAL bearer token verification middleware',
    ],
    authPolicy:
      'Validates MSAL JWT scopes and RBAC claims on every protected route; rejects unauthenticated or expired requests at the gateway edge.',
    failureMode:
      'Gateway faults degrade data-dependent remotes (NBA Engine, Rules Engine) to cached reads or scoped retry banners while Host Shell, BDR UI chrome, and Design System stay mounted (OK).',
    canSimulateFailure: true,
    failureActionLabel: 'Simulate Gateway Fault',
    affectedNodeIds: ['remote-nba', 'remote-rules'],
    layout: { x: 406, y: 274, width: 346, height: 72 },
  },
  {
    id: 'validation-pipeline',
    code: 'N-08',
    label: 'Agentic Validation & CI/CD Pipeline',
    shortLabel: 'CI/CD Pipeline',
    layer: 'governance',
    layerLabel: 'GOVERNANCE',
    subtitle: 'Specs · Custom Skills · Vitest / RTL / Cypress · Azure & AWS',
    summary:
      'Spec-driven engineering and automated delivery pipeline combining custom agent skills, MCP tool checks, TypeScript/ESLint/Husky gates, Vitest/RTL/Cypress/Playwright suites, SonarQube, and cloud CI/CD.',
    contract:
      'Enforces deterministic pre-merge quality gates (spec alignment, typecheck, lint, unit/E2E tests, bundle checks) before artifacts promote to Azure, AWS, or GitLab deployment targets.',
    sharedDeps: [
      'ESLint, Prettier, Husky & TypeScript strict config',
      'Vitest, Jest, React Testing Library, Cypress & Playwright',
      'Docker, SonarQube & Azure/AWS/GitLab CI YAML',
    ],
    authPolicy:
      'Scoped CI service identities with least-privilege deployment tokens; production secrets remain isolated inside cloud pipeline vaults.',
    failureMode:
      'A failing validation gate halts release promotion immediately before deployment — zero impact to live production Host Shell, remotes, or platform services (all remain OK).',
    canSimulateFailure: true,
    failureActionLabel: 'Simulate Gate Failure',
    affectedNodeIds: [],
    layout: { x: 96, y: 382, width: 588, height: 64 },
  },
];

export const SYSTEM_EDGES: readonly SystemEdge[] = [
  // Host Shell <-> MSAL Auth
  {
    id: 'host-msal',
    from: 'host-shell',
    to: 'msal-auth',
    label: 'MSAL token & RBAC sync',
    path: 'M 480 66 L 512 66',
    ports: { x1: 480, y1: 66, x2: 512, y2: 66 },
  },
  // Host Shell -> 3 Remotes (non-crossing orthogonal buses)
  {
    id: 'host-bdr',
    from: 'host-shell',
    to: 'remote-bdr',
    label: 'Dynamic remoteEntry + ErrorBoundary',
    path: 'M 138 104 L 138 154',
    ports: { x1: 138, y1: 104, x2: 138, y2: 154 },
  },
  {
    id: 'host-nba',
    from: 'host-shell',
    to: 'remote-nba',
    label: 'Dynamic remoteEntry + ErrorBoundary',
    path: 'M 280 104 L 280 132 L 390 132 L 390 154',
    ports: { x1: 280, y1: 104, x2: 390, y2: 154 },
  },
  {
    id: 'host-rules',
    from: 'host-shell',
    to: 'remote-rules',
    label: 'Dynamic remoteEntry + ErrorBoundary',
    path: 'M 420 104 L 420 120 L 642 120 L 642 154',
    ports: { x1: 420, y1: 104, x2: 642, y2: 154 },
  },
  // Left margin bus: Host Shell <-> Design System
  {
    id: 'host-ds',
    from: 'host-shell',
    to: 'design-system',
    label: 'Shared shell tokens & layout primitives',
    path: 'M 28 66 L 12 66 L 12 310 L 28 310',
    ports: { x1: 28, y1: 66, x2: 28, y2: 310 },
    dashed: true,
  },
  // Right margin bus: MSAL Auth -> API Gateway
  {
    id: 'msal-api',
    from: 'msal-auth',
    to: 'api-gateway',
    label: 'Bearer JWT & RBAC scope verification',
    path: 'M 752 66 L 768 66 L 768 310 L 752 310',
    ports: { x1: 752, y1: 66, x2: 752, y2: 310 },
  },
  // Remotes -> Design System (dashed UI contract)
  {
    id: 'bdr-ds',
    from: 'remote-bdr',
    to: 'design-system',
    label: 'Scoped Design System primitives',
    path: 'M 138 228 L 138 274',
    ports: { x1: 138, y1: 228, x2: 138, y2: 274 },
    dashed: true,
  },
  {
    id: 'nba-ds',
    from: 'remote-nba',
    to: 'design-system',
    label: 'Scoped Design System primitives',
    path: 'M 330 228 L 330 274',
    ports: { x1: 330, y1: 228, x2: 330, y2: 274 },
    dashed: true,
  },
  // Remotes -> API Gateway
  {
    id: 'nba-api',
    from: 'remote-nba',
    to: 'api-gateway',
    label: 'GraphQL / REST data queries',
    path: 'M 450 228 L 450 274',
    ports: { x1: 450, y1: 228, x2: 450, y2: 274 },
  },
  {
    id: 'rules-api',
    from: 'remote-rules',
    to: 'api-gateway',
    label: 'MuleSoft / REST rule payloads',
    path: 'M 590 228 L 590 274',
    ports: { x1: 590, y1: 228, x2: 590, y2: 274 },
  },
  // Shared & Platform -> Validation Pipeline
  {
    id: 'ds-pipeline',
    from: 'design-system',
    to: 'validation-pipeline',
    label: 'Component & a11y test gates',
    path: 'M 220 346 L 220 382',
    ports: { x1: 220, y1: 346, x2: 220, y2: 382 },
    dashed: true,
  },
  {
    id: 'api-pipeline',
    from: 'api-gateway',
    to: 'validation-pipeline',
    label: 'Contract, E2E & CI/CD deploy gates',
    path: 'M 560 346 L 560 382',
    ports: { x1: 560, y1: 346, x2: 560, y2: 382 },
    dashed: true,
  },
];
