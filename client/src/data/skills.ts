import type { SkillGroup } from './types';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'architecture',
    label: 'System Architecture & Web Platforms',
    items: [
      'Micro Frontends (Vite & Webpack Module Federation)',
      'Monorepos & Modular UI Infrastructure',
      'Design Systems & Token-Driven Component Libraries',
      'SSR / ISR / SPA Rendering & Bundle Optimization',
      'Headless CMS-Driven Component Mapping',
      'Performance Engineering & API Integration Patterns',
    ],
  },
  {
    id: 'agentic-ai',
    label: 'Agentic Systems & AI Workflows',
    items: [
      'Agentic Task Orchestration & Multi-Step Workflows',
      'Custom Agent Skills & Tool Authoring',
      'Spec-Driven Development',
      'Model Context Protocol (MCP) Server Integrations',
      'Autonomous Validation Loops & AI-Assisted SDLC',
      'Custom LLM Configurations & Prompt Engineering',
    ],
  },
  {
    id: 'frontend-fullstack',
    label: 'Frontend, Backend & Data Engineering',
    items: [
      'React.js & Next.js',
      'TypeScript & Modern JavaScript (ES6+)',
      'Node.js, REST API Gateways & GraphQL',
      'Python',
      'Java (Working Knowledge)',
      'Redux Toolkit & React Query',
      'MongoDB & Prisma ORM',
      'Firebase & Firestore',
    ],
  },
  {
    id: 'security-identity',
    label: 'Enterprise Security & Identity',
    items: [
      'Auth Infrastructure & Token Lifecycle',
      'MSAL (Silent Refresh & Protected Routes)',
      'Okta & NextAuth',
      'OAuth 2.0 / OIDC & JWT',
      'Fine-Grained RBAC',
    ],
  },
  {
    id: 'quality-devops',
    label: 'Continuous Quality, Testing & DevOps',
    items: [
      'CI/CD Pipelines (Azure DevOps, AWS, GitLab CI)',
      'Cloud Deployments (Azure App Service, AWS S3 / Lambda)',
      'Docker & SonarQube',
      'Vitest, Jest & React Testing Library',
      'Cypress, Playwright & TDD',
      'ESLint, Prettier & Husky Pre-Commit Gates',
    ],
  },
  {
    id: 'leadership',
    label: 'Technical Leadership & Delivery',
    items: [
      'RFP Solution Discovery & Effort Estimation',
      'Technical Governance & Architecture Standards',
      'Mentoring Engineers & Technical Interviewing',
      'Cross-Functional Agile Scaling',
      'Developer Experience (DX) Automation',
    ],
  },
];
