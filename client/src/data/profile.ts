import type { NavSection, Profile } from './types';

export const PROFILE: Profile = {
  name: 'Kapil Choudhari',
  title: 'Principal Technical Architect — Web Platforms, Full-Stack & Agentic Systems',
  // [ASK USER] confirm or refine positioning tagline
  tagline:
    'I architect scalable web platforms, full-stack systems, and spec-driven agentic workflows that let teams ship with confidence.',
  summary: [
    'Technical Architect with 14+ years of experience designing and delivering enterprise web platforms, micro-frontend architectures, and full-stack applications across React, Next.js, TypeScript, Node.js, Python, and cloud-backed data stores.',
    'I build agentic engineering workflows — custom agent skills, spec-driven development, Model Context Protocol (MCP) server integrations, and multi-step validation loops — to accelerate delivery while enforcing enterprise security, testing, and maintainability standards.',
    'I partner with product, design, and engineering teams on technical discovery, RFP estimation, architectural governance, and mentoring across Agile delivery cycles.',
  ],
  location: 'Pune, India (Remote)',
  email: 'kapilrc@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kapilchoudhari/',
  github: 'https://github.com/kapilrc',
  resumeUrl: '/Kapil_Choudhari_TechArch_JS_React_Node.pdf',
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
