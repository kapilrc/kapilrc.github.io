# Technical Audit — kapilrc.github.io (`revamp/v4`)

_Audit date: 2026-12-01 · Read-only: no source/config/package files changed. Commit audited: `2a3b209` (same as `release`)._

## 0. Top 5 findings

1. **Nothing deploys correctly today.** CI runs `npm install` in `client/`, which has no `package.json`, so the job fails before building. The local `npm run deploy` (`gh-pages -d dist`) points at `./dist`, but Vite writes to `client/dist`, and `gh-pages` isn't even installed. CI also uses deprecated actions (checkout@v2, setup-node@v1, JamesIves@3.7.1), only runs on `release`, and would deploy 3 times (Node 18/20/22 matrix; Node 18 is EOL).
2. **`npm run check` fails:** 2 TS errors (`card.tsx:13`, `floating-card.tsx:15`, `RefObject<HTMLElement>` passed as a div ref). Nothing gates on typecheck, so this went unnoticed. The build still succeeds because Vite doesn't typecheck.
3. **Lots of dead weight.** 35 of 49 shadcn `ui/*` files are unused. About 30 unused deps (drizzle-orm/zod/kit, framer-motion, react-icons, next-themes, date-fns, nanoid, zod, recharts, cmdk, @tanstack/react-query (only boilerplate), express/passport/ws/pg types, tsx, esbuild, @tailwindcss/vite v4, tw-animate-css…). There are also stale Replit public assets (`*_1751540223048.js` ×5, duplicate avatar). Untracked leftovers take up about 128 MB (`.next/` 93 MB, `.yarn/` 34 MB, `out/`), plus an empty `theme/` dir.
4. **SEO is weak because the site is a client-rendered SPA with thin `<head>` tags.** `#root` is empty until JS runs. There's no canonical, `og:image`, `og:url`, Twitter card, JSON-LD `Person`, robots.txt, sitemap, manifest or apple-touch-icon. A **Replit dev-banner script ships to production**, and Google Fonts load render-blocking.
5. **A11y and privacy issues:** `maximum-scale=1` blocks pinch-zoom (WCAG 1.4.4). The mobile menu button has no accessible name or `aria-expanded`. The "KC" logo is a clickable `<div>` that can't be reached by keyboard. There's no skip link, and the theme flashes on load (FOUC) because the class is only applied after hydration. A personal phone number is hard-coded in the hero (`hero.tsx:50`).

---

## 1. Baseline measurements

| Check | Result |
|---|---|
| `npm run check` (`tsc`, ~1.6 s) | **FAIL – 2 errors**: `client/src/components/ui/card.tsx(13,7)` and `client/src/components/ui/floating-card.tsx(15,7)`, TS2322 `RefObject<HTMLElement>` not assignable to `LegacyRef<HTMLDivElement>` (from `use-intersection-observer` returning `RefObject<HTMLElement>`). |
| `npm run build` (`vite build`, Vite 5.4.19) | OK, **888 ms** (1.08 s wall), 1679 modules. Warning: caniuse-lite/browserslist data is 18 months old. |
| Local Node | v26.13.0 (no `engines` field and no `.nvmrc`, so the version isn't pinned) |

**Bundle output** (`client/dist`, single chunk, no code-splitting):

| File | Size | gzip |
|---|---|---|
| `index.html` | 1.45 kB | 0.65 kB |
| `assets/index-*.js` | **294.3 kB** | **96.1 kB** |
| `assets/index-*.css` | 60.7 kB | 11.0 kB |
| `assets/kapil-avatar_1751540504716-*.png` | 133.9 kB | — (PNG, not resized or converted to WebP/AVIF) |

`client/public/` is copied verbatim into dist (≈ 520 kB). That includes the 5 orphan `*_17515402230xx.js` files, `kapil-avatar.png` (an unused duplicate of the hashed one, so the avatar ships **3×**), the unused `text-highlight.png`, and `Resume_logo.jpeg` (56 kB for a small icon).

For a one-page static portfolio, 96 kB gz of JS is heavy. The likely contributors are Radix toast/tooltip/dialog/sheet providers, react-query and lucide. Target after cleanup: < 60 kB gz.

## 2. Problems found

### 2.1 Build & deploy
- **Deploy path mismatch:** `vite.config.ts` sets `root: client`, `outDir: client/dist`. `package.json` `"deploy": "gh-pages -d dist -t true"` is run from the repo root, where `./dist` doesn't exist. `gh-pages` isn't in dependencies and isn't in `node_modules/.bin`.
- **CI (`.github/workflows/node.js.yml`) is broken:**
  - It uses `working-directory: client`, but `package.json` is at the repo root, so `npm install` fails.
  - The matrix `[18, 20, 22]` deploys from every leg, which is racy and redundant. Node 18 is EOL.
  - `actions/checkout@v2`, `actions/setup-node@v1` and `JamesIves/github-pages-deploy-action@3.7.1` are all deprecated (Node 12/16 runtimes).
  - It triggers only on the `release` branch. There's no typecheck/lint step and no npm cache. It uses `npm install`, not `npm ci`.
  - There's a debug step `ls -R ../`.
- The `start` script is `vite start`, which isn't a Vite command. It should be `vite preview`.
- `vite.config.ts` aliases `@shared` to a non-existent `shared/`. `tsconfig.json` includes `shared/**` and `server/**`, which don't exist (Replit template leftovers).
- **Base path:** this is a *user* site (`kapilrc.github.io`), so Vite's default `base: "/"` is correct. Keep it, and don't set `/kapilrc.github.io/`.
- **SPA routing on Pages:** wouter has `/` plus a catch-all 404. GitHub Pages has no rewrites, so any deep link returns Pages' own 404. Either stay single-page with hash anchors, or prerender each route and ship a `404.html`.
- There's no `.nojekyll` (needed if any output path starts with `_`) and no `CNAME` (fine unless a custom domain is planned).

### 2.2 TypeScript / code hygiene
- The 2 TS errors above.
- `tsconfig` has `"jsx": "preserve"` (works with Vite, but `react-jsx` is the norm). There's no `noUnusedLocals`/`noUnusedParameters`, and it stores `tsBuildInfoFile` inside `node_modules`.
- There's no ESLint, Prettier or Biome config, and no pre-commit hooks.
- `lib/queryClient.ts` and the `QueryClientProvider` are Replit boilerplate (`apiRequest` with `credentials: include`). There's no API.
- `pages/not-found.tsx` uses hard-coded `bg-gray-50`/`text-gray-900`, which ignores dark mode, and the dev copy "Did you forget to add the page to the router?" is visible to users.
- Content is split across `client/src/data/index.ts` (314 lines, the real source) and orphan `public/*_<timestamp>.js` copies that nothing imports.

### 2.3 Dependencies
**Used directly by app code:** react, react-dom, wouter, lucide-react, class-variance-authority, clsx, tailwind-merge, tailwindcss-animate, @tailwindcss/typography, @radix-ui/react-{slot, dialog, label, separator, toast, toggle, tooltip}, @tanstack/react-query (boilerplate only).

**Imported only by unused shadcn files:** vaul, recharts, react-resizable-panels, react-hook-form, @hookform/resolvers, react-day-picker, input-otp, embla-carousel-react, cmdk, and ~20 other @radix-ui packages.

**Not imported anywhere (dead):** drizzle-orm, drizzle-zod, drizzle-kit, zod, zod-validation-error, framer-motion, react-icons, next-themes (the app has its own `theme-context`), date-fns, nanoid, tw-animate-css, @jridgewell/trace-mapping, @types/{express, express-session, passport, passport-local, connect-pg-simple, ws}, tsx, esbuild (explicit), **@tailwindcss/vite v4** (installed, but not in the Vite plugins; Tailwind 3 runs via `postcss.config.js`).

### 2.4 Unused shadcn components (35 of 49)
Used: button, card, dialog, floating-card, input, label, separator, sheet, skeleton, skill-tag, toast, toaster, toggle, tooltip.
Unused: accordion, alert, alert-dialog, aspect-ratio, avatar, badge, breadcrumb, calendar, carousel, chart, checkbox, collapsible, command, context-menu, drawer, dropdown-menu, form, hover-card, input-otp, menubar, navigation-menu, pagination, popover, progress, radio-group, resizable, scroll-area, select, sidebar, slider, switch, table, tabs, textarea, toggle-group. Hooks `use-mobile`/`use-toast` are only used by these and by the toaster.

### 2.5 Stale files & artifacts
- `client/public/`: `certifications_1751540223046.js`, `highlights_1751540223047.js`, `profiles_1751540223048.js`, `skills_1751540223048.js`, `work_1751540223050.js` (Replit uploads, unreferenced), `kapil-avatar.png` (dup), `text-highlight.png` (unreferenced).
- Repo root (untracked, gitignored, local disk only): `.next/` 93 MB, `.yarn/` 34 MB, `out/` 784 kB from the old Next.js site, plus an empty `theme/` dir. `.gitignore` still has Next/Vercel sections.
- `client/index.html`: the Replit dev banner `<script src="https://replit.com/public/js/replit-dev-banner.js">` loads in production. That's a third-party request on every visit, and it does nothing outside Replit.

### 2.6 SEO / meta
Present: `<title>`, `description`, `og:title`, `og:description`, `og:type`, `lang="en"`, `favicon.ico` (from `public/`, but there's no `<link rel="icon">`).
Missing:
- `<link rel="canonical">`, `og:url`, `og:image` (1200×630), `og:site_name`, `twitter:card`.
- `theme-color`, `apple-touch-icon`, SVG favicon, `site.webmanifest`.
- `robots.txt`, `sitemap.xml`, JSON-LD `Person` (name, jobTitle, sameAs → LinkedIn/GitHub/StackOverflow).
- Prerendered HTML: crawlers and link unfurlers (LinkedIn, Slack) see an empty `#root`.

Also: the description says "14+ years" in the meta, so check it stays in sync with the hero copy.

### 2.7 Performance
- No code-splitting. The whole app plus Radix providers ship in one chunk.
- The avatar is a 134 kB PNG displayed at 160×160. It has no `width`/`height` (CLS), no `loading`/`fetchpriority`, and isn't served as AVIF/WebP. Logos are JPEGs. Certification `<img>`s lack `loading="lazy"` and dimensions.
- The Google Fonts stylesheet blocks rendering. Self-host Inter (variable woff2, `font-display: swap`) or use `@fontsource-variable/inter`.

### 2.8 Accessibility (static review)
- `index.html`: `maximum-scale=1` prevents zoom. Remove it.
- `navigation.tsx:49`: the "KC" logo is a `<div onClick>`. Make it `<a href="#hero">` or a `<button>`.
- `navigation.tsx:80-86`: the mobile menu icon button has no `aria-label`, `aria-expanded` or `aria-controls`. The mobile menu isn't focus-managed and doesn't close on Esc.
- Nav items are buttons with `onClick` scroll handlers rather than `<a href="#id">`. That means no URL fragments, no middle-click, and weaker semantics.
- `hero.tsx:34`, `profiles.tsx:50`: `window.open(..., '_blank')` on buttons. Use real `<a target="_blank" rel="noopener noreferrer">`.
- There's no skip-to-content link and no `<main>` landmark check (verify in `pages/home.tsx`).
- Emoji used as labels (📍📧📞🌐) are read out by screen readers. Wrap them in `aria-hidden`.
- Theme toggle: it has an `sr-only` label (good), but the theme class is applied in `useEffect`, which causes a flash of the wrong theme. Add an inline pre-paint script in `<head>`.
- `floating-card` uses intersection-observer animations. Confirm `prefers-reduced-motion` is respected.
- `text-blue-600` links in the hero card may fail contrast in dark mode.

### 2.9 Privacy
- The phone number `+91 98333 733 53` and email are in plain HTML (`hero.tsx:49-50`). That invites scraping and spam. Consider dropping the phone number and obfuscating the email or using a contact link (for the strategist to decide).

---

## 3. Recommended technical foundation for the revamp

| Area | Recommendation |
|---|---|
| Build tool | **Keep Vite**, upgrade to **Vite 6/7** with `@vitejs/plugin-react` latest. Fast, already working. |
| React | **Upgrade to React 19** (stable; better `ref` as prop, which also fixes the forwardRef typing pattern; metadata hoisting for `<title>/<meta>`). Low risk on this small codebase. |
| Tailwind | **Go to Tailwind v4** via `@tailwindcss/vite` (already installed). Delete `tailwind.config.ts` and `postcss.config.js`/autoprefixer, move tokens to CSS `@theme`, replace `tailwindcss-animate` with `tw-animate-css` (already installed). A revamp is the cheapest moment for this migration. Run `npx @tailwindcss/upgrade` as a starting point. |
| UI kit | Keep shadcn/ui, but **regenerate only the components the new design needs** (shadcn CLI supports TW4 + React 19). Delete the rest. Drop Radix Toast/Tooltip providers if unused. |
| Routing | If the revamp stays a single page: **drop wouter** and use `<a href="#section">` anchors. If it adds pages (e.g. `/projects/:slug`, `/blog`), keep wouter (tiny) **only together with prerendering** (below). |
| Rendering / SEO | **Prerender to static HTML.** Options, in order of fit: (a) **`vite-react-ssg`** or a small custom `renderToString` prerender script over the known routes, which keeps the stack; (b) migrate to **Astro + React islands** if the plan includes blog/MDX content. Either way, emit `index.html` per route plus `404.html`. |
| Data/content | One typed content module (`src/content/*.ts` or MDX/JSON with zod validation at build time). Delete the `public/*.js` copies. |
| Code-splitting | `React.lazy` for below-the-fold heavy sections (e.g. any future project gallery or charts), and `manualChunks` for vendor. Budget: **≤ 60 kB gz JS** on the initial route. |
| Images | Source images in `src/assets`, processed by **`vite-imagetools`** (or `vite-plugin-image-optimizer`) to produce AVIF/WebP + `srcset`. Explicit `width`/`height`, `loading="lazy"` below the fold, `fetchpriority="high"` for the hero. Logos as SVG where available. |
| Fonts | Self-host Inter variable (`@fontsource-variable/inter`), preload the woff2. |
| Head/meta | React 19 native `<title>/<meta>` in components, or a static template plus per-route injection at prerender. Add OG image (static 1200×630 or generated at build), JSON-LD, robots, sitemap (`vite-plugin-sitemap`), manifest, icons. |
| Lint/format | **Biome** (one tool for lint + format, fast, zero-config), or ESLint 9 flat config + `typescript-eslint` + `eslint-plugin-react-hooks` + `eslint-plugin-jsx-a11y` + Prettier with `prettier-plugin-tailwindcss`. Recommendation: ESLint (for the jsx-a11y + react-hooks rules) + Prettier. Add `lefthook`/`husky` + `lint-staged` [later]. |
| Quality gates | CI: `npm ci` → `typecheck` → `lint` → `build`. [later] Lighthouse CI (budgets: Perf ≥ 95, A11y 100, SEO 100), Playwright smoke test + `@axe-core/playwright`. |
| Node | Pin Node 22 LTS via `.nvmrc` + `"engines"`. |
| Deploy | **GitHub Actions → Pages** (official `actions/deploy-pages`). Set repo *Settings → Pages → Source: GitHub Actions*. Remove the `gh-pages` script and the `gh-pages` branch flow. |

### 3.1 Proposed deploy workflow (`.github/workflows/deploy.yml`)
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [master]        # or whichever branch becomes the default
  pull_request:
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version-file: .nvmrc
          cache: npm
      - run: npm ci
      - run: npm run typecheck
      - run: npm run lint
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: client/dist
  deploy:
    if: github.event_name != 'pull_request'
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```
Scripts to match: `"dev": "vite"`, `"build": "vite build"`, `"preview": "vite preview"`, `"typecheck": "tsc --noEmit"`, `"lint": "eslint ."`, `"format": "prettier --write ."`.

---

## 4. Prioritized checklist

### P0 — make it build & ship
1. [iteration-1] Replace `.github/workflows/node.js.yml` with the Pages workflow above (single Node 22 job, `npm ci`, path `client/dist`, actions v4). Switch the Pages source to "GitHub Actions" and decide the deploy branch (`master` vs `release`).
2. [iteration-1] Remove the broken `deploy` script (or fix it to `gh-pages -d client/dist` and add `gh-pages` as a devDep if a manual fallback is wanted). Fix `start` → `preview`, rename `check` → `typecheck`.
3. [iteration-1] Fix the 2 TS errors (type `useIntersectionObserver<T extends HTMLElement>`) and make typecheck a CI gate.
4. [iteration-1] Add `.nvmrc` (22) + `engines`. Run `npx update-browserslist-db@latest`.

### P1 — clean slate for the revamp
5. [iteration-1] Remove dead deps (§2.3) and unused shadcn components (§2.4), plus `lib/queryClient.ts`/react-query if there's no data fetching.
6. [iteration-1] Delete `client/public/*_17515402230xx.js`, `kapil-avatar.png` dup, `text-highlight.png`. Delete the local `.next/`, `out/`, `.yarn/`, `theme/`. Trim `.gitignore`. Remove `@shared`/`server` references from `vite.config.ts`/`tsconfig.json`.
7. [iteration-1] Remove the Replit banner script and `maximum-scale=1` from `index.html`.
8. [iteration-1] Upgrade React 18 → 19, Vite 5 → latest, Tailwind 3 → 4 (`@tailwindcss/vite`, CSS-first `@theme`). Doing it before building new UI avoids migrating twice.
9. [iteration-1] Add ESLint 9 (typescript-eslint, react-hooks, jsx-a11y) + Prettier (tailwind plugin), and a `lint` CI step.

### P2 — SEO, performance, a11y baseline
10. [iteration-1] Full head meta: canonical, OG/Twitter incl. `og:image`, theme-color, icons (`<link rel="icon">` SVG + ico + apple-touch), `site.webmanifest`, JSON-LD `Person`, `robots.txt`, `sitemap.xml`.
11. [iteration-1] Prerender static HTML (vite-react-ssg or a custom prerender script) so content and meta show up without JS. Emit `404.html`.
12. [iteration-1] Image pipeline (vite-imagetools → AVIF/WebP, sized avatar ≤ 20 kB, explicit dimensions, lazy loading). Self-host Inter.
13. [iteration-1] A11y fixes: semantic anchor nav, labelled `aria-expanded` mobile menu with Esc/focus handling, skip link, `<main>` landmark, `aria-hidden` emoji, `prefers-reduced-motion`, no-flash theme script, dark-mode-safe 404.
14. [iteration-1] Single typed content source (`src/content/`), with zod validation if content grows.
15. [iteration-1] Decide on phone/email exposure (privacy).

### P3 — later
16. [later] Lighthouse CI with budgets (JS ≤ 60 kB gz, LCP < 1.5 s, A11y/SEO 100) on PRs.
17. [later] Playwright smoke + axe accessibility tests in CI.
18. [later] `lefthook`/`husky` + `lint-staged` pre-commit.
19. [later] Route-level code-splitting once there are multiple pages (projects/blog). Consider Astro + MDX if a blog is planned.
20. [later] Build-time generated OG images per page (e.g. `satori`), and privacy-friendly analytics (Plausible/Umami/Cloudflare Web Analytics).
21. [later] Renovate/Dependabot for dependency updates. Custom domain via `CNAME` if desired.
