/**
 * Shared content model (Contract C1) for kapilrc.github.io v4.
 *
 * All data exported from `client/src/data` conforms to these types.
 * Strings must be plain text — no inline HTML tags.
 */

export type SectionId =
  | 'top'
  | 'pillars'
  | 'work'
  | 'systems'
  | 'ai'
  | 'experience'
  | 'toolbox'
  | 'credentials'
  | 'contact';

export interface NavSection {
  id: SectionId;
  label: string;
  /** Optional concise header label for tight desktop breakpoints (e.g. "Work", "Lab", "AI"). */
  shortLabel?: string;
  /** Zero-padded blueprint index ("01".."09" in v2; "01".."07" in v1). */
  index: string;
  /** Defaults to true; set false to keep link in ⌘K + mobile drawer without crowding 1024px desktop header. */
  showInDesktopNav?: boolean;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  summary: string[];
  location: string;
  email: string;
  linkedin: string;
  github?: string;
  resumeUrl: string;
  avatar: string;
  yearsExperience: number;
  /** Engagement availability (e.g. full-time roles and consulting/freelance inquiries). */
  availability?: string;
}

export interface Pillar {
  id: string;
  title: string;
  summary: string;
  evidence: string[];
  /** Exact export name from `lucide-react` (e.g. "Blocks", "Workflow"). */
  icon: string;
  caseStudySlug?: string;
}

export interface CaseStudyDecision {
  decision: string;
  tradeoff: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  employer: string;
  period: string;
  role: string;
  context: string;
  problem: string;
  architecture: string[];
  decisions: CaseStudyDecision[];
  outcomes: string[];
  /** True while outcomes are qualitative and awaiting verified metrics from the user. */
  outcomesPending: boolean;
  stack: string[];
}

export interface SubRole {
  title: string;
  /** ISO year-month ("YYYY-MM"). */
  start: string;
  /** ISO year-month ("YYYY-MM"). */
  end: string;
}

export interface Role {
  company: string;
  companyNote?: string;
  title: string;
  /** ISO year-month ("YYYY-MM"). */
  start: string;
  /** ISO year-month ("YYYY-MM") or "present". */
  end: string | 'present';
  location: string;
  highlights: string[];
  subRoles?: SubRole[];
  caseStudySlugs?: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  url?: string;
  logo?: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
}

export interface AgenticStage {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
  summary: string;
  inputs: string;
  mechanism: string;
  guardrails: string;
  qualityChecks: string;
  tools: string[];
}
