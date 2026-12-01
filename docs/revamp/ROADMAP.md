# kapilrc.github.io — v4 Revamp Roadmap

> Companion to [VISION.md](./VISION.md) (product), [TECH_AUDIT.md](./TECH_AUDIT.md) (technical baseline), and [REVIEW-1.md](./REVIEW-1.md) (Iteration 1 verification). We plan **recursively**: plan iteration N → build → review → refine VISION/ROADMAP → plan N+1. Iteration 1 is **complete and verified**; Iteration 2 is detailed below; later iterations remain coarse until Iteration 2 is reviewed.

Global rules for every iteration
- `npm run build` and the typecheck script (`npm run check`, renamed `typecheck` in WP-0 with `check` kept as an alias) pass **at every merge point**, not just at the end.
- No invented facts. Copy that needs numbers ships with qualitative text and an `// [ASK USER]` comment in data.
- Mobile-first (360 px → 1440 px), keyboard navigable, visible focus, AA contrast in both themes, `prefers-reduced-motion` honoured.
- **SSR-safe code** (pages are prerendered): no `window`/`document`/`localStorage`/`matchMedia` at module scope or during render. Use them only in effects or event handlers.
- Each builder edits **only the files it owns**. If you need a change in someone else's file, post on the board to its owner.

**Target stack (decided, from TECH_AUDIT §3):** Node 22 · Vite latest · React 19 · Tailwind 4 (CSS-first `@theme`, `@tailwindcss/vite`) · minimal shadcn/ui (only the components we use) · wouter (kept because `/colophon` and `/work/:slug` are coming) · build-time prerender to static HTML + `404.html` · framer-motion via `LazyMotion` + `m` (kept, as the motion language depends on it) · cmdk · lucide-react · ESLint 9 (typescript-eslint, react-hooks, jsx-a11y) + Prettier · GitHub Actions → `actions/deploy-pages`.

---

## Iteration 1: "Foundation + Blueprint home" — **COMPLETE & VERIFIED**

> Verified **PASS** in [REVIEW-1.md](./REVIEW-1.md) (screenshots in `docs/revamp/screenshots/iter-1/`). Kept below for audit trail; active work is now **Iteration 2**.

**Goal:** a clean, modern foundation that deploys, followed by the new Blueprint home page end to end: shell (header, ⌘K palette, theme), structured content, and the sections Hero, Pillars, Case studies (static), Experience, Toolbox, Credentials and Contact. Interactive diagrams wait for iteration 2; the hero gets a decorative schematic only.

Two phases:
- **Phase 1a:** `foundation` (WP-0) and `content` (WP-C) run in parallel. Their files don't overlap.
- **Phase 1b:** after WP-0 is merged, `shell` (WP-A) and `sections` (WP-B) start, while `content` finishes. Several files pass from `foundation` to `shell` at the 1a→1b boundary (marked ⇢ below).

### Shared contracts (fixed up front so builders can work in parallel)

**C1 — Content model.** Owned by `content`, file `client/src/data/types.ts`. Lands first, within the first 15 minutes of phase 1a.

```ts
export type SectionId = 'top' | 'pillars' | 'work' | 'experience' | 'toolbox' | 'credentials' | 'contact';
export interface NavSection { id: SectionId; label: string; index: string /* "01" */ }
export interface Profile {
  name: string; title: string; tagline: string; summary: string[];
  location: string; availability: string; email: string; linkedin: string; github?: string;
  resumeUrl: string; avatar: string; yearsExperience: number;
}
// Note: no `phone` field — public phone number is intentionally omitted per user decision.
export interface Pillar { id: string; title: string; summary: string; evidence: string[]; icon: string /* lucide-react export name */; caseStudySlug?: string }
export interface CaseStudy {
  slug: string; title: string; client: string; employer: string; period: string; role: string;
  context: string; problem: string; architecture: string[];
  decisions: { decision: string; tradeoff: string }[];
  outcomes: string[]; outcomesPending: boolean; /* true until the user supplies metrics */
  stack: string[];
}
export interface Role {
  company: string; companyNote?: string; title: string; start: string /* YYYY-MM */; end: string | 'present';
  location: string; highlights: string[]; subRoles?: { title: string; start: string; end: string }[]; caseStudySlugs?: string[];
}
export interface SkillGroup { id: string; label: string; items: string[] }
export interface Certification { id: string; title: string; issuer: string; date?: string; url?: string; logo?: string }
export interface Education { degree: string; institution: string; location: string }
```

`client/src/data/index.ts` exports these typed constants: `PROFILE, NAV_SECTIONS, PILLARS, CASE_STUDIES, EXPERIENCE, SKILL_GROUPS, CERTIFICATIONS_V4, AWARDS, EDUCATION`. **Legacy exports (`HIGHLIGHTS`, `SKILLS`, `WORK`, `PROFILES`, `CERTIFICATIONS`) stay untouched** until the old sections are deleted, which keeps the build green.

**C2 — Layout primitive.** Owned by `shell`, file `client/src/components/layout/section.tsx`. This is the first thing `shell` lands in phase 1b.

```tsx
export interface SectionProps {
  id: SectionId; index: string; eyebrow: string; /* rendered as "02 — PILLARS" in mono */
  title: string; lede?: string; children: React.ReactNode; className?: string;
}
export default function Section(props: SectionProps): React.JSX.Element
// renders <section id aria-labelledby={`${id}-title`} className="scroll-mt-20 ...">, container (max-w-6xl), eyebrow, <h2 id>, lede
```

**C3 — Design tokens.** WP-0 does the mechanical TW4 migration; `shell` then owns the Blueprint values. These are the Tailwind names sections may use. An unknown class doesn't break the build; it just renders unstyled until the token exists:
`bg-background text-foreground text-muted-foreground border-line bg-card text-signal bg-signal text-signal-foreground text-trace stroke-trace fill-trace font-display font-sans font-mono`, plus the utilities `bg-grid` (blueprint grid), `hairline` (1 px `--line` border), `tick-corners` (corner marks on cards) and `eyebrow` (mono, uppercase, tracking-widest, text-xs). Under TW4 these are `@utility` definitions in `index.css`. The existing shadcn variables (`primary`, `accent`, `muted`, `ring`, …) get remapped to the Blueprint palette, so `components/ui/*` look right without edits.

### Work packages & file ownership

| Package | Builder | Phase | Owns (exclusive write access) |
|---|---|---|---|
| **WP-0 Foundation & cleanup** | `foundation` | 1a | `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `tailwind.config.ts` + `postcss.config.js` (delete), `.github/workflows/**`, `.nvmrc`, `.gitignore`, `eslint.config.js`, `.prettierrc*`, **new** `scripts/**`, `components.json`, `theme/` (delete), `client/src/components/ui/**`, `client/src/lib/**`, ⇢ `client/index.html`, ⇢ `client/src/main.tsx`, ⇢ **new** `client/src/entry-server.tsx`, ⇢ `client/src/App.tsx`, ⇢ `client/src/index.css` (mechanical TW4 port only), ⇢ `client/src/hooks/**`, **new** meta files in `client/public/`: `robots.txt`, `site.webmanifest`, icons (`sitemap.xml` is generated at build) |
| **WP-C Content & assets** | `content` | 1a → 1b | `client/src/data/**`, all other `client/public/**` (stale data/asset deletion, avatar, logos, résumé PDF) |
| **WP-A Shell & design system** | `shell` | 1b | ⇢ everything marked ⇢ above, plus `client/src/pages/**`, `client/src/contexts/**`, `client/src/components/navigation.tsx`, `client/src/components/theme-toggle.tsx`, **new** `client/src/components/layout/**`, **new** `client/src/components/command-palette.tsx`. Package/config changes after 1a go through the board. `shell` inherits ownership of `package.json` once `foundation` is done. |
| **WP-B Sections & visuals** | `sections` | 1b | `client/src/components/sections/**` (rewrite/delete freely), **new** `client/src/components/diagrams/**` |
| (read-only for builders) | — | — | `docs/**` (strategist / reviewers) |

#### WP-0: Foundation & cleanup (`foundation`, phase 1a)
Checklist items refer to TECH_AUDIT §4. At the end, the *current* site must still render (old sections untouched) on the new stack.
1. **Deploy (P0-1, 2):** replace `.github/workflows/node.js.yml` with `.github/workflows/deploy.yml` (TECH_AUDIT §3.1): single Node 22 job, `npm ci → typecheck → lint → build`, upload `client/dist`, deploy with `actions/deploy-pages@v4`. Trigger on push to `master` (confirmed deploy branch) plus `workflow_dispatch`. PRs run build only. Remove the broken `deploy` script, set `start` → `vite preview`, add `typecheck` (keep `check` as an alias).
2. **TS green (P0-3):** fix the 2 errors (`card.tsx`, `floating-card.tsx`: make `useIntersectionObserver<T extends HTMLElement>` generic).
3. **Node pin (P0-4):** `.nvmrc` = 22, `"engines": { "node": ">=22" }`, update browserslist DB.
4. **Upgrades (P1-8):** React 19 + `@types/react@19`, Vite latest + `@vitejs/plugin-react` latest, Tailwind 4 through `@tailwindcss/vite` (run `npx @tailwindcss/upgrade`, delete `tailwind.config.ts`/`postcss.config.js`/autoprefixer, `tailwindcss-animate` → `tw-animate-css`). Port the existing tokens in `index.css` to `@theme` **mechanically**, with no redesign.
5. **Dead weight (P1-5, 6):** remove unused deps (drizzle*, express/passport types, react-query + `lib/queryClient.ts` + provider, react-icons, next-themes unless `shell` wants it, unused radix, etc.). **Keep:** `framer-motion`, `cmdk`, `lucide-react`, `wouter`, `clsx`, `tailwind-merge`, `class-variance-authority`. Prune `components/ui/*` to what the old and new site use: `button, card, badge, command, dialog, sheet, collapsible, accordion, tooltip, separator, toast/toaster` (`toaster` is used for "email copied"). Regenerate kept components with the shadcn CLI for TW4/React 19 if that's cleaner. Delete `theme/`. Drop the `@shared`/`server` aliases and paths. Trim `.gitignore` (keep `node_modules`, `dist`, `client/dist`, `.DS_Store`, env). Local `.next/`, `out/` and `.yarn/` are untracked: delete them locally, not in git.
6. **index.html hygiene (P1-7):** remove the Replit banner script and `maximum-scale=1`. Add a placeholder canonical (`https://kapilrc.github.io/`). `shell` writes the final meta.
7. **Lint/format (P1-9):** ESLint 9 flat config (typescript-eslint, react-hooks, jsx-a11y, react-refresh) + Prettier with `prettier-plugin-tailwindcss`. Add `lint` and `format` scripts. Lint may warn on legacy sections (which get deleted in 1b), but must not error.
8. **Prerender (P2-11):** `client/src/entry-server.tsx` exports `render(url): string` using `renderToString` and wouter's `<Router ssrPath={url}>`. `scripts/prerender.mjs` runs after `vite build` (and a `vite build --ssr`). It renders the route list (`['/']` now, extended via an exported `ROUTES` array in `scripts/routes.mjs`) into `client/dist/<route>/index.html`, emits `404.html`, and writes `sitemap.xml`. `main.tsx` uses `hydrateRoot` when `#root` has children, otherwise `createRoot`. The `build` script chains all of this. Alternative: `vite-react-ssg`, but it pulls in react-router, so the custom script is preferred. Document the choice in a header comment.
9. **Static meta assets (P2-10, partial):** `robots.txt`, `site.webmanifest`, SVG favicon + `apple-touch-icon` (a simple "KC" mark that `shell` may restyle later).

**Acceptance 0:** `npm ci && npm run typecheck && npm run lint && npm run build` succeed on Node 22 · `client/dist/index.html` contains the prerendered markup (grep for "Kapil" inside `#root`) · `client/dist/404.html` and `sitemap.xml` exist · no Replit script in the built HTML · the old site looks essentially the same in `vite preview` (dark/light) · `package.json` has no drizzle/express/passport/react-query · JS gz size before/after recorded in the PR message · the workflow file is valid YAML that uses `actions/upload-pages-artifact@v3` + `actions/deploy-pages@v4` (repo-settings change listed as a user action).

#### WP-C: Content & assets (`content`, phase 1a → 1b)
1. Land **C1** `data/types.ts` first. Then add the new typed exports in `data/index.ts`, or split them into `data/profile.ts`, `data/case-studies.ts`, … re-exported from `index.ts`.
2. Source content **only** from the current `data/index.ts`, the résumé PDF (summarised in VISION §1), and explicit user-confirmed skills/decisions. **The résumé PDF is canonical for dates and titles (confirmed).** Fix the Mobisoft "Jan 2022 – Present" error, the duplicate cert ids/entries, the swapped Udemy/Eduonix logos, and the Udemy React cert that points to an edX URL. If the correct URL is unknown, leave `url` undefined instead of guessing.
3. **Broadened positioning (locked):** do not limit copy to "frontend architect" only. Highlight **Principal Frontend Architecture** + **Agentic Systems & AI Workflows** (agentic tasks, authoring agent skills, spec-driven development, AI orchestration & validation loops, MCP) + **Backend & Data** skills explicitly confirmed by the user (**Python, Java (working knowledge), MongoDB, Firebase, Firestore**, alongside React, Next.js, TypeScript, Node.js). Never invent employers or numbers. Do **not** include any "built by an agent swarm" meta-story.
4. `PILLARS`: the 6 broadened pillars from VISION §2 (MFE/system design, agentic systems & AI workflows, full-stack/backend/data, design systems & performance, identity & enterprise security, DX/quality/delivery), with evidence bullets drawn from real projects and verified skills.
5. `CASE_STUDIES`: four of them, `admin-shell-mfe`, `dei-synergy`, `ses-portal` and `toca-ble`. Write problem/architecture/decisions from the existing bullets (rephrase, don't embellish). Ship qualitative `outcomes` with `outcomesPending: true` in Iteration 1 (real metrics will be added in Iteration 2/3 per user decision).
6. `EXPERIENCE` (résumé roles including sub-roles, using canonical résumé dates), `SKILL_GROUPS` (the résumé's competency groups expanded to include user-confirmed backend/data skills — Python, Java (working knowledge), MongoDB, Firebase, Firestore — and agentic skills — agentic tasks, authoring agent skills, spec-driven development, MCP, validation loops), `CERTIFICATIONS_V4` (résumé list plus verified links from current data), `AWARDS`, `EDUCATION`, `PROFILE` (**no `phone` field** — removed completely; `availability` states openness to both full-time roles and consulting/freelance inquiries) and `NAV_SECTIONS`.
7. No inline HTML (`<b>`, `<a>`, `<u>`) in the new data. Plain strings only.
8. `client/public/`: delete the unused `*_1751540223*.js` data copies and `text-highlight.png` (confirm nothing imports them first). Keep one avatar as `kapil-avatar.png`. Delete `kapil-avatar_1751540504716.png` **only after** `sections` confirms the new hero no longer imports it. Moving the avatar to `src/assets` + imagetools is out of scope here (iteration 4).
9. After `sections` posts that the old components are deleted, remove the legacy exports and rename `CERTIFICATIONS_V4` → `CERTIFICATIONS`, coordinating the import rename with `sections` on the board.

**Acceptance C:** build + typecheck pass · every exported constant is typed against `types.ts` · no HTML in strings · no `phone` field or phone number anywhere in `data/` · broadened positioning & user-confirmed skills present with zero invented employers/numbers · no "built by an agent swarm" copy.

#### WP-A: Shell & design system (`shell`, phase 1b)
1. Land **C2** `layout/section.tsx` first. Then the **C3** Blueprint tokens in `index.css` `@theme`: palette for `.dark` (default) and light, `--line`, `--signal`, `--trace`; font families `display` (Space Grotesk), `sans` (Inter) and `mono` (JetBrains Mono); fluid type scale; `@utility` `bg-grid`, `hairline`, `tick-corners`, `eyebrow`; remapped shadcn vars; a global `:focus-visible` ring in `--signal`; a `prefers-reduced-motion` reset.
2. Fonts: self-host via `@fontsource-variable/inter`, `@fontsource-variable/space-grotesk` and `@fontsource-variable/jetbrains-mono` (P2-12). Preload the display woff2.
3. `client/index.html`: final `<title>`, description, canonical, OG/Twitter meta (`og:image` placeholder path, real image in iteration 3), `theme-color`, JSON-LD `Person` (verified facts only, reflecting broadened Principal Frontend Architect / Agentic Systems / Full-Stack positioning; **no phone number**), and an inline no-flash theme script (reads `localStorage.theme` / `prefers-color-scheme` before paint, default **dark**).
4. `layout/site-header.tsx` replaces `navigation.tsx` (delete that file). Sticky and slim, with a "KC" home link (a real `<a>`), section anchors from `NAV_SECTIONS`, active-section highlight (IntersectionObserver hook in `hooks/`), a ⌘K button, the theme toggle, and a mobile menu (shadcn `sheet`, labelled trigger with `aria-expanded`, Esc and focus return). Also `layout/skip-link.tsx` and `layout/site-footer.tsx` ("Built with Vite · React 19 · TS · Tailwind 4", source link, © year).
5. `command-palette.tsx` (cmdk via `components/ui/command`): opens on ⌘K/Ctrl+K and `/` (but not while typing in inputs). Groups: *Navigate* (`NAV_SECTIONS`), *Case studies* (`CASE_STUDIES`, scrolls to `#work-<slug>`), *Actions* (copy email with a toast, download résumé, open LinkedIn, toggle theme, view source).
6. `pages/home.tsx`: compose `SkipLink`, `SiteHeader`, `<main id="main">` with the sections in order (`Hero, Pillars, CaseStudies, Experience, Toolbox, Credentials, Contact`), then `SiteFooter` and `CommandPalette`. Page background is `bg-grid`. Restyle `pages/not-found.tsx` in Blueprint (dark-safe).
7. Theme: keep `contexts/theme-context.tsx`, made SSR-safe (initial state from the `<html>` class set by the inline script, so there's no hydration mismatch). Default dark.
8. Motion setup: a `LazyMotion features={domAnimation}` wrapper in `App.tsx` so sections use `m.*` (keeps the initial bundle small).

**Acceptance A:** build + typecheck + lint pass · prerendered HTML includes the header and all section headings · no phone number in HTML/JSON-LD · no FOUC or hydration warnings on reload in either theme · header usable at 360 px · ⌘K opens/closes by keyboard, is arrow-navigable, closes on Esc and returns focus to the trigger · skip link visible on first Tab · contrast of `fg/bg`, `muted/bg` and `signal/bg` is ≥ AA in both themes (ratios noted in the board message).

#### WP-B: Sections & visuals (`sections`, phase 1b)
Each file default-exports one component, consumes **C1** data and the **C2** `Section`, and uses only **C3** tokens (no hard-coded hex). Motion uses `m.*` + `whileInView`, gated by `useReducedMotion()`. SSR-safe.
1. `sections/hero.tsx` (`id="top"`, full viewport, no `Section` wrapper): name in `font-display` (clamp 3–6 rem), broadened title & tagline from `PROFILE`, location/remote, availability badge, and CTAs *See the work* (→ `#work`), *Résumé* (PDF) and *Contact*, plus a `⌘K` hint. On the right, `diagrams/hero-schematic.tsx`: an inline SVG of "host shell + 3 remotes + design system + API gateway", drawn once with `pathLength` (≤ 1.2 s). It's `aria-hidden`, with a visually hidden caption. Add a dimension-line flourish "|← 14+ years →|" from `PROFILE.yearsExperience`.
2. `sections/pillars.tsx` (`#pillars`): 6 cards from `PILLARS` (lucide icon looked up by name in a small explicit map, title, summary, evidence bullets, and "See case study →" when `caseStudySlug` is set). Grid of 1/2/3 columns with `tick-corners`.
3. `sections/case-studies.tsx` (`#work`): one card per `CASE_STUDIES` item with `id="work-<slug>"`. Layout: *Context → Problem → Architecture → Decisions & trade-offs → Outcome → Stack chips*. When `outcomesPending` is true, show qualitative outcomes with a subtle mono "metrics pending" tag (real metrics arrive in Iteration 2/3) and never fake numbers. Details expand/collapse with an accessible `collapsible`/`accordion`. Collapsed content must stay in the DOM so it's in the prerendered HTML.
4. `sections/experience.tsx` (`#experience`): a vertical timeline (2010 → present) from `EXPERIENCE`. The current role is expanded and the others collapsible. Show sub-roles and link to related case studies.
5. `sections/toolbox.tsx` (`#toolbox`): `SKILL_GROUPS` as labelled blocks, not a tag cloud (covers frontend/architecture, agentic AI workflows, backend & data, security, DevOps/QA, leadership).
6. `sections/credentials.tsx` (`#credentials`): certifications (issuer, date, a verify link only when `url` exists), an awards row, and education.
7. `sections/contact.tsx` (`#contact`): a big statement + explicit availability (`PROFILE.availability`: open to both full-time roles and consulting/freelance inquiries), email (mailto + copy button), LinkedIn, GitHub (if present) and the résumé. **Do not render any phone number.**
8. Delete the obsolete `about.tsx, skills.tsx, certifications.tsx, profiles.tsx, footer.tsx, contact-bar.tsx` **after** `shell` posts that `home.tsx` no longer imports them. Ask `foundation`/`shell` to drop `ui/floating-card` and the `.floating-card`/`.skill-tag` CSS.

**Acceptance B:** build + typecheck + lint pass · each section renders correctly at 360 / 768 / 1280 px with no horizontal scroll · exactly one `h1` (hero), and every section has an `h2` with `aria-labelledby` · every interactive element is reachable by Tab with visible focus · with reduced motion there are no transforms and content is visible immediately · all text content is present in the prerendered HTML · no `dangerouslySetInnerHTML` · no hex colours in TSX · no phone number rendered anywhere.

### Sequencing inside iteration 1

```mermaid
flowchart LR
  subgraph P1a["Phase 1a"]
    F["foundation: WP-0 upgrades, cleanup, prerender, deploy workflow"]
    C1["content: types.ts (C1)"] --> CD["content: full data"]
  end
  F --> A1["shell: section.tsx (C2) + Blueprint tokens (C3)"]
  A1 --> B["sections: build components"]
  C1 --> B
  A1 --> A2["shell: header, palette, html meta, theme"]
  B --> I["shell: wire home.tsx"]
  CD --> I
  A2 --> I
  I --> D["sections: delete old files, then content: drop legacy exports + dup assets"]
  D --> R["review: build, typecheck, lint, a11y, 3 breakpoints, both themes"]
```

### Iteration 1 Definition of Done
- `npm ci && npm run typecheck && npm run lint && npm run build` green on Node 22 on `revamp/v4`. The deploy workflow is present; merging and switching the Pages source is a user action.
- The prerendered home shows all 7 sections in Blueprint style: dark by default, light theme working, no flash.
- ⌘K palette, skip link and mobile menu all work by keyboard alone.
- Reviewer checklist: screenshots at 360/768/1280 in both themes, local mobile Lighthouse numbers, JS/CSS gz sizes and the list of open `[ASK USER]` items, all recorded in `docs/revamp/REVIEW-1.md` (written by the reviewer).

---

## Iteration 2: "Interactive Architecture, v1/v2 Showcase & Performance Budget"

**Goal:** evolve the portfolio from a static Blueprint dossier into an interactive architectural showcase — while cutting the initial JS bundle nearly in half (`155.22 kB` gz → `<= 88 kB` gz, stretching toward `<= 80 kB` gz), making prerendered HTML 100% readable with JS disabled (zero SSR `opacity: 0`), freezing Iteration 1 cleanly behind a header **v1 / v2 Showcase Switcher**, and shipping three signature architect artifacts: the interactive `#systems` **Architecture Lab**, the `#ai` **Agentic Systems & AI Engineering** workflow showcase, and the prerendered `/colophon` **"Under the Hood"** page backed by real build-time bundle stats.

### Locked Iteration 2 user decisions & `REVIEW-1.md` fixes
1. **Header brand subtitle:** replace `REV 4.0 // ARCH` with `PRINCIPAL ARCHITECT`.
2. **Clean footer:** remove tech-stack credits (`Built with Vite · React 19 · …`) from `site-footer.tsx` completely — keep copyright, location, and direct links (Email, LinkedIn, GitHub, Résumé, Back to top). Surface `/colophon` via `⌘K` and a subtle link inside `#systems` Architecture Lab (never in the footer).
3. **v1 / v2 Showcase Switcher (`?v=1` / `?v=2`):** freeze Iteration 1's 7-section home view in `client/src/showcases/v1/*` loaded **only** via `React.lazy` when selected (`0 kB` added to `v2`'s initial JS). `v2` is default and prerendered at `/`. Both editions read from the single shared `client/src/data/*` source of truth.
4. **Bundle & loading upgrades (`REVIEW-1.md` §7):** async-load `LazyMotion` features (`features={() => import(...)}`), `React.lazy`-mount `CommandPalette` and mobile drawer on first open, replace `@radix-ui/react-toast` with a tiny `aria-live="polite"` toast, replace `tailwind-merge` with `clsx` where safe, inject `<link rel="preload" as="font" type="font/woff2" crossorigin>` for Space Grotesk Latin in `scripts/prerender.mjs`, update `client/public/site.webmanifest` (`#0B1220` + broadened positioning), and resolve the 2 `react-refresh` ESLint warnings in `ui/badge.tsx` & `ui/button.tsx`.
5. **Progressive enhancement & hero fold (`REVIEW-1.md` §7):** remove SSR `opacity: 0` inline styles on below-the-fold cards in `v2` so no-JS / pre-hydration content is 100% visible, and tighten `v2` Hero vertical density so primary CTAs sit above the `800px` fold on `1280×800` laptops.

### Shared contracts (fixed up front so all 3 builders work in parallel)

**C1-ext — Navigation & Section IDs** (owned by `sections`, in `client/src/data/types.ts` + `client/src/data/profile.ts` + `client/src/data/index.ts`; lands first in Step 1):

```ts
// client/src/data/types.ts
export type SectionId =
  | 'top' | 'pillars' | 'work' | 'systems' | 'ai'
  | 'experience' | 'toolbox' | 'credentials' | 'contact';

export interface NavSection {
  id: SectionId;
  label: string;
  /** Optional concise header label for tight desktop breakpoints (e.g. "Lab", "AI"). */
  shortLabel?: string;
  /** Zero-padded blueprint index ("01".."09" in v2; "01".."07" in v1). */
  index: string;
  /** Defaults to true; set false to keep link in ⌘K + mobile drawer without crowding 1024px desktop header. */
  showInDesktopNav?: boolean;
}
```
- `NAV_SECTIONS` (v2, 9 items, `01`..`09`): `top` (`showInDesktopNav: false`, brand `KC` links to `#top`), `pillars` (`02`), `work` (`03`, shortLabel `"Work"`), `systems` (`04`, label `"Architecture Lab"`, shortLabel `"Lab"`), `ai` (`05`, label `"Agentic AI"`, shortLabel `"AI"`), `experience` (`06`), `toolbox` (`07`, `showInDesktopNav: false`), `credentials` (`08`, `showInDesktopNav: false`), `contact` (`09`). *(All 9 appear in mobile drawer, `⌘K`, and active-section tracking; desktop bar shows 6 concise links + Showcase Switcher + `⌘K` + ThemeToggle with zero overflow at `1024px` and `1280px`.)*
- `NAV_SECTIONS_V1` (frozen v1, 7 items, `01`..`07`): preserves Iteration 1's 7 sections (`top`, `pillars`, `work`, `experience`, `toolbox`, `credentials`, `contact`) with `top` having `showInDesktopNav: false` so the switcher fits cleanly at `1024px`.

**C4 — Showcase Version Context & URL sync** (owned by `shell`, file `client/src/contexts/showcase-context.tsx`; lands first in Step 1):

```ts
export type ShowcaseVersion = 'v2' | 'v1';
export interface ShowcaseMeta {
  version: ShowcaseVersion;
  shortLabel: string; // "v2" | "v1"
  label: string;      // "v2 · Interactive" | "v1 · Blueprint Dossier"
  description: string;
}
export const SHOWCASE_OPTIONS: readonly ShowcaseMeta[];
export function ShowcaseProvider(props: { children: React.ReactNode }): React.JSX.Element;
export function useShowcase(): {
  version: ShowcaseVersion;
  setVersion: (next: ShowcaseVersion) => void;
};
// SSR-safe: always renders 'v2' during SSR; reads `?v=1`/`?v=2` in useEffect on mount,
// syncs URL via history.pushState/replaceState on change, listens to `popstate`.
// If called while on `/colophon`, navigates to `/?v=1` or `/?v=2`.
```

**C5 — Build-Time Bundle Stats** (owned by `shell`, file `client/src/lib/build-stats.ts`; lands first in Step 1):

```ts
export interface BundleChunkStat {
  name: string;
  kind: 'js' | 'css' | 'font';
  rawBytes: number;
  gzipBytes: number;
  isEntry: boolean;
}
export interface BuildStats {
  generatedAt: string;           // ISO timestamp of build
  initialJsRawBytes: number;
  initialJsGzipBytes: number;
  initialJsBudgetGzipBytes: number; // 88 * 1024 (with 80 * 1024 stretch noted in UI)
  cssRawBytes: number;
  cssGzipBytes: number;
  fontLatinBytes: number;
  chunks: BundleChunkStat[];
  routes: string[];              // from scripts/routes.mjs
  isDevPlaceholder?: boolean;
}
export function readInitialBuildStats(): BuildStats;
export function fetchBuildStats(): Promise<BuildStats>;
```
*Zero-staleness emission mechanism:* a small Vite plugin (`scripts/vite-build-stats.mjs`, wired in `vite.config.ts` on client build `closeBundle`, skipped for `--ssr`) scans `client/dist/assets/` with `node:zlib` `gzipSync` and writes `client/dist/stats.json`. Next, `scripts/prerender.mjs` reads `client/dist/stats.json`, passes `buildStats` into async `render(route, { buildStats })`, and embeds `<script id="__BUILD_STATS__" type="application/json">...</script>` into `colophon/index.html`. On the client, `readInitialBuildStats()` reads `#__BUILD_STATS__` synchronously during hydration (zero mismatch), and `fetchBuildStats()` fetches `/stats.json` on client-side SPA navigation from `/` → `/colophon` (falling back to a clearly marked dev placeholder in `vite dev`).

**C6 — Frozen v1 Showcase Entry** (owned by `sections`, file `client/src/showcases/v1/index.tsx`):
```ts
export interface ShowcaseV1Props {
  onOpenCommandPalette?: (trigger?: HTMLElement | null) => void;
}
export default function ShowcaseV1(props: ShowcaseV1Props): React.JSX.Element;
// Renders frozen Iteration 1 7-section Blueprint Dossier (indices 01..07), reading from shared `@/data`.
```

**C7 — Interactive Architecture Lab** (owned by `lab`, file `client/src/components/lab/architecture-lab.tsx`):
```ts
export default function ArchitectureLab(): React.JSX.Element;
// Wraps content in `<Section id="systems" index="04" eyebrow="ARCHITECTURE LAB" ...>`.
```

**C8 — Agentic Systems & AI Engineering Section** (owned by `sections`, file `client/src/components/sections/agentic-engineering.tsx`):
```ts
export default function AgenticEngineering(): React.JSX.Element;
// Wraps content in `<Section id="ai" index="05" eyebrow="AGENTIC ENGINEERING" ...>`.
```

**C9 — Colophon Visual Content** (owned by `lab`, file `client/src/components/colophon/colophon-content.tsx`):
```ts
export interface ColophonContentProps {
  stats: BuildStats;
}
export default function ColophonContent(props: ColophonContentProps): React.JSX.Element;
```

### Work packages & exclusive file ownership (ZERO overlap)

| Package | Builder | Owns (exclusive write access) |
|---|---|---|
| **WP-2A Platform, Performance & Chrome** | `shell` | `package.json`, `package-lock.json`, `vite.config.ts`, `scripts/**`, `client/public/site.webmanifest`, `client/index.html`, `client/src/main.tsx`, `client/src/entry-server.tsx`, `client/src/App.tsx`, `client/src/index.css`, `client/src/lib/**` (incl. new `build-stats.ts`), `client/src/contexts/**` (incl. new `showcase-context.tsx`), `client/src/hooks/**`, `client/src/components/layout/**`, `client/src/components/command-palette.tsx`, `client/src/components/theme-toggle.tsx`, `client/src/components/ui/**`, `client/src/pages/**` (`home.tsx`, `not-found.tsx`, new `colophon.tsx`) |
| **WP-2B v1 Snapshot, v2 Sections & `#ai`** | `sections` | `client/src/data/**` **EXCEPT** `client/src/data/systems-lab.ts` (`types.ts`, `profile.ts`, `index.ts`, new `agentic.ts`, and existing data modules), **new** `client/src/showcases/v1/**`, `client/src/components/sections/**` (incl. new `agentic-engineering.tsx`, `reveal.tsx`), `client/src/components/diagrams/hero-schematic.tsx` |
| **WP-2C `#systems` Lab & `/colophon` Visuals** | `lab` | **new** `client/src/data/systems-lab.ts`, **new** `client/src/components/lab/**`, **new** `client/src/components/colophon/**` |
| (read-only for builders) | — | `docs/**` (strategist / verifier) |

#### WP-2A: Platform, Performance & Chrome (`shell`)
1. **Step 1 (immediately, ≤ 10 min):** land **C4** (`contexts/showcase-context.tsx`) and **C5** (`lib/build-stats.ts`) and post `@sections @lab [c4-c5-ready]`. Keep moving directly to Step 2.
2. **Bundle trim (`155.22 kB` gz → `<= 88 kB` gz, stretch `<= 80 kB` gz):**
   - `App.tsx`: switch `LazyMotion` to async `features={() => import('framer-motion').then((m) => m.domAnimation)}`. Wire `/colophon` via `React.lazy(() => import('@/pages/colophon'))` wrapped in `<Suspense>`, plus `<ShowcaseProvider>`.
   - `pages/home.tsx`: keep only the lightweight `⌘K` / `/` keydown listener eagerly; `React.lazy`-mount `CommandPalette` only once opened (`hasOpenedCommand`). `React.lazy`-load `ShowcaseV1` only when `version === 'v1'` (`0 kB` in `v2` initial JS). `React.lazy`-load `ArchitectureLab` (`#systems`) wrapped in `<Suspense>`. Compose all 9 `v2` sections in order: `Hero`, `Pillars`, `CaseStudies`, `ArchitectureLab`, `AgenticEngineering`, `Experience`, `Toolbox`, `Credentials`, `Contact`.
   - **Toast replacement:** replace `@radix-ui/react-toast` (`ui/toast.tsx`, `ui/toaster.tsx`, `hooks/use-toast.ts`) with a tiny (~40-line) Blueprint `aria-live="polite"` toast (preserving the `toast({ title, description })` API used by `Contact` and `CommandPalette`), and remove `@radix-ui/react-toast` from `package.json`.
   - **Lazy mobile drawer:** inside `site-header.tsx`, lazy-load the mobile `Sheet` drawer content on first button click (or use a lightweight accessible Blueprint drawer dialog with focus trap + Esc + focus return) so Radix Dialog is not pulled into the initial desktop bundle.
   - **Drop `tailwind-merge`:** audit `cn(...)` call sites in `components/ui/*` and `layout/*`, switch `client/src/lib/utils.ts` to `clsx` directly (resolving any colliding class arguments directly if found), and remove `tailwind-merge` from `package.json`.
   - **ESLint warning cleanup:** fix the 2 pre-existing `react-refresh/only-export-components` warnings in `ui/badge.tsx` and `ui/button.tsx` (e.g. move `badgeVariants`/`buttonVariants` to `badge-variants.ts`/`button-variants.ts` or export cleanly so `npm run lint` reports **0 errors, 0 warnings**).
3. **Header & Showcase Switcher (`layout/site-header.tsx`):**
   - Replace `REV 4.0 // ARCH` subtitle with **`PRINCIPAL ARCHITECT`**.
   - Add an accessible **Showcase Switcher** dropdown (`v2 · Interactive` vs `v1 · Blueprint Dossier`), keyboard-operable (`Enter`/`Space`/`ArrowDown`/`ArrowUp`/`Escape`, `aria-haspopup="menu"`, `aria-expanded`, `role="menu"`/`role="menuitemradio"`, `aria-checked`), synced with `ShowcaseContext` (`?v=2` / `?v=1`), and also available inside the mobile drawer. Keep it lightweight (no eager Radix dropdown dep).
   - Render desktop nav items where `showInDesktopNav !== false` using `shortLabel ?? label`, ensuring zero horizontal overflow at `1024px` and `1280px`; mobile drawer renders all active `NAV_SECTIONS` (9 in `v2`, 7 in `v1`). When on `/colophon`, brand & section anchors route back to `/#<id>`.
4. **Footer cleanup (`layout/site-footer.tsx`):**
   - **Remove** `Built with Vite · React 19 · TypeScript · Tailwind 4` and any tech-stack credits completely.
   - Render clean copyright (`© 2026 Kapil Choudhari`), location (`PROFILE.location`), and direct links: Email (`mailto:`), LinkedIn, GitHub, Résumé PDF, and Back to top.
5. **Command Palette (`command-palette.tsx`):**
   - Update *Navigate* group to use active `v1` vs `v2` nav sections.
   - Add *Showcase* / *Under the Hood* commands: `Open Under the Hood (/colophon)`, `Switch to v2 · Interactive`, `Switch to v1 · Blueprint Dossier`. Preserve focus restoration on `Esc` and `hashchange` auto-expand for case studies.
6. **Async SSR Prerender, Font Preload, Build Stats & Manifest:**
   - `client/src/entry-server.tsx`: switch `render(url, options?)` to async `renderToPipeableStream` (`onAllReady`) so `React.lazy` boundaries (`ArchitectureLab` on `/`, `Colophon` on `/colophon`) prerender cleanly to complete static HTML! Provide `buildStats` via a lightweight SSR context/prop when rendering `/colophon`.
   - `scripts/routes.mjs`: add `"/colophon"` to `ROUTES` (`["/", "/colophon"]`).
   - `vite.config.ts` + `scripts/vite-build-stats.mjs`: small Vite plugin (`closeBundle` on client build only) scanning `client/dist/assets/` via `zlib.gzipSync` (JS entry vs async chunks, CSS, active Latin `.woff2` fonts) and emitting `client/dist/stats.json`.
   - `scripts/prerender.mjs`:
     1. Read `client/dist/stats.json` emitted by the Vite plugin.
     2. Find the hashed `space-grotesk-latin-wght-normal-*.woff2` asset and inject `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/...">` into `<head>`.
     3. Prerender `/` (`index.html`), `/colophon` (`colophon/index.html`, passing `buildStats` + embedding `<script id="__BUILD_STATS__" type="application/json">...</script>`), `404.html`, and updated `sitemap.xml`.
   - `client/src/pages/colophon.tsx`: page shell (SkipLink, SiteHeader, `<main id="main">`, breadcrumb link back to `/`, `<ColophonContent stats={stats} />`, SiteFooter, lazy CommandPalette).
   - `client/public/site.webmanifest`: update `background_color` & `theme_color` to `#0B1220`, update `name`, `short_name`, and `description` to match broadened positioning.
7. **Step 3 (integration):** once `sections` and `lab` post `@shell [ready-to-wire]`, wire `pages/home.tsx` and `pages/colophon.tsx`, run `npm run typecheck && npm run lint && npm run build`, verify initial JS gzip `<= 88 kB` and prerendered HTML for `/` and `/colophon`, and report to `@coordinator`.

**Acceptance 2A:** `npm run typecheck && npm run lint && npm run build` pass with **0 errors and 0 warnings** · initial JS entry chunk `<= 88 kB` gz (report exact kB gz and chunk breakdown) · `client/dist/index.html` and `client/dist/colophon/index.html` both contain full prerendered markup + `<link rel="preload" as="font" ... space-grotesk-latin ...>` · `client/dist/stats.json` exists and matches emitted assets · header shows `PRINCIPAL ARCHITECT`, zero overflow at `360 / 768 / 1024 / 1280` · Showcase Switcher switches `v2 ↔ v1`, syncs `?v=1`/`?v=2`, and `v1` chunk is NOT fetched on `v2` load · footer has ZERO tech-stack credits · `/colophon` reachable via `⌘K` and direct URL · `site.webmanifest` uses `#0B1220`.

#### WP-2B: v1 Frozen Snapshot, v2 Sections & `#ai` (`sections`)
1. **Step 1 (immediately, ≤ 10 min):**
   - Update `client/src/data/types.ts`, `client/src/data/profile.ts`, and `client/src/data/index.ts` for **C1-ext** (`SectionId` adds `'systems' | 'ai'`, `NavSection` adds optional `shortLabel` & `showInDesktopNav`, exports both `NAV_SECTIONS` [v2, `01`..`09`] and `NAV_SECTIONS_V1` [v1, `01`..`07`]).
   - **Before modifying any existing section file**, freeze Iteration 1's 7 sections (`hero.tsx`, `pillars.tsx`, `case-studies.tsx`, `experience.tsx`, `toolbox.tsx`, `credentials.tsx`, `contact.tsx`) + `hero-schematic.tsx` into `client/src/showcases/v1/` with `client/src/showcases/v1/index.tsx` implementing **C6** (`ShowcaseV1`). All `v1` files read from shared `@/data` (no duplicated content data) and keep `v1`'s `01`..`07` indices and original 3-paragraph hero.
   - Post `@shell @lab [v1-and-nav-ready]` and keep going immediately.
2. **Progressive enhancement (`client/src/components/sections/reveal.tsx`):**
   - Build a tiny SSR-safe progressive reveal helper (no SSR `opacity: 0` inline styles!): renders visible (`opacity: 1; transform: none`) in prerendered HTML and when JS is disabled or `prefers-reduced-motion: reduce` is active; enhances smoothly with CSS transitions / `IntersectionObserver` only for elements below the fold after hydration.
   - Replace `m.article initial={{ opacity: 0, y: 10 }}` across all `v2` sections (`pillars`, `case-studies`, `experience`, `toolbox`, `credentials`, `contact`) and ensure `diagrams/hero-schematic.tsx` also emits zero `opacity: 0` inline styles in SSR HTML (SVG is crisp and readable without JS, animates stroke cleanly on client when reduced motion is off).
3. **Tighter `v2` Hero (`client/src/components/sections/hero.tsx`):**
   - Tighten top padding and narrative density (condense to a punchy 1–2 paragraph lead or structured 2-bullet architect summary using verified `PROFILE` copy — zero invented claims) so the primary CTA row (`See the work`, `Download résumé`, `Contact`) sits comfortably **above the `800px` fold** on `1280×800` laptops!
4. **Update `v2` blueprint section indices (`01`..`09`):**
   - `01` Hero, `02` Pillars, `03` Case Studies (`SPEC 03.1`–`03.4`), `06` Experience, `07` Toolbox, `08` Credentials, `09` Contact (leaving `04` for `#systems` and `05` for `#ai`).
5. **New `#ai` Agentic Systems & AI Engineering section (`client/src/data/agentic.ts` + `client/src/components/sections/agentic-engineering.tsx`, Contract C8):**
   - Blueprint Section `05 — AGENTIC ENGINEERING` (`id="ai"`).
   - Interactive 4-stage workflow explorer (keyboard-accessible tabs/buttons with `aria-selected` / `aria-controls` + blueprint flow diagram header):
     1. **Spec-Driven Development** — contracts, boundaries, and acceptance gates written before code generation.
     2. **Custom Agent Skills & Guardrails** — authoring reusable domain skills with scoped file ownership and deterministic rules.
     3. **MCP Server Integrations** — Model Context Protocol connectors giving agents structured access to schemas, docs, and enterprise tools.
     4. **Autonomous Validation Loops** — continuous feedback through TypeScript strict checks, linting, unit/E2E tests (Vitest, Jest, Playwright), and security/RBAC gates.
   - Selecting a stage updates the Blueprint spec panel (Inputs · Mechanism · Guardrails · Enterprise Quality Checks) and highlights the active node in the schematic flow. Keep all 4 stages' core copy in the prerendered DOM (e.g. collapsible/accessible summary or grid cards) so SEO and no-JS visitors read all 4 stages.
   - **Strict truthfulness rule:** grounded strictly in verified skills/résumé/user confirmations — **zero "built by an agent swarm" copy, zero fabricated employers or metrics**.
6. Post `@shell [ready-to-wire]` when `ShowcaseV1`, updated `v2` sections, and `AgenticEngineering` compile cleanly.

**Acceptance 2B:** `npm run typecheck` passes · `client/dist/index.html` has **0** `opacity:0` inline styles on section cards · `v2` Hero CTAs sit completely `< 800px` on `1280×800` viewport · `ShowcaseV1` renders frozen Iteration 1 7-section layout with indices `01`..`07` · `v2` sections have aligned indices `01`..`09` · `#ai` section is keyboard-operable, responsive at `360 / 768 / 1280`, zero hex colors, zero `dangerouslySetInnerHTML`, zero swarm copy, zero fabricated facts.

#### WP-2C: `#systems` Architecture Lab & `/colophon` Visuals (`lab`)
1. **Architecture Lab data (`client/src/data/systems-lab.ts`):**
   - Strictly grounded in verified architecture from `VISION.md` §1 (Admin Shell MFE, BDR/NBA/Rules Engine remotes, Custom Design System / Token Package, API Gateway / MuleSoft / GraphQL-REST, MSAL Auth & RBAC Broker, and Agentic Validation Pipeline). Zero invented metrics or clients.
   - Each node defines: `id`, `code` (`N-01`..), `label`, `layer` (`host | remote | shared | platform | governance`), `summary`, `contract` (interface/boundary), `sharedDeps` (singletons & versioning strategy), `authPolicy` (MSAL silent refresh / RBAC scope), `failureMode` (what happens if this node degrades/fails — ErrorBoundary fallback, remote isolation, degraded state), and `affectedNodeIds` (blast radius when failure simulation is toggled on).
2. **Interactive `#systems` Architecture Lab (`client/src/components/lab/**`, Contract C7):**
   - `architecture-lab.tsx`: wraps in `<Section id="systems" index="04" eyebrow="ARCHITECTURE LAB" title="Interactive System Topology" ...>`. Includes a view toggle (**Interactive Canvas** vs **Accessible Spec Table**, with the spec table also always present/discoverable in prerendered HTML for no-JS & screen readers), plus a subtle Blueprint link to `/colophon` (`Inspect this site's architecture & bundle stats → /colophon`).
   - `topology-canvas.tsx`: crisp Blueprint SVG topology (MFE Host Shell, 3 Remotes [BDR, NBA, Rules Engine], Shared Design System, MSAL Auth Broker, API Gateway, Validation Pipeline). Every node is a real focusable interactive element (`<button>` overlay or keyboard-focusable SVG group with `role="button"`, `tabIndex={0}`, `aria-pressed`, arrow-key / Tab navigation, visible `--signal` focus ring). Active node highlights in `--signal` amber; connected data/contract edges highlight in `--trace` cyan (subtle dash animation only when `prefers-reduced-motion` is off; zero SSR `opacity: 0`).
   - `node-inspector.tsx`: live Blueprint inspector panel showing the selected node's Contract, Shared Dependencies, Auth & RBAC Boundary, and Failure Isolation policy — plus an interactive **"Simulate Remote Failure"** switch (available on remote/service nodes) that turns the failed node `--warn` red, dims only the isolated boundary, and proves host shell + sibling remotes stay `OK` (with an `aria-live="polite"` status announcement!).
   - `topology-table.tsx`: semantic `<table>` (`<caption>`, `<th scope="col">`) listing every node's boundary, contract, auth policy, and failure mode — fully readable at `360px` (responsive scroll wrapper or stacked cards) and always present in prerendered HTML.
3. **`/colophon` ("Under the Hood") Visual Panels (`client/src/components/colophon/**`, Contract C9):**
   - `colophon-content.tsx`: receives `{ stats: BuildStats }` (Contract C5) and renders three Blueprint specification plates:
     1. **`site-architecture-diagram.tsx`:** Blueprint SVG mapping how `kapilrc.github.io` is engineered (Typed Content Layer → React 19 + Tailwind 4 Blueprint Tokens → Vite 8 Client + SSR Build → Lazy Chunks [`v1`, `#systems`, `⌘K`, `/colophon`] → Async Prerender + `stats.json` → GitHub Actions → GitHub Pages). Zero "built by an agent swarm" copy!
     2. **`token-specimen.tsx`:** live Blueprint token specimen sheet rendering real swatches backed by CSS vars (`--background`, `--card`, `--line`, `--foreground`, `--muted-foreground`, `--signal`, `--trace`, `--ok`, `--warn`), fluid typography ramp (`Space Grotesk`, `Inter`, `JetBrains Mono`), and Blueprint primitives (`hairline`, `tick-corners`, `eyebrow`, `bg-grid`) — updates instantaneously when toggling Dark / Light themes.
     3. **`bundle-stats-panel.tsx`:** displays real `BuildStats` from `C5` — initial JS raw & gzip vs `88 kB` gz budget meter, CSS raw & gzip, active Latin font payload, per-chunk table distinguishing `ENTRY` vs `LAZY` chunks, prerendered routes list, and build timestamp.
4. Post `@shell [ready-to-wire]` when all `lab` and `colophon` components compile cleanly.

**Acceptance 2C:** `npm run typecheck` passes · `#systems` lab nodes selectable via mouse AND keyboard (`Tab` / `Enter` / `Space`), failure-isolation simulation visibly isolates blast radius and announces via `aria-live`, accessible spec table present in prerendered HTML · `/colophon` renders site architecture diagram, live theme-reactive token sheet, and exact build-time `BuildStats` · responsive at `360 / 768 / 1280` with zero horizontal overflow · zero hard-coded hex colors in TSX · zero SSR `opacity: 0` · zero `dangerouslySetInnerHTML` · zero swarm copy or invented claims.

### Sequencing inside Iteration 2

```mermaid
flowchart LR
  S1["shell Step 1: C4 showcase-context + C5 build-stats"] --> S2["shell Step 2: perf trims, header switcher, clean footer, async prerender, colophon shell"]
  S1 --> L["lab: systems-lab.ts + #systems lab + /colophon visuals"]
  B1["sections Step 1: C1-ext nav/types + freeze showcases/v1"] --> B2["sections Step 2: progressive Reveal, tight v2 Hero, 01..09 indices, #ai section"]
  B1 --> S2
  B1 --> L
  B2 --> W["shell Step 3: wire home.tsx + colophon.tsx, build + verify budget"]
  L --> W
  S2 --> W
  W --> V["verifier: REVIEW-2.md (360/768/1024/1280, v1 & v2, /colophon, no-JS, reduced-motion, bundle gate)"]
```

### Iteration 2 Definition of Done (for `verifier` → `docs/revamp/REVIEW-2.md`)
- `npm run typecheck && npm run lint && npm run build` pass with **0 errors and 0 warnings**.
- **Bundle gate:** initial `v2` JS entry chunk `<= 88 kB` gz (down from `155.22 kB` gz; report exact chunk table); switching to `v1` fetches a separate lazy chunk (verified in DevTools/CDP network log — `v1` chunk NOT requested on `v2` load).
- **Prerender & no-JS gate:** `client/dist/index.html` and `client/dist/colophon/index.html` both contain full prerendered HTML, `<link rel="preload" as="font" ... space-grotesk-latin ...>`, and **0** SSR `opacity: 0` inline styles on section cards; `client/dist/stats.json` and `sitemap.xml` (including `/colophon`) emitted.
- **Chrome live checks (dark + light, `360 / 768 / 1024 / 1280`):**
  - 0 console errors, 0 React hydration warnings, 0 failed requests, 0 horizontal overflow at every breakpoint.
  - Header shows `PRINCIPAL ARCHITECT`; footer has zero tech-stack credits.
  - `v2` Hero primary CTAs sit above the `800px` fold on `1280×800`.
  - Showcase Switcher toggles `v2 ↔ v1`, syncs `?v=1`/`?v=2`, and reloads cleanly on `/?v=1`.
  - `#systems` Architecture Lab: keyboard-navigable nodes, inspector updates, failure-isolation toggle works + announces, accessible text table present, subtle `/colophon` link works.
  - `#ai` Agentic Systems section: interactive 4-stage workflow works by keyboard & click, zero swarm copy.
  - `/colophon` route: renders diagram, live theme-reactive token swatches, and real bundle stats matching `client/dist/stats.json`.
  - Screenshots saved under `docs/revamp/screenshots/iter-2/` and full report written to `docs/revamp/REVIEW-2.md`.

## Iteration 3: Case-study deep dives & SEO (coarse)
- `/work/:slug` routes (prerendered) with the full narrative, an auth-flow sequence diagram (MSAL silent refresh + RBAC) and ADR-style decision records.
- Per-route meta injected at prerender, a real OG image (1200×630, static or generated at build), and an updated sitemap.
- Fill in real case-study metrics from the user and clear `outcomesPending`.

## Iteration 4: Quality gates & performance (coarse)
- Playwright smoke tests + `@axe-core/playwright`, Lighthouse CI budget (perf ≥ 95, a11y 100, SEO 100), JS budget (≤ 80 KB gz on the initial route) enforced in CI.
- Image pipeline (`vite-imagetools` → AVIF/WebP, avatar ≤ 20 KB, explicit dimensions), font subsetting, `manualChunks`.

## Iteration 5: Delight & polish (coarse)
- Token playground (switch accent/radius live), a keyboard shortcuts overlay (`?`), a print stylesheet ("print résumé" from the site), micro-interactions, husky + lint-staged.

## Iteration 6: Launch (coarse)
- Merge `revamp/v4` into `master`, switch Pages to "GitHub Actions", run post-launch Lighthouse, optionally add privacy-friendly analytics **[ASK USER]**.

---

## Locked user decisions (Iteration 0 & Iteration 2)
1. **Positioning & skills (It. 0):** Broadened beyond "frontend architect" only — highlights **Principal Frontend Architecture** + **Agentic Systems & AI Workflows** (agentic tasks, authoring agent skills, spec-driven development, AI orchestration/validation loops, MCP) + user-confirmed **Backend & Data** skills (**Python, Java [working knowledge], MongoDB, Firebase, Firestore**, alongside React, Next.js, TypeScript, Node.js). Zero invented employers/numbers.
2. **Contact & privacy (It. 0):** Open to **both full-time roles and consulting/freelance inquiries**. **Public phone number removed completely** (omitted from `Profile`, `PROFILE`, UI, and JSON-LD).
3. **Case-study metrics (It. 0):** Ship qualitative outcomes in Iteration 1–2 (`outcomesPending: true`); user will supply real metrics in Iteration 2/3.
4. **"Built by an agent swarm" story (It. 0):** **No** — removed. AI pillar and `#ai` section focus on general agentic engineering, custom agent skills, spec-driven development, MCP, and validation loops.
5. **Dates & deploy (It. 0):** **Résumé PDF dates are canonical**; auto-deploy branch is **`master`**.
6. **Header & Footer polish (It. 2):** Brand subtitle changed from `REV 4.0 // ARCH` → **`PRINCIPAL ARCHITECT`**. Tech-stack credits removed from `site-footer.tsx`; `/colophon` surfaced via `⌘K` and inside `#systems` Architecture Lab.
7. **v1 / v2 Showcase Switcher (It. 2):** Header dropdown compares frozen Iteration 1 (`v1 · Blueprint Dossier`, lazy-loaded with `0 kB` cost on `v2`) vs Iteration 2 (`v2 · Interactive`, default prerendered at `/`), synced via `?v=1`/`?v=2` and sharing the single `client/src/data/*` source of truth.

*Deferred for later iterations:* real case-study metrics & cert metadata (`REVIEW-1.md` §6), optional privacy-friendly analytics (Iteration 6).
