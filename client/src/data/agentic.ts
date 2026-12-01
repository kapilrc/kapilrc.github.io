import type { AgenticStage } from './types';

export const AGENTIC_STAGES: AgenticStage[] = [
  {
    id: 'spec-driven',
    code: 'STG-01',
    shortLabel: 'Specs',
    title: 'Spec-Driven Development',
    summary:
      'Contracts, module boundaries, and acceptance criteria are written before code generation so AI-assisted delivery stays deterministic and reviewable.',
    inputs:
      'Architecture decision records, typed TypeScript interfaces, API schemas, and explicit acceptance gates.',
    mechanism:
      'Decomposes enterprise features into bounded specifications with clear input/output contracts, state invariants, and file ownership before prompting.',
    guardrails:
      'Explicit module boundaries prevent drift across micro-frontend hosts, shared design systems, and backend integration layers.',
    qualityChecks:
      'Contract compliance verification, traceability against functional requirements, and explicit edge-case coverage before implementation begins.',
    tools: [
      'TypeScript Contracts',
      'GraphQL & REST Schemas',
      'Architecture Specs',
      'TDD Acceptance Gates',
    ],
  },
  {
    id: 'agent-skills',
    code: 'STG-02',
    shortLabel: 'Skills',
    title: 'Custom Agent Skills & Guardrails',
    summary:
      'Reusable domain skills encode team standards, framework conventions, and security rules into repeatable engineering workflows.',
    inputs:
      'Repository architecture standards, design-token rules, component patterns, and enterprise compliance checklists.',
    mechanism:
      'Authors modular agent skills and custom LLM configurations that execute multi-step engineering tasks consistently across React, Next.js, Node.js, and Python stacks.',
    guardrails:
      'Scoped write boundaries, explicit non-goals, and zero-invention constraints keep generated diffs focused, small, and easy to audit.',
    qualityChecks:
      'Human architectural review of generated diffs, consistent formatting and lint compliance, and strict adherence to design-system tokens.',
    tools: [
      'Claude Code',
      'Custom Agent Skills',
      'Prompt Engineering',
      'Custom LLM Configs',
    ],
  },
  {
    id: 'mcp-integrations',
    code: 'STG-03',
    shortLabel: 'MCP',
    title: 'MCP Server Integrations',
    summary:
      'Model Context Protocol (MCP) connectors give coding agents structured, policy-aware access to docs, APIs, and local engineering tooling.',
    inputs:
      'Typed tool schemas, internal documentation, repository context, and backend/data stores (REST, GraphQL, MongoDB, Firebase, Firestore).',
    mechanism:
      'Connects agentic tasks to MCP servers so schema inspection, context lookup, and environment checks run through structured tool calls instead of ad-hoc copy-paste.',
    guardrails:
      'Least-privilege tool permissions, read/write separation, and enterprise identity/access awareness across OAuth/OIDC and RBAC boundaries.',
    qualityChecks:
      'Deterministic tool-call contracts, graceful handling of degraded external dependencies, and clear audit logs of invoked operations.',
    tools: [
      'Model Context Protocol (MCP)',
      'REST & GraphQL Gateways',
      'Node.js',
      'Python',
    ],
  },
  {
    id: 'validation-loops',
    code: 'STG-04',
    shortLabel: 'Validate',
    title: 'Autonomous Validation Loops',
    summary:
      'Every candidate change runs through automated verification loops before human sign-off — catching regressions early while upholding enterprise quality.',
    inputs:
      'Candidate diffs from agentic tasks, unit/E2E test suites, static-analysis rules, and CI/CD pipeline specifications.',
    mechanism:
      'Executes closed-loop verification across strict typechecking, linting, automated tests, and production builds, feeding structured diagnostics back into targeted fixes.',
    guardrails:
      'Mandatory green gates prior to merge; senior engineering review remains the final authority on security, auth flows, and production readiness.',
    qualityChecks:
      'Strict TypeScript checks, ESLint & accessibility audits, Vitest / Jest / React Testing Library, Cypress / Playwright, SonarQube, and Husky pre-commit hooks.',
    tools: [
      'Vitest & Jest',
      'Cypress & Playwright',
      'ESLint & TypeScript',
      'SonarQube & CI/CD',
    ],
  },
];
