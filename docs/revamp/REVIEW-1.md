# Iteration 1 Verification Report — Foundation + Blueprint Home

- **Branch:** `revamp/v4`
- **Date:** 2026-12-01
- **Verifier:** Independent `verifier` agent
- **Verdict:** **PASS** (all blocking and visual defects surfaced during initial live browser verification were fixed by `@shell` and `@sections` and re-verified green)

---

## 1. Executive Summary

Iteration 1 delivers the upgraded React 19 / Vite 8 / Tailwind CSS 4 / static-prerender foundation and the complete **Blueprint** home page across all 7 sections (`Hero`, `Pillars`, `Case Studies`, `Experience`, `Toolbox`, `Credentials`, `Contact`), plus the `⌘K` Command Palette, accessible mobile `Sheet` drawer, dark (default) and light ("Drafting paper") themes, and Blueprint `404` page.

During independent live verification in headless Chrome, **5 real defects** (3 blocking, 1 functional, 1 visual + 1 mobile-overflow edge case) were discovered, reported to `@shell` (`#21`) and `@sections` (`#22`, `#25`), fixed (`#23`, `#24`, `#26`), and re-verified cleanly:

| # | Severity | Owner | Issue Found | Fix Verified |
|---|---|---|---|---|
| 1 | Blocker | `@shell` | Horizontal overflow at `768px` (`scrollWidth: 833 > innerWidth: 768`) in both themes; header desktop nav clipped `Jump ⌘K` and pushed `ThemeToggle` off-screen | Moved desktop nav / mobile Sheet breakpoint from `md:` to `lg:` with `whitespace-nowrap` (`scrollWidth: 760 <= 768`) |
| 2 | Blocker | `@shell` | `CommandPalette` (`⌘K` / `/`) dropped focus to `BODY` on `Esc` because `CommandDialog` lacked a `<DialogTrigger>` | Added `onCloseAutoFocus` focus restoration in `command.tsx` / `command-palette.tsx` / `home.tsx` (verified for both click-trigger and `/` keyboard trigger) |
| 3 | Blocker | `@sections` | `prefers-reduced-motion: reduce` left 15 below-the-fold cards permanently stuck at `opacity: 0; transform: translateY(10px)` and 9 hero SVG paths at `opacity: 0.2` due to SSR baking `initial` styles before `useReducedMotion()` flipped on mount | Explicit `animate={{ opacity: 1, y: 0 }}` / `animate={{ pathLength: 1, opacity: 1 }}` with `duration: 0` when `prefersReduced` is `true`, plus `<MotionConfig reducedMotion="user">` in `App.tsx` (verified `0/56` hidden, `0/56` transformed, `0/9` hidden paths) |
| 4 | Bug | `@shell` | Selecting a collapsed Case Study from `⌘K` scrolled to `#work-<slug>` via `history.replaceState` without dispatching `hashchange`, leaving the card collapsed | Dispatched `HashChangeEvent('hashchange')` after `replaceState` (verified `DEI Synergy` auto-expands to `aria-expanded="true"`) |
| 5 | Bug + Visual | `@sections` | Section blueprint indices were off-by-one vs `NAV_SECTIONS` (`00`..`06` vs `01`..`07`), `REMOTE A` sublabel touched its SVG border in `hero-schematic.tsx`, and the long résumé PDF filename caused an 8px overflow at `360px` (`scrollWidth: 360 > clientWidth: 352`) | Aligned indices (`01`..`07` + `SPEC 03.x`), widened SVG remote columns & `N-04` with crisp junction dots, and added `break-all` to résumé filename in `contact.tsx` (`scrollWidth: 352 === clientWidth: 352`) |

---

## 2. Acceptance Criteria Matrix

### WP-0: Foundation & Cleanup

| Criterion | Status | Evidence |
|---|---|---|
| `npm run typecheck && npm run lint && npm run build` pass | **PASS** | `tsc --noEmit`: 0 errors; `eslint .`: 0 errors (2 pre-existing `react-refresh/only-export-components` warnings in `ui/badge.tsx` and `ui/button.tsx`); `vite build` + SSR + prerender succeeded in ~206 ms. Note: local environment runs Node `v26.13.0` (`>=22` per `.nvmrc` = `22` and `engines.node`). |
| Prerendered `client/dist/index.html`, `404.html`, `sitemap.xml` | **PASS** | `index.html` (~143 KB prerendered), `404.html` (~6.4 KB prerendered Blueprint 404), `sitemap.xml` (valid XML pointing to `https://kapilrc.github.io/`), `robots.txt`, `site.webmanifest`. |
| No Replit script & no `maximum-scale=1` | **PASS** | Verified absent in `client/index.html` and `client/dist/index.html`. |
| Dead deps removed (`drizzle*`, `express`, `passport`, `react-query`) | **PASS** | Confirmed absent in `package.json`. |
| Deploy workflow uses `actions/upload-pages-artifact@v3` + `actions/deploy-pages@v4` on `master` | **PASS** | Verified in `.github/workflows/deploy.yml` (Node 22 via `.nvmrc`, `npm ci → typecheck → lint → build`, PR build-only, push to `master` deploys). |

### WP-C: Content & Assets

| Criterion | Status | Evidence |
|---|---|---|
| All exports typed against `client/src/data/types.ts` (Contract C1) | **PASS** | `PROFILE`, `NAV_SECTIONS`, `PILLARS`, `CASE_STUDIES`, `EXPERIENCE`, `SKILL_GROUPS`, `CERTIFICATIONS`, `AWARDS`, `EDUCATION` all strictly typed; legacy exports removed. |
| Canonical résumé dates & zero fabricated facts/numbers | **PASS** | All 5 employers match `VISION.md` §1 (`Tech Mahindra 2021-07–present`, `Bruviti 2017-01–2021-07`, `Mobisoft 2015-08–2017-01`, `iGATE 2012-06–2015-08`, `Corporate Bridge Academy 2010-12–2012-06`), sub-roles included, Mobisoft bogus date fixed, all 4 case studies ship qualitative outcomes with `outcomesPending: true`. |
| Broadened positioning & confirmed skills present | **PASS** | Includes Principal Frontend Architecture, Agentic Systems & AI Workflows (agentic tasks, custom agent skills, spec-driven dev, MCP, autonomous validation loops), and Backend/Data (`Node.js`, `Python`, `Java (Working Knowledge)`, `MongoDB`, `Firebase`, `Firestore`). |
| Full-time + consulting availability; zero phone number; zero "agent swarm" copy | **PASS** | `PROFILE.availability` states both full-time and consulting/freelance; grep across `client/src/**` and `client/dist/index.html` confirms 0 phone numbers and 0 swarm mentions. |
| Zero inline HTML in data & all public asset links resolve | **PASS** | Zero HTML tags in `client/src/data/*.ts`; all certification logos, `/kapil-avatar.png`, `/Kapil_Choudhari_TechArch_JS_React_Node.pdf`, icons, and manifest exist in `client/public/`. Duplicate avatar `kapil-avatar_1751540504716.png` deleted. |
| Certification hygiene (unique IDs, no duplicate TechM, fixed logos & URLs) | **PASS** | All 11 cert IDs unique, Eduonix/Udemy logos corrected, broken Udemy→edX URL omitted with `[ASK USER]`. |

### WP-A: Shell & Design System

| Criterion | Status | Evidence |
|---|---|---|
| Prerendered HTML contains skip link, header, footer, `1 <h1>`, `6 <h2>`, JSON-LD `Person` | **PASS** | Verified in `client/dist/index.html`: `<header>`, `Skip to main content`, `<main>`, `<footer>`, `<h1>Kapil Choudhari</h1>`, 6 `<h2>` headings matching all sections, valid JSON-LD `Person` (no phone). |
| Zero FOUC & zero React hydration warnings in both dark (default) and light themes | **PASS** | Live headless Chrome verified 0 console errors, 0 console warnings, 0 page errors, 0 failed network requests on fresh dark load and after toggling to light + full page reload (`localStorage.theme = 'light'` persists, `<html class="light">` applied pre-paint). |
| Header usable at `360px`, `768px`, `1024px`, `1280px` | **PASS** | Mobile `Sheet` drawer active `< 1024px` (`360px` & `768px`), full desktop nav `>= 1024px` (`1024px` & `1280px`); zero overflow or clipping at every breakpoint. |
| `⌘K` / `/` keyboard navigation, Esc closes & returns focus | **PASS** | Verified click trigger, `Ctrl+K`, and `/` open dialog with input focus; `ArrowDown` changes selected item; `Esc` closes and restores focus to prior trigger; selecting a Case Study scrolls & auto-expands it. |
| Skip link visible on first `Tab` | **PASS** | First `Tab` focuses `<a href="#main">Skip to main content</a>` with rendered bounding box `202×34 px` at `(12, 12)`. |
| WCAG AA contrast in both themes | **PASS** | Verified in `client/src/index.css` token math (dark `#0B1220`: `fg` 15.6:1, `muted` 7.6:1, `signal` 9.6:1, `trace` 9.5:1; light `#F6F4EE`: `fg` 15.9:1, `muted` 6.6:1, `signal` 5.06:1, `trace` 6.23:1) and visually verified in screenshots. |
| Display font preloaded (`@fontsource-variable/space-grotesk`) | **PARTIAL / NOTE** | Fonts self-hosted and loaded cleanly (`Inter Variable`, `Space Grotesk Variable`, `JetBrains Mono Variable`), but no `<link rel="preload" as="font">` is emitted in `dist/index.html` because Vite hashes `@fontsource` woff2 filenames at build time. Recommended for Iteration 2 prerender injection. |

### WP-B: Sections & Visuals

| Criterion | Status | Evidence |
|---|---|---|
| Zero horizontal overflow at `360`, `768`, `1280` in both themes | **PASS** | `scrollWidth <= clientWidth <= innerWidth` at `360` (`352/352`), `768` (`760/768`), `1024` (`1016/1024`), `1280` (`1272/1280`) in both dark & light themes. |
| Exactly 1 `<h1>`, 6 `<h2>` with `aria-labelledby`, semantic landmarks | **PASS** | Verified in prerendered HTML: `#top` (`hero-title`) + `#pillars`, `#work`, `#experience`, `#toolbox`, `#credentials`, `#contact` each have matching `aria-labelledby`. |
| Collapsed CaseStudy & Experience details stay in prerendered HTML | **PASS** | CSS grid collapse (`grid-rows-[0fr]` + `invisible`) keeps all architecture steps, decisions, trade-offs, outcomes, and prior role highlights in `client/dist/index.html` while keeping hidden links out of Tab order when collapsed. |
| `prefers-reduced-motion: reduce` respected with no transforms & immediate visibility | **PASS** | Emulated `prefers-reduced-motion: reduce` in Chrome: `56/56` section cards at `opacity: 1` and `transform: none`; `9/9` hero schematic SVG paths at `opacity: 1`. |
| Zero `dangerouslySetInnerHTML`, zero hard-coded hex colors in `sections/` & `diagrams/` | **PASS** | Verified via recursive grep across `client/src/`. |
| Interactive expand/collapse & copy-email toast | **PASS** | Case study and experience toggles update `aria-expanded` cleanly; Copy email triggers accessible toast (`Email copied to clipboard — kapilrc@gmail.com`) and button state (`Copied`). |

---

## 3. Live Browser Test & Web Vitals Summary

Tested against `npx vite preview --port 4173 --strictPort` using headless Google Chrome via CDP (server and browser cleanly terminated after run):

- **Console & Hydration (Dark default):** `0` errors, `0` warnings, `0` uncaught exceptions, `0` failed requests.
- **Console & Hydration (Light persisted across reload):** `0` errors, `0` warnings, `0` uncaught exceptions, `0` failed requests.
- **Web Fonts Loaded:** `Inter Variable` (`100 900`), `Space Grotesk Variable` (`300 700`), `JetBrains Mono Variable` (`100 800`) — only the 3 Latin subsets (`~108 kB` total) are downloaded by Chrome on English text.
- **404 Route (`/nonexistent-test-route`):** Renders Blueprint 404 (`ERR 404 — SHEET NOT FOUND`, `Route outside the blueprint`, `Back to Home` link).
- **Local Web Vitals (unthrottled localhost preview):**
  - `FCP`: `72 ms`
  - `LCP`: `72 ms`
  - `CLS`: `0.0088` (well under `< 0.05` target)
- **Lighthouse CLI:** `lighthouse` is not installed locally in the environment (`which lighthouse` not found), so mobile Lighthouse scores were not recorded in this run. Running mobile Lighthouse in CI / locally (throttled 4G) should be added early in Iteration 2/4 once the JS bundle is trimmed toward `<= 80 kB` gz.

---

## 4. Visual Inspection Notes (Screenshots)

All verification screenshots are saved under `docs/revamp/screenshots/iter-1/` and were visually inspected:

- `1280-dark.png` & `1280-light.png`: Both dark Blueprint (`#0B1220`) and light Drafting Paper (`#F6F4EE`) themes look sharp, cohesive, and distinct. The faint 24px blueprint grid, 1px hairlines, corner ticks, amber (`--signal`) accents, and cyan (`--trace`) diagram paths read cleanly with strong contrast. `FIG. 01 — SYSTEM TOPOLOGY` has balanced 3-column remote boxes, clean margins around every label, and crisp junction dots.
  - *Minor UX observation (non-blocking):* At `1280×800`, the 3 hero summary paragraphs push the primary CTA row (`See the work`, `Download résumé`, `Contact`) just below the fold (~820px). Condensing the hero narrative to 1–2 tighter sentences in Iteration 2 would keep the CTAs comfortably above the fold on 13" laptops.
- `1280-dark-full.png` & `1280-light-full.png`: Full-page vertical rhythm is well-paced across all 7 sections (`01`..`07`). Pillar cards (3-col), Case Study spec sheets (`SPEC 03.1`..`03.4`), Experience timeline with vertical rail & active amber node, Toolbox 3-col architectural layers (`L-01`..`L-06`), Credentials 2-col grid + Awards/Education split, Contact availability plate, and slim Footer all align cleanly.
- `768-dark.png` & `768-light.png`: Clean tablet framing after moving the desktop nav breakpoint to `lg:`. Header shows brand, `Jump ⌘K`, theme toggle, and menu button with ample breathing room; all hero CTAs sit cleanly above the fold.
- `360-dark.png` & `360-light.png`: Clean mobile framing with zero horizontal overflow (`scrollWidth: 352 === clientWidth: 352`), readable typography, and no clipped controls.
- `360-sheet-dark.png`: Mobile `Sheet` drawer renders `SHEET INDEX`, close (`X`) button, all 7 numbered sections (`01`..`07`) with active indicator, `Command palette ⌘K`, and full-width amber `Download Résumé (PDF)` CTA.
- `1280-cmdk-dark.png`: Blueprint-styled command dialog with crisp hairline border, focused search input, active row highlight, and mono section indices (`01`..`07`).
- `404-dark.png`: Centered Blueprint card on grid canvas with `tick-corners`, mono error code, and amber `Back to Home` button.

---

## 5. Bundle Breakdown & Diagnosis of the ~155 kB gz JS Bundle

### Production Build Output (`client/dist/`)

| Asset | Raw Size | Gzip Size | Notes |
|---|---|---|---|
| `assets/index-*.js` | **498.74 kB** | **155.22 kB** | Single entry chunk (target: `<= 80 kB` gz) |
| `assets/index-*.css` | **61.75 kB** | **13.24 kB** | Tailwind 4 + `@fontsource` `@font-face` rules |
| `index.html` (prerendered) | **145.9 kB** | ~20 kB | Full 7-section SSR markup + JSON-LD |
| `404.html` (prerendered) | **6.4 kB** | ~2.1 kB | Blueprint 404 route |
| Fonts downloaded on English visit (3 Latin `.woff2`) | **110.93 kB** | (woff2) | `inter-latin` (48.25 kB) + `jetbrains-mono-latin` (40.40 kB) + `space-grotesk-latin` (22.28 kB). 12 non-Latin subset files (239 kB total) sit on disk but are not fetched by browsers on Latin text. |

### Exact JS Bundle Composition (Unminified Module `renderedLength` = 1,087.96 kB)

| Package Group | Unminified | Share | Est. Gzip | Why it is in the initial chunk |
|---|---|---|---|---|
| `react-dom` + `react` + `scheduler` | 551.4 kB | 50.7% | ~66 kB | Core React 19 client runtime (baseline floor) |
| `motion-dom` + `framer-motion` + `motion-utils` | 166.5 kB | 15.3% | ~33 kB | `domAnimation` is **statically imported** in `client/src/App.tsx` (`import { LazyMotion, domAnimation } from 'framer-motion'`), defeating lazy feature loading |
| `app-src` (sections, shell, data, schematic) | 142.2 kB | 13.1% | ~18 kB | All 7 sections + full case study/experience data bundled synchronously |
| `@radix-ui/*` + `cmdk` + `react-remove-scroll` + `aria-hidden` + `use-sidecar` | 127.6 kB | 11.7% | ~25 kB | `CommandPalette` (`cmdk` + Radix Dialog), mobile `Sheet` (Radix Dialog), and `Toaster` (Radix Toast) are all **statically imported** on initial render even though none are visible at load |
| `tailwind-merge` + `clsx` + `cva` | 60.0 kB | 5.5% | ~7 kB | `cn()` helper in `client/src/lib/utils.ts` |
| `lucide-react` | 13.2 kB | 1.2% | ~3 kB | Tree-shaken icons across shell & sections |
| `wouter` + `regexparam` | 8.5 kB | 0.8% | ~2 kB | Router |

### Why Initial JS Is ~155 kB gz vs `<= 80 kB` gz Budget (and How to Reach It)

Note first that **React 19 (`react` + `react-dom` + `scheduler`) alone is ~64–66 kB gz**, leaving only ~14–16 kB gz of headroom under a strict `80 kB` gz initial-route budget if everything runs on React. Even within React 19, we can cut **~65–70 kB gz** off the initial entry chunk immediately in Iteration 2:

1. **Async-load `framer-motion` features (~30–33 kB gz saved on initial chunk):**
   Change `App.tsx` from static `domAnimation` to dynamic `features={() => import('framer-motion').then((m) => m.domAnimation)}` (and/or use lightweight CSS `@keyframes` / `IntersectionObserver` for simple section fades so below-the-fold cards don't bake `opacity: 0` into prerendered HTML either!).
2. **Code-split `CommandPalette` (`cmdk` + Radix Dialog, ~15–18 kB gz saved):**
   Keep only the tiny global `⌘K` / `/` keydown listener in `home.tsx` and `React.lazy(() => import('@/components/command-palette'))` mounted only once `commandOpen` becomes `true`.
3. **Replace Radix Toast with a ~30-line native `aria-live="polite"` toast (~8–10 kB gz saved):**
   `@radix-ui/react-toast` + `@radix-ui/react-collection` + `@radix-ui/react-presence` (~47 kB unminified) is currently loaded eagerly on every page solely for the "Email copied" notification.
4. **Lazy-load mobile `Sheet` drawer on trigger click (~6–8 kB gz saved on desktop/initial load):**
   Only import `SheetContent` once the user taps the mobile menu button (or replace with a native `<dialog>` drawer).
5. **Drop `tailwind-merge` from `cn()` (~7 kB gz saved):**
   Use `clsx` directly (or keep `tailwind-merge` only where arbitrary class overrides occur — none of the Blueprint sections need conflict resolution).

Applying items 1–5 brings the initial React 19 entry bundle down to **~82–88 kB gz** (with non-critical interactions split into small async chunks). If strict `<= 80 kB` gz is enforced in Iteration 4, switching `wouter` + `lucide` / deferring below-the-fold data or checking Brotli vs gzip (or evaluating `preact/compat` if desired) will comfortably clear `<= 80 kB` gz.

---

## 6. Open `[ASK USER]` Items

Consolidated from `client/src/data/*.ts`, `VISION.md`, and `ROADMAP.md`:

1. **Case-study metrics (4 items — currently `outcomesPending: true` with qualitative outcomes):**
   - `admin-shell-mfe` (`case-studies.ts:42`): release cadence, bundle/load gains, number of remote teams or users (or NDA constraints).
   - `dei-synergy` (`case-studies.ts:101`): page-load improvement, content-publishing turnaround, supported locales, or traffic scale.
   - `ses-portal` (`case-studies.ts:157`): onboarding speed, portal adoption, sprint velocity, or defect reduction.
   - `toca-ble` (`case-studies.ts:217`): active players/devices, crash-free rate, or BLE pairing reliability figures.
2. **Hero positioning tagline (`profile.ts:6`):** Confirm or refine: *"I architect scalable web platforms, full-stack systems, and spec-driven agentic workflows that let teams ship with confidence."*
3. **Certification metadata (`credentials.ts`):**
   - `claude-code-agentic` (`:9`): confirm issuer (currently `Tech Mahindra`), completion date, and verification URL if applicable.
   - `ms-ai-900` (`:15`): confirm completion date and Microsoft Learn credential URL.
   - `google-ai-white-belt` (`:21`): confirm completion date and verification URL if available.
   - `cloud-computing-fundamentals` (`:27`): confirm issuing organization, date, and verification URL.
   - `udemy-complete-react-2022` (`:58`): supply Udemy verification URL (removed erroneous edX link).
4. **Deferred roadmap items:**
   - GitHub repo settings: switch Pages source to **GitHub Actions** when ready to launch on `master`.
   - Privacy-friendly analytics (Iteration 6): whether to add Plausible/Umami or keep zero-analytics.

---

## 7. Concrete Recommendations for Iteration 2

1. **Trim initial JS bundle by ~65 kB gz (High Priority):**
   - Switch `LazyMotion` to async `features` import, lazy-load `CommandPalette` on first open, replace `@radix-ui/react-toast` with a tiny `aria-live` toast, and consider removing `tailwind-merge` where unused.
2. **Eliminate SSR `opacity: 0` inline styles on below-the-fold cards (High Priority — Progressive Enhancement / SEO):**
   - Currently `client/dist/index.html` contains 33 `opacity:0` / `translateY(10px)` inline styles from Framer Motion SSR `initial` props. While `prefers-reduced-motion: reduce` now resolves immediately on hydration, users with slow/disabled JS still see blank cards until hydration runs. Prefer CSS entrance or progressive client-only reveal so prerendered HTML is 100% visible even with JS disabled.
3. **Inject `<link rel="preload" as="font" type="font/woff2" crossorigin>` for Space Grotesk Latin in `scripts/prerender.mjs`:**
   - Read the hashed `space-grotesk-latin-wght-normal-*.woff2` filename from `client/dist/assets/` during prerender and inject a preload tag into `<head>` (fulfilling WP-A item 2 and improving 4G LCP).
4. **Update `client/public/site.webmanifest`:**
   - Align `background_color` / `theme_color` from legacy `#090b0d` to Blueprint `#0B1220`, and update `name` / `description` to match the broadened Principal Technical Architect positioning.
5. **Tighten Hero vertical density for 13" laptop viewports (`1280×800`):**
   - Tighten or condense the 3 summary paragraphs in `Hero` so the primary CTA row (`See the work`, `Download résumé`, `Contact`) sits above the `800px` fold.
6. **Add `@axe-core/playwright` + mobile Lighthouse script in Iteration 2/4** (and clean up the 2 pre-existing `react-refresh` ESLint warnings in `ui/badge.tsx` and `ui/button.tsx`).
7. **Build Iteration 2 features on the clean foundation:**
   - Lazy-loaded interactive MFE Host/Remotes architecture lab (`#systems`), `/colophon` route (added to `scripts/routes.mjs` with build-time bundle stats), and general Agentic Systems & AI Engineering section (`#ai`).
