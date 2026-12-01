# Iteration 2 Verification Report — Interactive Architecture, v1/v2 Showcase & Performance Budget

- **Branch:** `revamp/v4`
- **Date:** 2026-12-01
- **Verifier:** Independent `verifier` agent
- **Verdict:** **PASS** (1 blocking `/colophon` direct-route hydration defect discovered during live Chrome verification was fixed by `@shell` in `#41` and re-verified 100% green)

---

## 1. Executive Summary

Iteration 2 delivers the interactive **`v2`** portfolio while preserving Iteration 1 frozen behind a zero-cost lazy **`v1 / v2` Showcase Switcher**, cuts the initial route JS payload by **44.7%** (`155.22 kB` gz → **`82.84 KiB` / `84.83 kB` / `85.87 kB` Vite-reported gz**, cleanly under the `88 kB` gz budget), eliminates all SSR `opacity: 0` inline styles so prerendered HTML is 100% readable with JavaScript disabled, and ships three interactive architect artifacts:

1. **`#systems` Architecture Lab** — keyboard-navigable MFE Host/Remotes/Platform topology SVG, live boundary inspector, interactive blast-radius failure simulation (`aria-live="polite"`), semantic spec table always present in prerendered HTML, and a subtle link to `/colophon`.
2. **`#ai` Agentic Engineering** — interactive 4-stage spec-driven AI workflow explorer (Specs → Skills → MCP → Validation Loops) with keyboard arrow navigation and zero "agent swarm" copy.
3. **`/colophon` ("Under the Hood")** — prerendered route with site delivery schematic SVG, live theme-reactive Blueprint token specimen sheet, and real build-time bundle telemetry from `client/dist/stats.json`.

### Defect Caught During Live Verification & Resolved

| # | Severity | Owner | Defect Found | Fix & Re-Verification |
|---|---|---|---|---|
| 1 | Blocker | `@shell` | Direct navigation to `/colophon` (without trailing slash) on `vite preview` threw `Minified React error #418` (hydration mismatch) in both dark & light themes because `scripts/prerender.mjs` only emitted `client/dist/colophon/index.html`, causing `GET /colophon` to fall back to `client/dist/index.html` (Home HTML without `__BUILD_STATS__`). | Updated `scripts/prerender.mjs` (`#41`) to emit both `client/dist/colophon/index.html` and `client/dist/colophon.html` for non-root routes. Re-verified `GET /colophon` and `GET /colophon/` both return `200 OK` with Colophon HTML + `__BUILD_STATS__` and **0 console errors / 0 page errors** in dark and light themes. |

---

## 2. Acceptance Criteria Matrix

### Static Gates & Code Hygiene

| Criterion | Status | Evidence |
|---|---|---|
| `npm run typecheck && npm run lint && npm run build` pass with **0 errors and 0 warnings** | **PASS** | `tsc --noEmit`: 0 errors; `eslint .`: 0 errors, **0 warnings** (2 Iteration 1 `react-refresh` warnings resolved via `badge-variants.ts` / `button-variants.ts`); `vite build` + SSR + prerender succeeded in ~179 ms. |
| Zero `dangerouslySetInnerHTML`, zero hex colors in TSX (`sections/`, `diagrams/`, `lab/`, `colophon/`, `showcases/v1/`), zero phone numbers, zero "agent swarm" copy | **PASS** | Verified via recursive grep across `client/src/**` and prerendered HTML (`index.html`, `colophon/index.html`). |
| `client/public/site.webmanifest` updated | **PASS** | Uses `#0B1220` (`background_color` & `theme_color`) and broadened `Principal Technical Architect` name/description. |

### Bundle Budget & Lazy-Chunk Isolation (WP-2A)

| Criterion | Status | Evidence |
|---|---|---|
| Initial `v2` JS entry chunk `<= 88 kB` gz | **PASS** | `index-DQ36nj0x.js`: `275,119 B` (`268.67 KiB` / `275.11 kB`) raw · **`84,832 B` (`82.84 KiB` / `84.83 kB` / `85.87 kB` Vite-reported) gzip** vs `90,112 B` (`88 KiB`) budget — **44.7% reduction** from Iteration 1's `155.22 kB` gz. |
| `client/dist/stats.json` matches emitted files in `client/dist/assets/` | **PASS** | Verified all 21 chunks in `stats.json` against `client/dist/assets/*` via `zlib.gzipSync`: **0 mismatches**. |
| Loading `/` (`v2`) does NOT fetch `v1`, `command-palette`, `colophon`, or `mobile-nav-drawer` chunks | **PASS** | Verified in live CDP network log (cache disabled): `fetchedV1OnV2: false`, `fetchedCmdkOnV2: false`, `fetchedColophonOnV2: false`, `fetchedMobileDrawerOnV2: false`. |
| Switching to `v1` dynamically fetches `showcase-v1-host-*.js`; opening `⌘K` dynamically fetches `command-palette-*.js` | **PASS** | Verified in CDP network log: `v1LazyFetched: true`, `cmdkLazyFetched: true`. |

### Prerender, Font Preload & No-JS Progressive Enhancement

| Criterion | Status | Evidence |
|---|---|---|
| Both `/` and `/colophon` contain full prerendered HTML + Space Grotesk Latin `<link rel="preload" as="font">` | **PASS** | `client/dist/index.html` (`206,577 B`), `client/dist/colophon/index.html` + `colophon.html` (`58,953 B`), `404.html` (`6,294 B`), `sitemap.xml` (`/` + `/colophon/`). Both `/` and `/colophon` include `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2" />`. |
| **Zero** SSR `opacity: 0` inline styles & zero `<div hidden>` streaming swap divs | **PASS** | `index.html` `opacity: 0` count: **`0`** (down from 33 in Iteration 1); `<div hidden>` count: **`0`**; `colophon/index.html` `opacity: 0` count: **`0`**. |
| No-JS rendering (`Emulation.setScriptExecutionDisabled: true` on `/`) | **PASS** | All **9/9** sections (`top`, `pillars`, `work`, `systems`, `ai`, `experience`, `toolbox`, `credentials`, `contact`) render at `opacity: 1` with full content height (`750px`–`2924px`), `0` hidden articles, and `#systems` semantic spec table present in DOM. |
| Header subtitle `PRINCIPAL ARCHITECT`, zero `REV 4.0`, zero tech-stack credits in `<footer>` | **PASS** | Verified in prerendered HTML & screenshots. Footer contains copyright, location, and direct Email / LinkedIn / GitHub / Résumé / Top links only. |
| `colophon/index.html` has single `<h1>` and embedded `<script id="__BUILD_STATS__">` | **PASS** | Single `<h1>How This Portfolio Is Architected</h1>`; embedded JSON matches `client/dist/stats.json` byte-for-byte. |

### Live Chrome Verification — Functional, Responsive & A11y

| Criterion | Status | Evidence |
|---|---|---|
| Zero console errors, zero React hydration warnings, zero failed requests on `/`, `/?v=1`, and `/colophon` (Dark & Light) | **PASS** | Verified `consoleErrors: []`, `pageErrors: []`, `failedRequests: []` across `v2Dark`, `v2Light`, `v1ReloadDark`, `colophonDark`, and `colophonLight`. |
| Zero horizontal overflow (`scrollWidth <= clientWidth`) at `360 / 768 / 1024 / 1280` on `/`, `/?v=1`, `/colophon` (Dark & Light) | **PASS** | All 20 viewport/route/theme checks passed with `overflow: false` (`352/352`, `760/760`, `1016/1016`, `1272/1272`). |
| Above-the-fold `v2` Hero CTAs on `1280×800` | **PASS** | `See the work`, `Download résumé`, and `Contact` all sit at `top: 576px, bottom: 616px` — **184 px above the `800px` fold**. |
| Showcase Switcher (`v2 ↔ v1`) via click & keyboard + URL sync (`?v=1` / `?v=2`) + reload | **PASS** | Opens via `Enter` (`role="menu"` / `menuitemradio`), `ArrowDown` navigates, `Esc` restores focus to switcher button; switching updates URL to `/?v=1` and renders frozen 7-section `v1` (`01`..`07`); hard reload on `/?v=1` loads cleanly with 0 errors; switching back restores 9-section `v2`. |
| `#systems` Architecture Lab (WP-2C) | **PASS** | Mouse click (`N-03 BDR Module`) and keyboard `Enter` (`N-05 Rules Engine`) update inspector (Contract, Shared Deps, Auth/RBAC, Failure Policy). Toggling `Simulate Remote Failure` switch (`aria-checked="true"`) activates red `--warn` fault styling (`1 FAULT · 7/8 OK`, Blast Radius Report, `25` warn-styled elements) and announces via `aria-live="polite"`: *"Simulated fault active on Rules Engine (N-05). Blast radius isolated strictly to N-05; Admin Shell and 6 sibling nodes remain OK."* Spec Table renders 8 semantic rows; `/colophon` link present and functional. |
| `#ai` Agentic Engineering (WP-2B) | **PASS** | All 4 stages (`STG-01` Spec-Driven Development, `STG-02` Custom Agent Skills & Guardrails, `STG-03` MCP Server Integrations, `STG-04` Autonomous Validation Loops) switch via click & `ArrowRight` keyboard nav, updating visible `role="tabpanel"` with Inputs, Mechanism, Guardrails, and Enterprise Quality Checks. Zero swarm copy. |
| `/colophon` ("Under the Hood") | **PASS** | Reachable via `⌘K` ("Under the Hood") and direct URL `/colophon` (and `/colophon/`). Renders site architecture SVG, live token swatches updating instantaneously Dark (`rgb(11, 18, 32)`) ↔ Light (`rgb(246, 244, 238)`), exact `82.84 kB` / `88.00 kB` telemetry with `ENTRY`/`LAZY` badges, and breadcrumb back to `/`. |
| Regressions (Skip link, `⌘K`, Mobile drawer, Toast, Reduced motion) | **PASS** | Skip link visible on first `Tab`; `⌘K`/`/` lazy-loads palette, arrow-navigates, `Esc` restores focus to trigger, case-study jump auto-expands `DEI Synergy`; 360px mobile drawer shows 9 links + `v1`/`v2` switcher & restores focus on `Esc`; Copy email triggers lightweight `aria-live="polite"` toast (`Email copied to clipboard — kapilrc@gmail.com`); `prefers-reduced-motion: reduce` has `0/9` hidden sections and `0/42` hidden cards. |
| Local preview Web Vitals | **PASS** | `FCP: 88 ms`, `LCP: 88 ms`, `CLS: 0.0031` (well below `< 0.05` target; `lighthouse` CLI not installed locally). |

---

## 3. Exact Bundle Stats & Lazy-Load Network Proof

### Emitted Production Assets (`client/dist/stats.json`)

| Asset | Kind | Role | Raw | Gzip (`zlib`) | Notes |
|---|---|---|---|---|---|
| `index-DQ36nj0x.js` | JS | **ENTRY** | `268.67 KiB` (`275.11 kB`) | **`82.84 KiB` (`84.83 kB`)** | Under `88 KiB` (`90,112 B`) budget (Vite reports `85.87 kB` decimal) |
| `index-Br-SLUSH.css` | CSS | **ENTRY** | `78.81 KiB` (`80.70 kB`) | **`15.20 KiB` (`15.57 kB`)** | Tailwind 4 Blueprint tokens + utilities |
| `inter-latin-wght-normal-*.woff2` | Font | **ENTRY** | `47.13 KiB` | `47.12 KiB` | Active Latin body font |
| `jetbrains-mono-latin-wght-normal-*.woff2` | Font | **ENTRY** | `39.46 KiB` | `39.49 KiB` | Active Latin mono font |
| `space-grotesk-latin-wght-normal-*.woff2` | Font | **ENTRY** | `21.77 KiB` | `21.79 KiB` | **Preloaded** in `<head>` |
| `showcase-v1-host-DG6JDHQY.js` | JS | **LAZY** | `111.82 KiB` | `32.87 KiB` | Frozen `v1` + `framer-motion` (`0 kB` on `v2`!) |
| `command-palette-Bu61s-b1.js` | JS | **LAZY** | `59.49 KiB` | `19.37 KiB` | `cmdk` + Radix Dialog (fetched only on `⌘K`/`/`) |
| `architecture-lab-MyY9xfyW.js` | JS | **LAZY** | `34.22 KiB` | `9.89 KiB` | `#systems` interactive lab |
| `colophon-B89eo0_c.js` | JS | **LAZY** | `28.61 KiB` | `7.72 KiB` | `/colophon` route (`0 kB` on `/`) |
| `below-fold-v2-PorW6Ssv.js` | JS | **LAZY** | `28.03 KiB` | `7.28 KiB` | `#ai`, `#experience`, `#toolbox`, `#credentials`, `#contact` |
| `case-studies-*.js` (2 chunks) | JS | **LAZY** | `15.74 KiB` | `5.55 KiB` | `#work` section + shared case-study data |
| `credentials-Cnm-JyPa.js` | JS | **LAZY** | `8.21 KiB` | `3.73 KiB` | Shared credentials data |
| `mobile-nav-drawer-gFxRKnmg.js` | JS | **LAZY** | `4.82 KiB` | `1.70 KiB` | Lightweight mobile drawer (`0 kB` on desktop!) |
| `not-found-CH8YxuLX.js` + 6 tiny icon chunks | JS | **LAZY** | `2.53 KiB` | `1.72 KiB` | On-demand icons & 404 route |

### Live CDP Network Proof (Cache Disabled)

- **On initial `/` (`v2`) load:** browser fetches `index-DQ36nj0x.js` + below-fold `v2` section chunks (`case-studies`, `architecture-lab`, `below-fold-v2`, `credentials`, tiny icons). **Confirmed NOT fetched:** `showcase-v1-host-*.js`, `command-palette-*.js`, `colophon-*.js`, `mobile-nav-drawer-*.js`.
- **On clicking `v1` in Showcase Switcher:** browser dynamically fetches `showcase-v1-host-DG6JDHQY.js`.
- **On opening `⌘K` Command Palette:** browser dynamically fetches `command-palette-Bu61s-b1.js`.

---

## 4. Visual Inspection Notes (Screenshots)

All 11 verification screenshots are saved under `docs/revamp/screenshots/iter-2/` and were visually inspected:

- `v2-1280-dark.png` & `v2-1280-light.png`: Crisp Blueprint & Drafting Paper framing. Header displays `PRINCIPAL ARCHITECT`, 6 concise links (`02 Pillars` .. `09 Contact`), `v2` switcher pill, `Jump ⌘K`, and Theme toggle with ample whitespace. All 3 hero CTAs + `Quick actions ⌘K` sit well above the `800px` fold, alongside `FIG. 01 — SYSTEM TOPOLOGY` with `OPEN INTERACTIVE LAB →`.
- `v2-lab-dark.png` & `v2-lab-failure-dark.png`: `FIG. 04 — MFE & PLATFORM TOPOLOGY` renders 8 crisp, high-contrast nodes and clean orthogonal connectors. In `v2-lab-failure-dark.png`, simulating a fault on `N-05 REMOTE C — Rules Engine` turns the node and its direct edges `--warn` red, flips the top status badge to `1 FAULT · 7/8 OK` with `Reset Faults`, displays the `BLAST RADIUS REPORT`, and keeps `Admin Shell (MFE Host)` and all 6 sibling nodes green `OK`.
- `v2-ai-dark.png`: `FIG. 05 — AGENTIC SDLC PIPELINE` displays all 4 workflow stages (`STG-01`..`STG-04`) cleanly above the 4-cell Blueprint specification matrix (`01 · INPUTS`, `02 · MECHANISM`, `03 · GUARDRAILS`, `04 · ENTERPRISE QUALITY CHECKS`) with `← Prev` / `Next →` controls.
- `v1-1280-dark.png`: Frozen Iteration 1 `Blueprint Dossier` renders intact with `v1` active in the switcher, `02 Pillars .. 07 Contact` navigation, original 3-paragraph hero, and full `FIG. 01 — SYSTEM TOPOLOGY`.
- `colophon-1280-dark.png` & `colophon-1280-light.png`: Museum-grade technical colophon — `FIG. C1` delivery schematic, live 9-swatch Blueprint token sheet updating hex values and `MODE` badge instantaneously across dark & light themes, typography ramp, `@utility` primitive demos, `82.84 kB / 88.00 kB` budget meter with `80.00 kB` stretch tick, 21-row asset breakdown table, and clean stack-credit-free footer.
- `v2-360-dark.png`, `v2-768-dark.png`, `v2-1024-dark.png`: Zero overflow or wrapping at every breakpoint. At `360px`, even the mobile header (`KC`, `v2`, `⌘K`, theme, menu) and all 3 Hero CTAs sit cleanly above the fold; at `1024px`, all 6 desktop links + `v2` switcher + `Jump ⌘K` + theme toggle fit cleanly on one row.

---

## 5. Minor Non-Blocking Notes & Recommendations for Iteration 3

1. **Stretch `<= 80 KiB` gz JS goal (currently `82.84 KiB` gz — only `2.84 KiB` above `80 KiB`!):**
   - We are within **~3 kB gz** of the `80 KiB` stretch target while still running full React 19! Inspecting `index-DQ36nj0x.js` (`275 kB` raw) in Iteration 3/4: moving `HeroSchematic` SVG or non-critical header/icon utilities or tuning Vite/Rolldown `manualChunks` (or checking if any data modules like `PILLARS` / `EXPERIENCE` are still duplicated into entry) can close the final `2.84 KiB` gap cleanly.
2. **Minor copy accuracy note in `site-architecture-diagram.tsx` (`03 · BUNDLER`):**
   - `FIG. C1` box `03 · BUNDLER` mentions `Async LazyMotion`, whereas `v2` actually goes even further and keeps `framer-motion` at `0 kB` in `v2` (loaded only inside the lazy `v1` chunk). Updating that label in Iteration 3 to `0 kB Motion in v2 · Lazy v1` would make the schematic even more impressive and exact.
3. **Iteration 3 priorities (Case-Study Deep Dives & SEO):**
   - Add prerendered `/work/:slug` routes (emitting both `work/<slug>/index.html` and `work/<slug>.html` per our `scripts/prerender.mjs` fix!) with full narratives, an interactive MSAL silent-refresh + RBAC sequence diagram, and ADR-style decision records.
   - Inject per-route Open Graph / Twitter meta tags and generate a real `1200×630` Blueprint `og-image.png` at build time (currently `og:image` points to `/og-image.png` placeholder).
   - Integrate real user-supplied case-study metrics and certification URLs (open `[ASK USER]` list in `REVIEW-1.md` §6) and clear `outcomesPending`.
   - Add automated Playwright + `@axe-core/playwright` + mobile Lighthouse CI checks in Iteration 4.
