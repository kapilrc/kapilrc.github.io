export type BlueprintStatus = 'live' | 'queued';

export interface BlueprintEntry {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  category: string;
  status: BlueprintStatus;
  summary: string;
  capabilities: string[];
  patterns: string[];
  route: string;
}

export const BLUEPRINTS: BlueprintEntry[] = [
  {
    slug: 'zero-trust-auth-rbac',
    code: 'BP-01',
    title: 'Zero-Trust Frontend Auth & RBAC',
    subtitle: 'Centralized host auth broker, single-flight silent refresh, and claim-driven access boundaries',
    category: 'Security & Identity',
    status: 'live',
    summary:
      'Interactive sequence diagrams, single-flight 401 refresh queueing, live role and permission guard simulation, decoded demo JWT claim inspection, and four production Architecture Decision Records.',
    capabilities: [
      'OIDC / MSAL in-memory token lifecycle with proactive silent refresh',
      'Single-flight 401 request queue preventing concurrent refresh storms',
      'Live role and permission guard evaluation across protected surfaces',
      'Defense-in-depth Architecture Decision Records (ADR-01 to ADR-04)',
    ],
    patterns: [
      'OIDC / MSAL',
      'Single-Flight 401 Queue',
      'RBAC Guards',
      'In-Memory Tokens',
      'ADRs',
    ],
    route: '/blueprints/zero-trust-auth-rbac',
  },
  {
    slug: 'schema-driven-ui-engine',
    code: 'BP-02',
    title: 'Schema-Driven Dynamic UI & Conditional Form Engine',
    subtitle: 'Declarative authoring schemas, conditional visibility graphs, and typed runtime validation',
    category: 'Frontend Systems',
    status: 'live',
    summary:
      'Interactive schema-driven form and UI builder featuring declarative JSON schema editing, live DAG conditional visibility rules, typed runtime validation, live rendered enterprise preview, and Architecture Decision Records.',
    capabilities: [
      'Composable field registry mapped from declarative JSON schemas',
      'DAG-evaluated conditional display logic with zero cyclic loops',
      'Live authoring preview paired with typed runtime validation contracts',
      'Production Architecture Decision Records covering schema versioning and safety',
    ],
    patterns: ['JSON Schema', 'Conditional Logic', 'Typed Validation', 'Live Preview', 'ADRs'],
    route: '/blueprints/schema-driven-ui-engine',
  },
  {
    slug: 'performance-data-layer',
    code: 'BP-03',
    title: 'High-Scale Performance & Data Layer Lab',
    subtitle: 'Cache invalidation boundaries, prefetch orchestration, and bundle budget engineering',
    category: 'Performance Engineering',
    status: 'queued',
    summary:
      'Working blueprint illustrating server-state caching vs client-state isolation, route-level prefetching, optimistic updates, code-splitting thresholds, and Core Web Vitals telemetry.',
    capabilities: [
      'Split server-cache (React Query) and domain client-state boundaries',
      'Static-page and hover-intent prefetching with deterministic stale windows',
      'Route chunk isolation and strict gzipped bundle budgets',
    ],
    patterns: ['React Query', 'Redux Toolkit', 'Prefetching', 'Code Splitting', 'CWV'],
    route: '/blueprints/performance-data-layer',
  },
  {
    slug: 'spec-driven-agentic-pipeline',
    code: 'BP-04',
    title: 'Spec-Driven Agentic Engineering Pipeline',
    subtitle: 'Typed contracts, reusable agent skills, MCP tool boundaries, and closed-loop validation',
    category: 'Agentic AI Systems',
    status: 'queued',
    summary:
      'End-to-end engineering workflow demonstrating how typed interface contracts, custom agent skills, least-privilege MCP servers, and automated CI validation loops keep AI-assisted delivery auditable.',
    capabilities: [
      'Pre-implementation interface contracts and explicit file ownership boundaries',
      'Reusable domain skills encoding architecture standards and security rules',
      'Automated typecheck, lint, test, and build verification loops',
    ],
    patterns: ['Spec-Driven Dev', 'Custom Skills', 'MCP Servers', 'Validation Loops'],
    route: '/blueprints/spec-driven-agentic-pipeline',
  },
  {
    slug: 'runtime-mfe-orchestrator',
    code: 'BP-05',
    title: 'Runtime Micro-Frontend Orchestrator',
    subtitle: 'Dynamic Module Federation contracts, shared singleton governance, and blast-radius isolation',
    category: 'Platform Architecture',
    status: 'queued',
    summary:
      'Deep-dive blueprint covering host-shell manifest resolution, Vite and Webpack Module Federation version negotiation, CSS encapsulation, and per-remote error boundary isolation.',
    capabilities: [
      'Runtime remote manifest resolution with semver singleton checks',
      'Style encapsulation boundaries preventing cross-module CSS leakage',
      'Per-remote error isolation keeping sibling modules operational on failure',
    ],
    patterns: ['Module Federation', 'Host / Remotes', 'CSS Isolation', 'Error Boundaries'],
    route: '/blueprints/runtime-mfe-orchestrator',
  },
  {
    slug: 'multi-theme-token-engine',
    code: 'BP-06',
    title: 'Multi-Theme Design System & Token Engine',
    subtitle: 'Semantic CSS custom properties, WCAG AA contrast verification, and zero-FOUC theme hydration',
    category: 'Design Infrastructure',
    status: 'queued',
    summary:
      'Architectural blueprint for multi-brand and dark/light token pipelines: semantic HSL variables, Tailwind 4 `@theme` mappings, pre-paint theme initialization, and automated contrast checks.',
    capabilities: [
      'Two-tier primitive and semantic token architecture in CSS custom properties',
      'Zero-FOUC inline theme bootstrapping with SSR-safe React hydration',
      'Automated WCAG AA foreground/background contrast verification across themes',
    ],
    patterns: ['Design Tokens', 'Tailwind 4', 'WCAG AA', 'Zero-FOUC', 'Primitives'],
    route: '/blueprints/multi-theme-token-engine',
  },
];
