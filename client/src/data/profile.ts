import type { NavSection, Profile } from './types';

export const PROFILE: Profile = {
  name: 'Kapil Choudhari',
  title:
    'Principal Frontend Architect | Agentic AI Engineering & Workflows | Full-Stack Web Platforms',
  // [ASK USER] confirm or refine positioning tagline
  tagline:
    'I design scalable web platforms, full-stack systems, and spec-driven agentic AI workflows that help engineering teams ship reliably at enterprise scale.',
  summary: [
    'Principal Frontend & Full-Stack Technical Architect with 14+ years of experience building enterprise web platforms, Micro Frontend architectures, and full-stack applications with React, Next.js, TypeScript, Node.js, Python, and cloud data stores.',
    'I apply Agentic AI Engineering across the SDLC using spec-driven workflows, custom agent skills, Model Context Protocol (MCP) servers, and autonomous validation loops under strict security, testing, and code quality standards.',
    'I lead multi-million-dollar RFP discovery and estimation, Azure and AWS CI/CD pipelines, architectural governance, and engineering mentorship across Agile teams.',
  ],
  location: 'Pune, India',
  email: 'kapilrc@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kapilchoudhari/',
  github: 'https://github.com/kapilrc',
  resumeUrl: '/Kapil_Choudhari_Principal_Architect_AI_Web.pdf',
  avatar: '/kapil-avatar.png',
  yearsExperience: 14,
  availability:
    'Open to Principal / Staff Architect roles as well as selective consulting and freelance architecture engagements.',
};

export const NAV_SECTIONS: NavSection[] = [
  { id: 'top', label: 'Overview', index: '01', showInDesktopNav: false },
  { id: 'pillars', label: 'Pillars', index: '02' },
  { id: 'work', label: 'Case Studies', shortLabel: 'Work', index: '03' },
  { id: 'systems', label: 'Architecture Lab', shortLabel: 'Lab', index: '04' },
  { id: 'ai', label: 'Agentic AI', shortLabel: 'AI', index: '05' },
  { id: 'experience', label: 'Experience', index: '06' },
  { id: 'toolbox', label: 'Toolbox', index: '07', showInDesktopNav: false },
  { id: 'credentials', label: 'Credentials', index: '08', showInDesktopNav: false },
  { id: 'contact', label: 'Contact', index: '09' },
];

export const NAV_SECTIONS_V1: NavSection[] = [
  { id: 'top', label: 'Overview', index: '01', showInDesktopNav: false },
  { id: 'pillars', label: 'Pillars', index: '02' },
  { id: 'work', label: 'Case Studies', shortLabel: 'Work', index: '03' },
  { id: 'experience', label: 'Experience', index: '04' },
  { id: 'toolbox', label: 'Toolbox', index: '05' },
  { id: 'credentials', label: 'Credentials', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
];
