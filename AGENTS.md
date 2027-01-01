# AGENTS.md

Rules and conventions for AI agents (and humans) working on **chomat.tech v2**.
Read this before editing — it captures decisions already made so they don't get
relitigated on every PR.

This file is the *operational* layer (how, not what).

---

## Stack at a glance

- **Astro 7.x** (static generation, Content Collections). There is **no
  `<ClientRouter />`**: page transitions are native cross-document
  `@view-transition` (opt-in is an inline `<style>` in `BaseLayout.astro` so it
  applies before the body; animations in `src/styles/components/transitions.css`). Collection
  config lives at `src/content.config.ts` (the legacy `src/content/config.ts`
  location was removed in v6).
- **TypeScript** everywhere, strict mode.
- **Vanilla CSS** with PostCSS (no preprocessor, no Tailwind). Native nesting +
  `@layer` cascade.
- **MDX** for content (`@astrojs/mdx@^8`, paired with Astro 7).
- **Yarn** is the active package manager (lockfile = `yarn.lock`). Don't switch to
  another one without asking.
- **Node 22 LTS**: `.nvmrc` pins the exact version `22.24.0` (Netlify reads it)
  because the toolchain (`astro`, `@astrojs/mdx`) needs ≥22.23.4, which a bare
  `22` does not guarantee. `sitemap@10` alone needs ≥22.22.1.
- **`resolutions`** in `package.json` force `css-select@^7` and `css-what@^8.1`
  under `svgo` (which asks for `^6` / `^7`) to get patched `domutils` 4.1+ and
  `css-what` 8.1+. Remove them once `svgo` depends on those itself.
- **Biome 2.x** for lint+format. Stylelint is *not* installed — CSS-keyword-case
  is uncatched by tooling but we fix it on review.
- **No React, no Solid, no Preact.** Interactivity = vanilla `<script>` blocks
  inside `.astro` files (larger behaviour can live in `src/scripts/`). The same
  applies to React-based build tooling
  (`@react-pdf/renderer` is off the table; use Puppeteer for `/resume.pdf` when
  that ships).

---

## File layout

```
src/
├── assets/                fonts for the OG images; VAT Now images; /cota photos
├── components/
│   ├── home/              homepage sections (HeroStage, Now, Apps, Work, Tech), Keycap
│   ├── shell/             SiteNav (with its mobile menu), ContactSection, Footer
│   ├── apps/              AppIcon, PhoneFrame, QrCode, and the working screens
│   │                      ScreenDph, ScreenEvens, ScreenPatrin
│   ├── cota/              /cota waitlist: story art, try-it preview, signup form, privacy text
│   ├── case-study/        Cover, Chapter, Figure, NextApps
│   ├── experience/        Role, EarlierWork, CompanyRow
│   ├── patrin/            WaitlistCta, PatrinTrail (trail band on /patrin)
│   ├── vatnow/            VatNowPage, the VAT Now case study (both languages)
│   └── nav/               ThemeToggle
├── content/
│   ├── projects/*.mdx     one project per file (/experience "Earlier work")
│   ├── experience/*.mdx   one role per file (Partners Bank has two, one per stint)
│   └── companies/*.json   logo-row data
├── content.config.ts      Zod schemas for projects/experience/companies
├── data/
│   ├── site.ts            site-level prose (hero, sections, contact, footer, page copy, 404)
│   ├── apps.ts            the apps I build (name, status, tint, links, blurbs)
│   ├── evens.ts           prose for /evens/case-study
│   ├── cota.ts            prose and counter settings for /cota
│   ├── patrin.ts          prose and the waitlist setting for /patrin
│   ├── vatnow.ts          cs + en prose for /vatnow and /vatnow/en
│   ├── qr.ts              decorative QR pattern (encodes nothing)
│   ├── trail.ts           Patrin trail dots and leaf paths (homepage tile + app screen)
│   └── format.ts          intervals, lists, months and money formatting, TILE_TINTS, AppTint, fillClass
├── layouts/
│   └── BaseLayout.astro   <html>, <head>, theme-color metas, viewport, theme bootstrap
├── pages/
│   ├── index.astro        composes the homepage sections
│   ├── apps.astro         /apps
│   ├── experience.astro   long-form /experience subpage
│   ├── evens/case-study.astro  /evens/case-study (/evens is public/evens/)
│   ├── cota.astro         /cota waitlist (unlisted, noindex)
│   ├── patrin.astro       /patrin landing + case study (plus patrin/og.png.ts)
│   ├── vatnow.astro       /vatnow (vatnow/en.astro is the English page)
│   ├── 404.astro          not-found page (copy from SITE.lostPage)
│   ├── og.png.ts          static /og.png (Satori + Resvg)
│   └── robots.txt.ts      robots rules + sitemap reference
├── scripts/
│   ├── hero-stage.ts      homepage hero behaviour
│   ├── app-screens.ts     the working app screens
│   ├── career-storage.ts  career blocks light the matching keycaps
│   ├── reveal.ts          homepage scroll entrances
│   └── cota/              /cota signup form, try-it preview, link source and visit counter
└── styles/
    ├── global.css         manifest: @layer order + @import partials
    ├── reset.css
    ├── tokens.css         light/dark tokens on :root and html[data-theme]; .wf base
    ├── cota.css           /cota colours and type, not part of global.css
    ├── type.css           .display / .heading-1 / .heading-2 / .lede / .num
    └── components/        tile / button / shell / phone / app-screens /
                           transitions / reveal
```

Component-local layout/visual tweaks go in scoped `<style>` blocks at the
bottom of each `.astro` file. The design system lives in `src/styles/`.

---

## CSS rules

### Sizing
- **rem-first.** `1rem = 16px`. Convert px values: `px / 16` → rem.
- The **only** legitimate `px` are:
  - `1px` hairline borders / dividers (`border: 1px solid var(--line)`,
    `height: 1px`).
  - Box-shadow offsets (e.g., `0 1px 0 …`, `2px 2px 0 var(--text)`).
  - JS-measured pixels passed to CSS, like the theme-reveal origin and radius
    in `ThemeToggle`.
- **Fluid type** via `clamp(min-rem, vw-based-mid, max-rem)`. Used for
  `.display`, `.heading-1` and `.heading-2`.
- **Intrinsic sizing.** Do **not** add `min-height: …rem` to cards. CSS Grid's
  default `align-items: stretch` keeps cards in the same row equal-height.
  Full-width cards size to content.

### Layout container
- `.wrap` (`components/shell.css`) is capped at `max-width: 77.5rem` and
  centered with `margin-inline: auto`. Put new sections inside; don't fight
  the cap.
- **Single mobile breakpoint:** `@media (max-width: 45rem)`. **One documented
  exception**, `@media (max-width: 66rem)`: the hero stacks, nav links move
  into the menu and tiles go full width. Don't add other breakpoints
  without strong reason.
- **CSS custom properties cannot be used in `@media` query conditions.** Don't
  attempt `@media (max-width: var(--bp))`. No browser supports it; the
  `@custom-media` draft would need a PostCSS plugin (preprocessors are
  off the table).

### Cascade & nesting
- **Cascade order:** `@layer reset, base, components;` declared
  once in `global.css`. Every partial declares its own `@layer X { … }` block.
- **Inside each partial, wrap rules under a single `.wf { … }` parent** and
  use `&` for state/child selectors. Resolves to identical specificity but
  reads as one tree. Documented exceptions: the root-level view-transition and
  theme-reveal rules in `components/transitions.css`, the `:root` /
  `html[data-theme]` tokens in `tokens.css` (so `::view-transition-*` can read
  them), `reset.css`, and `cota.css` (unlayered on purpose, so `/cota` can
  override the site's layered styles).
- **Native CSS nesting only** (no preprocessor). Children use `& .child` or
  `& > .child`. States use `&.X`, `&[data-Y]`, `&:hover`.
- **Responsive `@media` overrides are co-located** inside the rule they affect
  (nested), not collected at the bottom. An exception is a condition that
  spans several rules, like the no-JS menu in `components/shell.css`.

### Fills
- **Pastels** (`--p-*`, `TILE_TINTS`: butter, mint, apricot, pink, lilac) are
  for general tiles and use dark ink in both themes.
- **Each app has its own page fill**, separate from the pastels: `--app-<id>`,
  `--app-<id>-ink` and `--app-<id>-muted` in both theme blocks of `tokens.css`.
  `.fill-dph-hned`, `.fill-evens` and `.fill-patrin` (`components/tile.css`)
  apply them and re-point `--text` / `--muted`. An app's `tint` in `apps.ts` is
  an `AppTint`, not a pastel.

### Inline styles
- **No `style="..."` attributes in `.astro` markup.** Move layout/visual rules
  into scoped `<style>` blocks under the component.
- **One exception**: passing a *dynamic value* via a CSS custom property,
  e.g. ``style={`--vt-name: ${transitionName};`}`` on an app tile. Pure variable
  declaration, not a property override; the rule that reads it lives in CSS.

### Animation & motion
- **All transitions gate on `prefers-reduced-motion`.** Add a
  `@media (prefers-reduced-motion: reduce) { transition: none }` block for
  any rule with a `transition`.

### Misc gotchas
- `currentcolor` is **lowercase** per spec (not `currentColor`). Stylelint's
  `value-keyword-case` would flag it; we hand-fix.
- Quote multi-word *and* single-word font names in `font-family` for
  consistency (`"Menlo"`, not `Menlo`).
- Border-radius pill shape uses `9999rem`, not `999px` (rem-first).
- iOS Safari chrome bands: two `<meta name="theme-color">` tags gated by
  `prefers-color-scheme` — light `#f7f9fd`,
  dark `#10131e` (the sRGB hex of each theme's `--bg`). Small scripts in
  `BaseLayout` and `ThemeToggle` sync them to the resolved `data-theme`. Pair with `viewport-fit=cover`; fixed UI uses
  `env(safe-area-inset-{top,bottom})`.

---

## HTML / semantic rules

Prefer the correct element over a `<div>` with classes:

- `<nav aria-label="…">` for navigation containers.
- `<main>` for the primary page content (one per page).
- `<article>` for each project / experience / work card.
- `<h1>`–`<h6>` for section headings (`.heading-1` → `<h1>`, `.heading-2` → `<h2>`,
  `.tile-title` → `<h3>`). `.display` is visual only: the contact panel uses it
  on an `<h2>`.
- `<p>` for prose paragraphs (body copy, taglines).
- `<ul>/<li>` for lists of items (app tiles, jobs, company logos, menu links).
- `<button type="button">` for interactive controls (theme toggle, menu
  trigger) — never a styled `<div>`. Expose state via `aria-pressed` /
  `aria-expanded`. Exception: a toggle whose label names the target state (the
  theme toggle's "Switch to … theme") does not use `aria-pressed`.
- `<a href="…">` for navigation. If something *looks* clickable, it should be
  a real anchor or button — no inert `<span>` masquerading as a link.

Decorative SVGs get `aria-hidden="true"` and `focusable="false"`.

---

## Content & data

- **Project / experience / company content** lives in Content
  Collections under `src/content/`. Validated by Zod schemas in
  `src/content.config.ts` (the legacy
  `src/content/config.ts` was removed in v6 — see "Stack at a glance").
- **Site-level prose** (hero copy, section headings, contact links, footer)
  lives in `src/data/site.ts` as one big typed object. Components import
  from `SITE`. App and case-study prose lives in `src/data/apps.ts`,
  `evens.ts`, `patrin.ts` and `vatnow.ts`.
- **Display formatting** (interval strings, list joining, fill class)
  lives in `src/data/format.ts`. Add helpers there rather than inline.
- **Helper style:** define module-level helpers as arrow-function
  expressions (`export const fn = (x): T => …`), not `function`
  declarations. Single-expression bodies stay concise; use a block body
  only when there's branching or local state.
- Project frontmatter: `status`, `kind`, `tech[]`,
  `bentoSize`, `featured`, `startDate`/`endDate`, `sticker.{tone,text}`,
  `homeLabel`, `earlierLabel`, `year`. See `src/content.config.ts`.
- Experience frontmatter: `company`, `title`, `intervals[]`, `location`,
  `tech[]`, `nda`, `summary`, `heading`, `roleLine`, `homeRole`, `lead`,
  `tile`, `tint`, `order`. `summary`, `roleLine`, `lead` and `tile` are
  required, as are `company`, `title` and `intervals`.

---

## Astro-specific gotchas

- `<script>` blocks in `.astro` files compile to **ES modules**, which are
  deferred by default. Do **not** wrap their bodies in `DOMContentLoaded` —
  the document is already parsed when the module runs. `is:inline` scripts are
  not modules; they are for code that must run before paint.
- `NodeListOf<T>` doesn't implement `Symbol.iterator` under Astro's TS lib
  config. Wrap in `Array.from(…)` before `for…of`.
- Astro Content Collections use the `glob()` loader from
  `astro/loaders`. Render MDX bodies via `const { Content } = await render(entry)`.
- Astro Image — `<Image>` with explicit dimensions is the canonical path.
  Sharp is auto-installed.
- `compressHTML` stays `true` in `astro.config.mjs`: the Astro 7 default (`"jsx"`)
  drops the spaces between inline elements.
- The Astro 7 compiler scopes nested descendants in a component `<style>` less
  tightly, so nested rules can reach into child components.

---

## Workflow

### PRs and review
- One coherent change per PR. The branch naming convention is
  `<kind>/<short-slug>` (`fix/responsive`, `chore/repo-hygiene`,
  `feat/v2-redesign-source`).
- Merge style: **squash**. Matches the repo's existing history.
- **CodeRabbit reviews every PR.** After `gh pr create`, do **not** call
  `gh pr merge` immediately — merging before the bot finishes logs
  "Review failed - the pull request is closed" and wastes the review.
  Wait for the bot.
- **Rate-limit escape:** if CodeRabbit is rate-limited or stuck "in
  progress" for many minutes, skip waiting and continue with the next
  task. The user has explicitly authorised this.
- On review findings: verify each against current code; fix valid ones,
  skip invalid ones with a brief reason; commit + push.

### Commits
- Imperative subject (`fix: …`, `refactor(css): …`, `feat: …`).
- Body explains *why* over *what* — the diff already shows the what.
- Include a `Co-Authored-By:` line naming the model that did the work when
  an agent did it.

### Build & verify
- `yarn check:astro` — Astro type/diagnostic check.
- `yarn check:ts` — TypeScript only.
- `yarn check:lint` — Biome lint + format. Auto-fix with `yarn check:fix`.
- `yarn check:code` — runs all three above in sequence. The CI workflow
  (`.github/workflows/check.yml`) runs this on every PR.
- `yarn build` — production build (also catches MDX/schema errors).

Biome's `noUnusedImports` and `noUnusedVariables` rules are turned off
for `.astro` files via a `biome.json` override: Biome can't see
template-only usage of imports and props in Astro frontmatter, so the
rules would otherwise emit a wave of false positives.

### What *not* to do
- Don't merge a PR before CodeRabbit finishes (unless rate-limited).
- Don't add React or React-based packages "for one tiny thing."
- Don't add `min-height` to cards to enforce row alignment — that's grid's job.
- Don't write inline `style=""` attributes; use scoped `<style>`.
- Don't add a breakpoint beyond 45rem and 66rem without a concrete reason.
- Don't reintroduce React (no `@astrojs/react`). v2 is deliberately
  vanilla-script-island only.
- Don't fabricate URLs or generate documentation files unless explicitly
  asked.

---

## When you're stuck

- "Where does this style live?" → look in `src/styles/global.css` for the
  partial map, then open the right partial. Component-local tweaks are in
  the relevant `.astro`'s `<style>` block.
- "Where does this copy come from?" → `src/data/site.ts` for site prose, the
  other `src/data/` files for apps and case studies,
  `src/content/<collection>/<slug>.mdx` for project/experience/company data.
- "Why does this class exist?" → `git log -p -- src/styles/<file>` plus
  the diff that introduced it.
