import type { CaseStudy } from './types';

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'admin-shell-mfe',
    title: 'Admin Shell, BDR, NBA & Rules Engine',
    client: 'Enterprise Admin Portal',
    employer: 'Tech Mahindra (BORN XDS)',
    period: 'Dec 2023 – Present',
    role: 'Principal Frontend Architect (Technical Architect)',
    context:
      'An enterprise micro-frontend admin dashboard serving as the host container for multiple domain applications — including BDR, NBA, and Rules Engine — delivered across distributed teams.',
    problem:
      'Independent domain modules needed to run inside one unified admin shell with style encapsulation, dynamic runtime loading, consistent UI primitives, and a migration from Okta to Microsoft identity with fine-grained role-based access control.',
    architecture: [
      'Host-and-remote Micro Frontend container built with Vite and Webpack Module Federation for dynamic remote module loading.',
      'Style encapsulation boundaries between the shell and remote applications to prevent cross-module CSS collisions.',
      'Custom design system and reusable component library shared across host and remote surfaces.',
      'MSAL authentication layer replacing Okta, centralizing token acquisition, silent refresh, and fine-grained RBAC.',
      'Cloud CI/CD pipelines paired with automated unit, integration, and E2E testing via Vitest, React Testing Library, and Cypress under a TDD workflow.',
    ],
    decisions: [
      {
        decision:
          'Adopted Module Federation across Vite and Webpack for dynamic remote loading instead of a single monolithic bundle.',
        tradeoff:
          'Requires explicit version contracts for shared dependencies and disciplined host/remote boundaries, in exchange for independent module delivery.',
      },
      {
        decision:
          'Migrated identity from Okta to MSAL with centralized silent token refresh and RBAC enforcement in the host shell.',
        tradeoff:
          'Concentrates auth lifecycle complexity inside the shell container so remote applications do not duplicate token or access-control logic.',
      },
      {
        decision:
          'Invested in a custom design system and TDD test scaffolding alongside core feature delivery.',
        tradeoff:
          'Higher upfront component and test setup cost, offset by consistent UX and safer parallel changes across teams.',
      },
    ],
    // [ASK USER] metrics: release cadence, bundle/load gains, number of remote teams or users (or NDA status)
    outcomes: [
      'Enabled multiple domain applications (BDR, NBA, Rules Engine) to load dynamically inside one unified admin shell with isolated styles.',
      'Completed migration from Okta to MSAL with silent token refresh and fine-grained RBAC.',
      'Established shared design system primitives, TDD workflows, and automated cloud CI/CD pipelines across teams.',
    ],
    outcomesPending: true,
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Webpack Module Federation',
      'Micro Frontends',
      'MSAL',
      'Custom Design System',
      'Vitest',
      'React Testing Library',
      'Cypress',
      'CI/CD',
    ],
  },
  {
    slug: 'dei-synergy',
    title: 'DEI Synergy — Headless CMS Web Platform',
    client: 'DEI (Entertainment Imaging)',
    employer: 'Tech Mahindra (BORN XDS)',
    period: 'Jan 2022 – Nov 2023',
    role: 'Senior Technical Lead',
    context:
      'DEI provides entertainment imaging services across amusement parks and theme parks. The engagement centered on a modular, multi-lingual web platform supporting Headless CMS publishing, social and JWT authentication, and online payments.',
    problem:
      'Content administrators needed to compose, reorder, show, and hide page modules without code releases, while engineering needed a standardized full-stack Next.js foundation with fast page transitions, localization, validated forms, and automated deployments.',
    architecture: [
      'Standardized Next.js boilerplate combining Redux Toolkit (dedicated slices per module), React Query, Material UI, GraphQL, and REST services.',
      'Headless CMS-to-React component mapping layer enabling content admins to dynamically sequence, show, or hide page sections.',
      'NextAuth integration supporting Google, Facebook, and JWT authentication alongside online payment workflows.',
      'Internationalization (i18n) layer and schema-driven form validation built with React Hook Form, Yup, and Zod.',
      'React Query prefetching for static pages and GitLab CI/CD YAML pipelines backed by ESLint, Prettier, and Husky quality gates.',
    ],
    decisions: [
      {
        decision:
          'Mapped Headless CMS schemas directly to a modular React component registry.',
        tradeoff:
          'Constrains editors to an agreed component catalog and schema contract, while removing engineering bottlenecks for layout updates.',
      },
      {
        decision:
          'Split server-state caching (React Query with static-page prefetching) from module-scoped client state (dedicated Redux slices).',
        tradeoff:
          'Maintains two state paradigms with clear boundaries rather than routing all server and UI state through a single store.',
      },
      {
        decision:
          'Baked NextAuth, i18n, and React Hook Form + Yup/Zod validation directly into the project boilerplate.',
        tradeoff:
          'Adds upfront architectural structure, reducing repeated auth and validation boilerplate across feature modules.',
      },
    ],
    // [ASK USER] metrics: page-load improvement, content-publishing turnaround, supported locales or traffic scale
    outcomes: [
      'Empowered content admins to reorder, show, and hide page components directly through the Headless CMS.',
      'Delivered fast page transitions via React Query static-page prefetching alongside multi-lingual and payment-enabled user flows.',
      'Standardized code quality and automated deployments with ESLint, Prettier, Husky, and GitLab CI/CD YAML pipelines.',
    ],
    outcomesPending: true,
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Redux Toolkit',
      'React Query',
      'GraphQL',
      'REST',
      'Material UI',
      'NextAuth',
      'Headless CMS',
      'i18n',
      'React Hook Form',
      'Zod',
      'Yup',
      'GitLab CI/CD',
    ],
  },
  {
    slug: 'ses-portal',
    title: 'SES Unified Customer Portal',
    client: 'SES',
    employer: 'Tech Mahindra (BORN XDS)',
    period: 'Jul 2021 – Dec 2022',
    role: 'Senior Technical Lead',
    context:
      'SES is a global content connectivity provider. This program focused on building a unified customer portal delivering connectivity solutions to SES mPowered customers.',
    problem:
      'Enterprise connectivity customers required a unified portal consuming MuleSoft APIs with clear separation between protected and public routes, delivered across an Agile frontend team scaling from 6 to 10 developers.',
    architecture: [
      'Next.js and Node.js portal frontend built with Material UI, Redux, React Query, and reusable React component primitives.',
      'MSAL authentication flow governing protected and unprotected routes across the application.',
      'MuleSoft API integration layer consuming enterprise connectivity services over REST.',
      'Consistent engineering guardrails using ESLint, Prettier, and Husky pre-commit hooks across the team.',
    ],
    decisions: [
      {
        decision:
          'Enforced route-level MSAL guards separating protected and unprotected portal surfaces.',
        tradeoff:
          'Requires explicit auth redirect and session handling at the routing boundary so enterprise API calls stay gated.',
      },
      {
        decision:
          'Standardized reusable React components and automated pre-commit lint/format checks across a 6 to 10 developer team.',
        tradeoff:
          'Introduces stricter review and commit gates in exchange for uniform patterns across parallel Agile sprints.',
      },
    ],
    // [ASK USER] metrics: onboarding speed, portal adoption, sprint velocity or defect reduction
    outcomes: [
      'Delivered the unified customer portal for SES mPowered connectivity customers integrated with MuleSoft APIs.',
      'Led Agile sprint delivery, effort estimations, and RFP responses across a frontend team of 6 to 10 developers.',
      'Shipped reusable React components and consistent MSAL route-protection patterns across the portal.',
    ],
    outcomesPending: true,
    stack: [
      'Next.js',
      'React',
      'Node.js',
      'Redux',
      'React Query',
      'Material UI',
      'MSAL',
      'MuleSoft APIs',
      'REST',
      'ESLint',
      'Prettier',
      'Husky',
    ],
  },
  {
    slug: 'toca-ble',
    title: 'Toca Admin Panel & BLE Connected Mobile App',
    client: 'Toca',
    employer: 'Bruviti (formerly K2 Technosoft)',
    period: 'Jan 2017 – Jul 2021',
    role: 'Technical Lead',
    context:
      'Toca builds connected soccer training hardware (Touch Trainers and Targets). The platform combined a React web admin panel for administrative workflows with a cross-platform mobile app for players running self-training sessions.',
    problem:
      'Players needed reliable Bluetooth Low Energy (BLE) pairing and telemetry with physical Touch Trainer devices, custom stats and calendar widgets, social sharing, and a migration path from a hybrid H5/Mojo mobile codebase to React Native.',
    architecture: [
      'React.js single-page admin web application supporting CRUD workflows for administrative users.',
      'BLE module integration and dedicated API layer mediating communication between the mobile app and Touch Trainer / Target devices.',
      'Custom UI widgets including SVG progress dials for player stats, TrainingInfo session panels, code sliders, and a custom JavaScript session-history calendar.',
      'Native camera and gallery image cropping, social sharing (Twitter, Facebook, Instagram), and Firebase Push Notifications, Analytics, and Crashlytics on iOS and Android.',
      'Migration path from the legacy JavaScript/Mojo/H5/Gulp mobile architecture toward React Native, backed by end-to-end documentation archived to Iron Mountain Deposits.',
    ],
    decisions: [
      {
        decision:
          'Isolated BLE hardware communication behind a dedicated API layer between the UI and Touch Trainer/Target devices.',
        tradeoff:
          'Adds a protocol abstraction layer so UI workflows and the React Native migration can evolve independently of BLE command details.',
      },
      {
        decision:
          'Built custom SVG progress dials and a custom JavaScript calendar widget rather than pulling in heavy third-party widget libraries.',
        tradeoff:
          'Carries ongoing maintenance of bespoke components in exchange for exact visual control and lightweight mobile performance.',
      },
      {
        decision:
          'Standardized cross-platform messaging and observability on Firebase (Push Notifications, Analytics, Crashlytics).',
        tradeoff:
          'Couples mobile notifications and telemetry to Firebase while unifying iOS and Android operations in one platform.',
      },
    ],
    // [ASK USER] metrics: active players/devices, crash-free rate, or BLE pairing reliability figures
    outcomes: [
      'Delivered the React web admin portal and BLE-enabled mobile application pairing players with Touch Trainer and Target hardware.',
      'Unified iOS and Android push notifications, analytics, and crash reporting via Firebase alongside social session sharing.',
      'Completed end-to-end technical documentation submitted to Iron Mountain Deposits and drove migration toward React Native.',
    ],
    outcomesPending: true,
    stack: [
      'React',
      'React Native',
      'TypeScript',
      'Redux',
      'JavaScript',
      'Node.js',
      'BLE',
      'SVG',
      'Firebase',
      'Crashlytics',
      'Gulp',
      'REST',
    ],
  },
];
