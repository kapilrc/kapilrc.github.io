# kapilrc.github.io — v4 Revamp Vision

> Status: iteration 1 complete; iteration 2 planned (recursive update after `REVIEW-1.md` + user decisions). Owner: strategist. Source of truth for *why* and *what*; see [ROADMAP.md](./ROADMAP.md) for *when* and *who*.
> Rule: **never invent employers, numbers, clients or claims.** Everything below is sourced from `client/src/data/index.ts`, the resume PDF (`client/public/Kapil_Choudhari_TechArch_JS_React_Node.pdf`), or explicit user confirmations. Remaining items awaiting user input are tagged **[ASK USER]**.

---

## 1. Verified facts (content inventory)

**Identity** — Kapil Choudhari · *Principal Frontend Architect · Agentic Systems & AI Workflows · Full-Stack Engineering* · Pune, India (remote) · kapilrc@gmail.com · linkedin.com/in/kapilchoudhari · 14+ years. *(No public phone number — removed per user preference.)*

**Experience (canonical dates from resume PDF — confirmed by user)**

| Company | Role | Dates (resume) | Evidence we can turn into case studies |
|---|---|---|---|
| Tech Mahindra (BORN XDS) | Principal Frontend Architect (Technical Architect); Senior Technical Lead Jul 2021–Dec 2023 | Jul 2021 – Present | **Admin Shell / BDR / NBA / Rules Engine** (Dec 2023–present): MFE host with Vite + Webpack Module Federation, dynamic remote loading, style encapsulation, MSAL replacing Okta (silent refresh, RBAC), custom design system, CI/CD, Vitest/RTL/Cypress, TDD. **DEI Synergy** (Jan 2022–Nov 2023): Next.js boilerplate, NextAuth (Google/Facebook/JWT), i18n, RHF + Yup/Zod, payments, Redux slices per module, **Headless-CMS-driven component mapping**, React Query prefetching, GitLab CI. **SES** unified customer portal (Jul 2021–Dec 2022): Next.js, React Query, Redux, MUI, MSAL protected routes, MuleSoft APIs, led team of 6–10. Also: RFP discovery & estimation, CI/CD on Azure & AWS, architecture standards across teams, performance engineering (bundle, rendering strategy, API patterns), mentored 10+ engineers. |
| Bruviti (formerly K2 Technosoft) | Technical Lead (Front End Developer Jan 2017–Mar 2018) | Jan 2017 – Jul 2021 | **Toca** admin panel (React) + mobile app: BLE integration with Touch Trainer devices, SVG stats dial widgets, social sharing, Firebase push/analytics/crashlytics, React Native migration. |
| Mobisoft Infotech | Full Stack Developer | Aug 2015 – Jan 2017 | Alumni Hostel app, Illuminks Eat app (RequireJS, Handlebars, Google Maps, social login). |
| iGATE (Capgemini) | UI Tech Lead / Sr. Software Engineer | Jun 2012 – Aug 2015 | StoneRiver PowerSuite **Flash → HTML5** migration, GE Healthcare Olympus (AngularJS, PT/RU i18n), EMC Store (Hybris). |
| Corporate Bridge Academy (EduCBA) | Web/PHP Application Developer | Dec 2010 – Jun 2012 | E-learning module, PSD→HTML, PHP. |

**Education** — B.E. Computer Science, Datta Meghe College of Engineering, Mumbai.
**Certifications (resume)** — Claude Code (Agentic coding), MS AI-900, Google AI White Belt, Cloud Computing Fundamentals, edX: Node.js & React Cloud Applications, TypeScript with Modern React, Complete React Developer (Redux, Hooks, GraphQL), React Query (Codedamn). Site also lists TechM internal: GitHub Copilot, Emerging Leaders, Security Delivery Management; Eduonix Neo4J; Udemy full-stack JS.
**Awards** — Employee of the Year, Grand Salute Award, Star Awards, Team of the Quarter, Employee of the Month, Pat on Back.
**Skill pillars (resume + user-confirmed backend/data & agentic skills)** — Architectural orchestration (monorepos, MFE, SSR/SPA, performance) · Agentic systems & AI workflows (agentic tasks, authoring custom agent skills, spec-driven development, MCP server integrations, AI orchestration & autonomous validation loops) · Frontend & full-stack (React, Next.js, TypeScript, JavaScript ES6+, Redux Toolkit, React Query, GraphQL/REST API gateways, Node.js, Prisma) · Backend & data (Node.js, Python, Java [working knowledge], MongoDB, Firebase, Firestore) · Enterprise security & identity (MSAL, Okta, NextAuth, OAuth/OIDC, JWT, RBAC) · Continuous quality & DevOps (Azure/AWS CI/CD, Docker, SonarQube, Vitest, Jest, Cypress, Playwright, Husky, TDD) · Leadership (governance, mentoring, Agile scaling, DX).

**Case-study outcomes** — No quantified metrics exist in the sources yet (beyond "10+ engineers", "team of 6/10", "14+ years"). Decision (confirmed): ship qualitative outcomes in Iteration 1 (`outcomesPending: true`); user will supply real metrics in Iteration 2/3.

---

## 2. Positioning

**One-liner:** *"I architect scalable frontend platforms, full-stack systems, and agentic AI workflows that help teams ship faster with enterprise discipline."*

Kapil is not limited to "frontend architect" only: his positioning spans **Principal Frontend Architecture** (micro-frontends, design systems, performance, identity/security), **Agentic Systems & AI Workflows** (agentic tasks, authoring agent skills, spec-driven development, MCP, validation loops), and **Full-Stack / Backend & Data** engineering (Node.js, Python, Java working knowledge, MongoDB, Firebase, Firestore).

The current site is a résumé rendered as cards. v4 must **demonstrate** instead of **list**: every claim pairs with an artifact a visitor can inspect.

### What Kapil architects — the six pillars (each maps to real evidence)

| Pillar | What visitors see on the site | Evidence |
|---|---|---|
| **System design & micro-frontends** | Interactive host/remote diagram: click a remote → see contract, auth, shared deps, failure isolation | Admin Shell MFE (Vite/Webpack Module Federation, dynamic remotes, style encapsulation) |
| **Agentic systems & AI workflows** | Breakdown of agentic tasks, authoring custom agent skills, spec-driven development, MCP integrations & autonomous validation loops | Resume summary, Claude Code / MS AI-900 / Google AI certs, user-confirmed workflow practice |
| **Full-stack, backend & data** | Architecture showing frontend + API gateways + backend/data layers | Node.js, Python, Java (working knowledge), MongoDB, Firebase, Firestore, GraphQL/REST (Toca Firebase, DEI/SES API integrations, full-stack MERN/Next.js) |
| **Design systems & performance** | The site's own token system rendered live + "How this site is built" panel with build-time bundle sizes & Lighthouse scores | Custom design system @ Admin Shell; bundle/rendering optimisation; React Query prefetch (DEI); this site |
| **Identity & enterprise security** | Annotated sequence diagram of MSAL silent-refresh + RBAC route guarding | Okta→MSAL migration; SES protected routes; NextAuth & JWT (DEI) |
| **DX, quality & delivery** | Pipeline diagram (lint → typecheck → test → build → deploy), standards, TDD | CI/CD Azure/AWS/GitLab, Docker, SonarQube, Husky, Vitest, Jest, Cypress, Playwright |

Plus a cross-cutting **Leadership** strip: RFP discovery & estimation, mentoring 10+ engineers, technical governance, awards.

## 3. Target audience & what each needs in < 30 s

1. **Hiring managers / recruiters** — title, years, location/remote, full-stack + frontend + AI breadth, résumé download, contact. → Hero + sticky "Download résumé" + ⌘K.
2. **CTOs / Engineering directors** — proof of architectural judgement across platforms, AI workflows & leadership. → Pillars, case studies (problem → architecture → outcome), decision records.
3. **Prospective clients / consulting** — what he can architect for *them* and how to engage. → Clear **Full-time & Consulting / Freelance** availability CTA in Contact (confirmed by user).
4. **Engineers (peers)** — craft. → Colophon, source link, a11y/perf numbers, keyboard-first UX.

## 4. Visual direction — "Blueprint"

One bold direction: **the site looks like an architect's working drawing** — precise, technical, calm, with a single hot accent. It is distinctive (not another purple-gradient glassmorphism dev portfolio) and is *on-message*: architecture.

- **Canvas**: dark default — deep ink navy `#0B1220` with a faint 24 px blueprint grid (CSS background, 4–6 % opacity) and hairline 1 px rules. Light theme = "drafting paper": `#F6F4EE` warm paper, grid in `#1E3A5F` at 6 %.
- **Palette (tokens, HSL in CSS vars)**
  - `--ink` 222 47% 9% (dark bg) / `--paper` 45 27% 95% (light bg)
  - `--line` 215 30% 22% (dark) / 215 25% 82% (light) — rules, borders, grid
  - `--fg` 210 20% 92% / 222 40% 12%; `--muted-fg` 215 15% 62% / 215 15% 40%
  - `--signal` **amber 38 95% 55%** — the one hot accent: CTAs, active node, focus ring
  - `--trace` **cyan 190 80% 55%** — diagram edges, links, data-flow animation
  - `--ok` 150 60% 45%, `--warn` 0 75% 60% for stats/status only
  - All text pairs must meet **WCAG AA** (≥ 4.5:1 body, ≥ 3:1 large/UI).
- **Type**
  - Display: **Space Grotesk** 600/700 (tight tracking, large sizes, fluid `clamp()` scale)
  - Body: **Inter** 400/500 (already loaded)
  - Labels / annotations / stats / ⌘K: **JetBrains Mono** 400/500, uppercase eyebrows with letter-spacing — reads like drawing annotations ("FIG. 02 — HOST / REMOTES")
  - Self-host via `@fontsource` or a single Google Fonts request with `display=swap`; preload display font.
- **Shapes & components**: square-ish corners (radius 4–6 px), 1 px outlines over shadows, dimension-line dividers (`|←— 14+ yrs —→|`), numbered figure captions, corner tick marks on cards.
- **Motion (framer-motion, purposeful only)**
  - Diagrams *draw themselves* (SVG `pathLength` 0→1) when scrolled into view; data "packets" travel along `--trace` edges on hover.
  - Section reveals: 8–12 px translate + fade, 200–350 ms, `ease-out`; stagger ≤ 60 ms.
  - Hero: a schematic of a host shell + remotes assembling once (≤ 1.2 s), then idle.
  - **`prefers-reduced-motion` → no transforms, instant states.** No scroll-jacking, no parallax on body text.
- **Tone of copy**: first person, concrete, short sentences; architecture vocabulary ("contract", "boundary", "trade-off").

## 5. Information architecture

Single long page (deep-linkable `#anchors`) + a few routes (wouter is installed). Routes are **prerendered to static HTML at build** (SEO, no-JS content) with a `404.html`, so GitHub Pages serves them directly.

```
/                      Home (v2 Interactive default, prerendered; ?v=1 switches to frozen Iteration 1 Blueprint Dossier)
  #top        Hero — name, positioning line, role/location, availability, above-the-fold CTAs (Case studies · Résumé · Contact), animated schematic
  #pillars    What Kapil architects — 6 pillar cards (MFE/systems, agentic AI, full-stack/backend/data, design systems/perf, security/identity, DX/delivery), each linking to proof
  #work       Case studies (4): Admin Shell MFE · DEI Synergy (CMS-driven UI) · SES portal (MSAL) · Toca (BLE + mobile + Firebase)
              card = Context → Problem → Architecture → Decisions/trade-offs → Outcome (qualitative in It. 1–2; metrics in It. 2/3) → Stack
  #systems    Interactive Architecture Lab (lazy-loaded, Iteration 2) — clickable MFE Host/Remotes + Design System + API Gateway + MSAL Auth + Agentic Pipeline canvas, inspectable side panel (contracts, shared deps, MSAL RBAC, failure-isolation blast-radius simulation), keyboard nav, accessible text-table fallback, and link to /colophon
  #ai         Agentic Systems & AI Engineering (Iteration 2) — interactive workflow showcase covering spec-driven development, authoring custom agent skills, MCP server integration, and autonomous validation loops (strictly real practice; no "built by a swarm" meta-story)
  #experience Timeline 2010 → now (condensed, expandable per role; resume PDF dates canonical)
  #toolbox    Skills matrix grouped across frontend/architecture, agentic AI workflows, backend & data (Python, Java working knowledge, MongoDB, Firebase, Firestore, Node), security, DevOps/QA, and leadership (not a tag cloud)
  #credentials Certifications · Awards · Education
  #contact    Email, LinkedIn, GitHub, résumé, availability (open to full-time roles & consulting/freelance; no public phone number)
/work/:slug            Case-study deep dive (iteration 3+)
/colophon              "Under the Hood" (prerendered, Iteration 2) — site architecture diagram, live Blueprint token specimen sheet (dark & light), and real build-time bundle stats (raw & gzip JS/CSS/font breakdown)
*                      404 in Blueprint style
```

**Global UI**:
- Sticky slim header: `KC` brand mark + `PRINCIPAL ARCHITECT` subtitle, concise primary section links, accessible **Showcase Switcher** dropdown (`v2 · Interactive` vs `v1 · Blueprint Dossier`, synced with `?v=2` / `?v=1`), `⌘K` button, theme toggle, and mobile drawer (`Sheet`).
- **Command palette** (lazy-mounted `cmdk` on first open): jump to section (reflecting active `v1`/`v2` sections), open case study, switch showcase (`v1`/`v2`), open `/colophon` ("Under the Hood"), copy email, download résumé, open LinkedIn/GitHub, toggle theme.
- Skip-to-content link.
- **Clean footer**: copyright, location, and direct links (Email, LinkedIn, GitHub, Résumé, Back to top) — **no tech-stack credits in the footer** (`/colophon` is surfaced via `⌘K` and inside `#systems` Architecture Lab).

## 6. Hygiene found during audit (to fix along the way)

- `client/index.html` loads the **Replit dev banner script** in production — remove. Also `maximum-scale=1` blocks zoom (a11y) — remove.
- Deploy is broken (script points at `dist`, build goes to `client/dist`; CI installs in `client/`). Fix = GitHub Actions `deploy-pages` triggered on `master` (confirmed by user; see TECH_AUDIT.md, ROADMAP WP-0).
- `CERTIFICATIONS`: duplicate `id: 1` ×3, duplicated TechM entry, swapped logos (Udemy/Eduonix), Udemy React cert links to an edX URL.
- `WORK`: Mobisoft "Alumni Hostel" duration says "Jan 2022 – Present" (wrong); site dates differ from resume (Mobisoft Sept 2015–Dec 2016 vs Aug 2015–Jan 2017; iGATE Jul vs Jun 2012). **Resume PDF dates are canonical (confirmed by user).**
- HTML strings with `<b>`/`<a>` inside data → render via `dangerouslySetInnerHTML`; move to structured data.
- Unused: `client/public/*_1751540223*.js` duplicates of data, duplicate avatar PNG, `contact-bar.tsx`, `@tanstack/react-query` provider (no queries), 40+ unused shadcn components (tree-shaken, but noise).
- **Phone number removed (confirmed by user)** — do not include or render a phone number anywhere in data, UI, or structured metadata.

## 7. Success criteria for v4 (whole revamp)

- Lighthouse (mobile) ≥ 95 Performance / 100 Accessibility / 100 Best Practices / 100 SEO.
- Initial JS `<= 88 kB` gzip in Iteration 2 (stretch `<= 80 kB` gzip; down from `155.22 kB` gz in Iteration 1, with React 19 runtime floor at ~66 kB gz — see `REVIEW-1.md` §5); LCP < 2.0 s on 4G emulation; CLS < 0.05.
- Progressive enhancement: zero SSR `opacity: 0` inline styles on below-the-fold cards (prerendered HTML 100% readable even with JS disabled).
- Fully keyboard navigable; visible focus; AA contrast both themes; reduced-motion honoured.
- A CTO landing cold can name 3 things Kapil architected within 60 s.
- Zero fabricated facts.
