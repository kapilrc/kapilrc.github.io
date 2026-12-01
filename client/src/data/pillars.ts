import type { Pillar } from './types';

export const PILLARS: Pillar[] = [
  {
    id: 'system-architecture',
    title: 'System Architecture & Micro Frontends',
    summary:
      'Designing modular web platforms where multiple teams ship into one cohesive product through clear module boundaries and runtime contracts.',
    evidence: [
      'Architected the Admin Shell host container using Vite and Webpack Module Federation for dynamic remote loading across BDR, NBA, and Rules Engine.',
      'Enforced style encapsulation and shared dependency contracts across distributed micro-frontend remotes.',
      'Designed Headless CMS-driven React component mapping on DEI Synergy so content admins sequence and toggle modules without deployments.',
    ],
    icon: 'Blocks',
    caseStudySlug: 'admin-shell-mfe',
  },
  {
    id: 'agentic-workflows',
    title: 'Agentic Systems & AI Workflows',
    summary:
      'Designing spec-driven agentic workflows, custom agent skills, and autonomous validation loops that accelerate the SDLC while upholding enterprise quality and security.',
    evidence: [
      'Author custom agent skills and spec-driven development workflows for multi-step engineering tasks.',
      'Integrate Model Context Protocol (MCP) servers and custom LLM configurations into repeatable engineering automation.',
      'Establish continuous multi-step validation loops to verify changes against lint, typecheck, test, and security constraints.',
      'Certified in Claude Code (Agentic coding), Microsoft AI-900, and Google AI White Belt.',
    ],
    icon: 'Workflow',
  },
  {
    id: 'fullstack-performance',
    title: 'Full-Stack Platforms & Performance',
    summary:
      'Delivering end-to-end applications across modern web runtimes, backend APIs, and cloud data stores — engineered for fast rendering and predictable data flow.',
    evidence: [
      'Build full-stack systems with React, Next.js (SSR/ISR), TypeScript, Node.js, Python, and working Java, backed by MongoDB, Firebase, Firestore, GraphQL, and REST APIs.',
      'Drive performance engineering via bundle optimization, rendering strategies, and React Query static-page prefetching on DEI Synergy.',
      'Engineered BLE device communication layers, custom SVG telemetry widgets, and Firebase-backed mobile flows on Toca.',
    ],
    icon: 'Gauge',
    caseStudySlug: 'dei-synergy',
  },
  {
    id: 'design-systems',
    title: 'Design Systems & UI Infrastructure',
    summary:
      'Establishing reusable component libraries, token-driven UI primitives, and governance standards that keep multi-team interfaces consistent.',
    evidence: [
      'Built reusable component libraries and a custom design system for the Admin Shell micro-frontend ecosystem.',
      'Standardized modular component architectures and shared libraries across teams at Tech Mahindra and Bruviti.',
      'Defined frontend architecture standards, coding guidelines, and cross-team review practices.',
    ],
    icon: 'Layers',
    caseStudySlug: 'admin-shell-mfe',
  },
  {
    id: 'identity-security',
    title: 'Identity, Security & API Boundaries',
    summary:
      'Securing enterprise web surfaces with clean authentication boundaries, silent token lifecycle management, and fine-grained authorization.',
    evidence: [
      'Migrated Admin Shell authentication from Okta to MSAL with silent token refresh and fine-grained RBAC.',
      'Implemented MSAL protected and unprotected route boundaries consuming MuleSoft enterprise APIs on the SES portal.',
      'Integrated NextAuth (Google, Facebook, JWT), schema-validated forms (React Hook Form with Yup and Zod), and payment flows on DEI Synergy.',
    ],
    icon: 'ShieldCheck',
    caseStudySlug: 'ses-portal',
  },
  {
    id: 'dx-delivery',
    title: 'DX, Continuous Quality & Leadership',
    summary:
      'Pairing automated CI/CD pipelines and test-driven workflows with technical leadership from RFP discovery through production delivery.',
    evidence: [
      'Architected CI/CD pipelines on Azure DevOps, AWS (S3, Lambda), and GitLab CI alongside Docker, SonarQube, and Husky pre-commit gates.',
      'Championed TDD and automated test coverage across Vitest, Jest, React Testing Library, Cypress, and Playwright.',
      'Led multi-million-dollar RFP discovery and estimation, Agile teams of 6 to 10 developers, and mentored 10+ engineers.',
    ],
    icon: 'GitBranch',
    caseStudySlug: 'toca-ble',
  },
];
