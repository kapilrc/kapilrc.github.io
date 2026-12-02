import type { Role } from './types';

/**
 * Canonical career timeline sourced from the résumé PDF
 * (`client/public/Kapil_Choudhari_Principal_Architect_AI_Web.pdf`).
 */
export const EXPERIENCE: Role[] = [
  {
    company: 'Tech Mahindra',
    companyNote: 'BORN XDS',
    title: 'Principal Frontend Architect (Technical Architect)',
    start: '2021-07',
    end: 'present',
    location: 'Pune, India',
    subRoles: [
      {
        title: 'Senior Technical Lead',
        start: '2021-07',
        end: '2023-12',
      },
    ],
    highlights: [
      'Architected a host-and-remote Micro Frontend shell for Fortune 500 B2B platform customers with React, TypeScript, Vite, and Webpack Module Federation, supporting dynamic remote loading and style encapsulation across independent domain apps.',
      'Led the Okta-to-MSAL identity modernization in the host shell, centralizing token acquisition, silent refresh, and fine-grained RBAC enforcement across remote modules.',
      'Built Survey Management with dynamic survey authoring, live preview, and conditional display logic (React, TypeScript, React Hook Form, Zod, React Query, Redux) backed by REST APIs for submissions, analytics, and CSV/Excel exports.',
      'Designed agentic AI workflows combining spec-driven development, custom agent skills, Model Context Protocol (MCP) servers, custom LLM configurations, and autonomous validation loops under strict quality gates.',
      'Established cross-team architecture standards, a reusable design system, TDD suites (Vitest, React Testing Library, Cypress), and performance tuning across bundles, rendering, and API patterns.',
      'Architected Azure and AWS CI/CD pipelines for reliable enterprise deployments, led technical discovery and estimation for multi-million-dollar RFPs, and mentored 10+ engineers in React Query, TypeScript, and TDD.',
    ],
    caseStudySlugs: ['admin-shell-mfe', 'dei-synergy', 'ses-portal'],
  },
  {
    company: 'Bruviti',
    companyNote: 'formerly K2 Technosoft',
    title: 'Technical Lead',
    start: '2017-01',
    end: '2021-07',
    location: 'Pune, India',
    subRoles: [
      {
        title: 'Front End Developer',
        start: '2017-01',
        end: '2018-03',
      },
    ],
    highlights: [
      'Led frontend engineering for scalable single-page applications using React, TypeScript, and Redux architecture.',
      'Owned requirement analysis, technical design, sprint planning, and release coordination with cross-functional teams.',
      'Built the Toca React admin panel and BLE-connected mobile application with Firebase notifications, analytics, Crashlytics, and React Native migration.',
      'Improved maintainability through modular component design, shared libraries, and engineering best practices.',
    ],
    caseStudySlugs: ['toca-ble'],
  },
  {
    company: 'Mobisoft Infotech',
    companyNote: 'On Bruviti payroll; later hired directly by Bruviti',
    title: 'Full Stack Developer',
    start: '2015-08',
    end: '2017-01',
    location: 'Pune, India',
    highlights: [
      'Built responsive web and mobile applications across React, Angular, and RequireJS/Handlebars stacks.',
      'Developed and integrated backend services and RESTful APIs to support end-to-end feature delivery.',
      'Delivered the Alumni Hostel multi-feature app (camera/gallery cropping, filters, paging, push notifications) and Illuminks Eat App (Google Maps routes, social login).',
    ],
  },
  {
    company: 'iGATE (Capgemini)',
    title: 'UI Tech Lead / Sr. Software Engineer',
    start: '2012-06',
    end: '2015-08',
    location: 'Navi Mumbai, India',
    highlights: [
      'Progressed from Senior Software Engineer to UI Tech Lead, leading frontend delivery and mentoring team members.',
      'Delivered the StoneRiver PowerSuite Flash-to-HTML5 migration using React.js, RESTful composite services, and Mocha/Chai/Karma unit tests.',
      'Built the GE Healthcare Olympus multilingual AngularJS application (Portuguese and Russian) and maintained the EMC Store Hybris e-commerce web experience.',
      'Implemented reusable UI components and improved cross-browser frontend development standards.',
    ],
  },
  {
    company: 'Corporate Bridge Academy',
    companyNote: 'EduCBA',
    title: 'Web/PHP Application Developer',
    start: '2010-12',
    end: '2012-06',
    location: 'Mumbai, India',
    highlights: [
      'Developed an e-learning module for online financial courses (CFA, FRM) and built foundational expertise in PHP, JavaScript, HTML/CSS, and jQuery.',
      'Converted PSD designs into cross-browser HTML/CSS interfaces and integrated PHP backends across web properties.',
    ],
  },
];
