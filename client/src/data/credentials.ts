import type { Certification, Education } from './types';

export const CERTIFICATIONS_V4: Certification[] = [
  {
    id: 'claude-code-agentic',
    title: 'Claude Code — Agentic Coding',
    issuer: 'Tech Mahindra',
    logo: '/born-logo.svg',
    // [ASK USER] confirm completion date and verification URL if applicable
  },
  {
    id: 'ms-ai-900',
    title: 'MS AI-900',
    issuer: 'Microsoft',
    // [ASK USER] confirm completion date and Microsoft Learn credential URL
  },
  {
    id: 'google-ai-white-belt',
    title: 'Google AI White Belt',
    issuer: 'Google',
    // [ASK USER] confirm completion date and verification URL if available
  },
  {
    id: 'cloud-computing-fundamentals',
    title: 'Cloud Computing Fundamentals',
    issuer: 'Cloud Certification',
    // [ASK USER] confirm issuing organization, date, and verification URL
  },
  {
    id: 'techm-copilot-leaders-security',
    title: 'GitHub Copilot, Emerging Leaders & Security Delivery Management',
    issuer: 'Tech Mahindra',
    date: '2023–2024',
    logo: '/born-logo.svg',
  },
  {
    id: 'edx-node-react-cloud',
    title: 'Developing Cloud Applications with Node.js and React',
    issuer: 'edX',
    date: 'Apr 2022',
    url: 'https://courses.edx.org/certificates/35d3bcd4b00c416fa729aa0f5f6b094f',
    logo: '/edX_logo.jpeg',
  },
  {
    id: 'codedamn-react-query',
    title: 'React Query — The Standard Way to Make Network Requests in React',
    issuer: 'Codedamn',
    date: 'Mar 2022',
    url: 'https://codedamn.com/certificate/verify/5d96cfa50d113d431e498ddefc43110f1ede2cd9',
    logo: '/Codedamn_logo.jpeg',
  },
  {
    id: 'udemy-complete-react-2022',
    title: 'Complete React Developer in 2022 (Redux, Hooks, GraphQL)',
    issuer: 'Udemy',
    date: 'Jan 2022',
    logo: '/Udemy_logo.jpeg',
    // [ASK USER] supply Udemy certificate verification URL (previous entry pointed to edX by mistake)
  },
  {
    id: 'udemy-typescript-modern-react',
    title: 'TypeScript with Modern React (Hooks, Context, Suspense)',
    issuer: 'Udemy',
    date: 'Oct 2021',
    url: 'https://www.udemy.com/certificate/UC-df63154e-eb15-4442-ac75-17b0adf89ddf/',
    logo: '/Udemy_logo.jpeg',
  },
  {
    id: 'eduonix-neo4j',
    title: 'Learn to Build Apps Using Neo4J',
    issuer: 'Eduonix',
    date: 'Nov 2019',
    url: 'https://www.eduonix.com/certificate/81bf8b7478',
    logo: '/Eduonix_logo.jpeg',
  },
  {
    id: 'udemy-fullstack-js',
    title: 'Learn JavaScript: Full-Stack from Scratch',
    issuer: 'Udemy',
    date: 'Oct 2019',
    url: 'https://www.udemy.com/certificate/UC-AQTXGXL4/',
    logo: '/Udemy_logo.jpeg',
  },
];

export const AWARDS: string[] = [
  'Employee of the Year',
  'Grand Salute Award',
  'Star Awards',
  'Team of the Quarter',
  'Employee of the Month',
  'Pat on Back Award',
];

export const EDUCATION: Education[] = [
  {
    degree: 'Bachelor of Engineering in Computer Science',
    institution: 'Datta Meghe College of Engineering',
    location: 'Mumbai, India',
  },
];
