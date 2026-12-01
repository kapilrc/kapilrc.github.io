# kapilrc.github.io — v4 Revamp Roadmap

> Companion to [VISION.md](./VISION.md) (product) and [TECH_AUDIT.md](./TECH_AUDIT.md) (technical baseline). We plan **recursively**: plan iteration N → build → review → refine VISION/ROADMAP → plan N+1. Only iteration 1 is detailed; later iterations are coarse on purpose and get re-planned after each review.

Global rules for every iteration
- `npm run build` and the typecheck script (`npm run check`, renamed `typecheck` in WP-0 with `check` kept as an alias) pass **at every merge point**, not just at the end.
- No invented facts. Copy that needs numbers ships with qualitative text and an `// [ASK USER]` comment in data.
- Mobile-first (360 px → 1440 px), keyboard navigable, visible focus, AA contrast in both themes, `prefers-reduced-motion` honoured.
- **SSR-safe code** (pages are prerendered): no `window`/`document`/`localStorage`/`matchMedia` at module scope or during render. Use them only in effects or event handlers.
- Each builder edits **only the files it owns**. If you need a change in someone else's file, post on the board to its owner.

**Target stack (decided, from TECH_AUDIT §3):** Node 22 · Vite latest · React 19 · Tailwind 4 (CSS-first `@theme`, `@tailwindcss/vite`) · minimal shadcn/ui (only the components we use) · wouter (kept because `/colophon` and `/work/:slug` are coming) · build-time prerender to static HTML + `404.html` · framer-motion via `LazyMotion` + `m` (kept, as the motion language depends on it) · cmdk · lucide-react · ESLint 9 (typescript-eslint, react-hooks, jsx-a11y) + Prettier · GitHub Actions → `actions/deploy-pages`.

---

## Iteration 1: "Foundation + Blueprint home"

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

## Iteration 2: "Show, don't tell" (coarse)
- **Architecture lab** at `#systems`: an interactive MFE host/remotes diagram (SVG + framer-motion). Clicking a node opens a side panel covering the contract, shared deps, auth and failure isolation. Keyboard operable, with a text-alternative table. Lazy-loaded.
- **`/colophon`, the site as a case study:** an architecture diagram of this site, a live token sheet, build-time bundle stats (a small Vite plugin emits `stats.json`, which is imported at build) and Lighthouse scores (recorded values with a date, or CI JSON). Add the route to `scripts/routes.mjs` for prerendering.
- **Agentic systems & AI engineering** section at `#ai`: general agentic engineering showcase — agentic tasks, authoring custom agent skills, spec-driven development, MCP integrations, and autonomous validation loops. (No "built by an agent swarm" meta-story — ruled out by user.)
- Integrate real case-study metrics if supplied by the user (otherwise Iteration 3).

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

## Locked user decisions (Iteration 0)
1. **Positioning & skills:** Broadened beyond "frontend architect" only — highlights **Principal Frontend Architecture** + **Agentic Systems & AI Workflows** (agentic tasks, authoring agent skills, spec-driven development, AI orchestration/validation loops, MCP) + user-confirmed **Backend & Data** skills (**Python, Java [working knowledge], MongoDB, Firebase, Firestore**, alongside React, Next.js, TypeScript, Node.js). Zero invented employers/numbers.
2. **Contact & privacy:** Open to **both full-time roles and consulting/freelance inquiries**. **Public phone number removed completely** (omitted from `Profile`, `PROFILE`, UI, and JSON-LD).
3. **Case-study metrics:** Ship qualitative outcomes in Iteration 1 (`outcomesPending: true`); user will supply real metrics in Iteration 2/3.
4. **"Built by an agent swarm" story:** **No** — removed. AI pillar and Iteration 2 `#ai` section focus on general agentic engineering, custom agent skills, spec-driven development, MCP, and validation loops.
5. **Dates & deploy:** **Résumé PDF dates are canonical**; auto-deploy branch is **`master`**.

*Deferred for later iterations:* real case-study metrics (Iteration 2/3), optional privacy-friendly analytics (Iteration 6).
