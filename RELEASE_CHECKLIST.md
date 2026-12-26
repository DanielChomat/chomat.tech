# chomat.tech v2 — release checklist

Updated 2026-12-26.

---

## Still to do by hand

### Manual testing

- [ ] **Lighthouse run** on `yarn build && yarn preview` — aim ≥95 on all
      four (Performance, Accessibility, Best Practices, SEO). Run in an
      incognito Chrome window.
- [ ] **Real-device cross-browser test** — Safari macOS + iOS, Chrome,
      Firefox. iOS Safari is the one that bites: backdrop-filter,
      `:has()`, dynamic viewport units (`100dvh`).
- [ ] **Mobile widths** — iPhone SE (375 px) and a large Android. Watch
      for horizontal scroll, app-icon overlap in the hero, site-nav cramping.
- [ ] **Keyboard-only tab-through** every page — site nav and its menu
      (below 66rem), theme toggle, hero name and app picker, 404 phone,
      every link. Focus rings should be visible at every stop.
- [ ] **Dark mode every page, every section** — toggle once to confirm
      no flash on reload (the `BaseLayout` bootstrap script handles this,
      but verify after deploy).
- [ ] **Color contrast in dark mode** — use the browser devtools contrast
      checker on body text + muted text, including on the pastel tiles.

### Accounts / external

- [ ] **DNS** — `chomat.tech` points to prod host, `www` redirect (or
      vice-versa), TTLs set sanely.
- [ ] **SSL** — cert valid, auto-renewing.
- [ ] **`yarn npm audit`** — review high/critical findings; accept the
      ones worth taking.
- [ ] **Resume PDF** — if Puppeteer route is wired, run it once and
      verify the output looks right before launch. (No React; use Puppeteer.)
- [ ] **Final content sweep** — read every public string out loud. No
      typos, no stale dates.

### Launch day

- [ ] **Final `/verify` + `/review` pass** on HEAD.
- [ ] **Open the merge-to-prod PR** — wait for CodeRabbit review before merging.
- [ ] **First post-deploy smoke test**: every nav link, dark/light
      toggle, mobile menu open/close, 404 page, sitemap loads,
      `/og.png` returns 200.
- [ ] **Submit sitemap to Google Search Console**.

---

## Completed

- ✅ One `<h1>` per page and no skipped heading levels
- ✅ Curly quotes in site copy
- ✅ Per-page titles and descriptions
- ✅ Skip link to `<main>` on every page
- ✅ No decorative glyphs inside links or buttons
- ✅ Non-breaking spaces in brand names
- ✅ Balanced headings and tabular figures on year columns
- ✅ Open Graph + Twitter meta in `BaseLayout.astro`
- ✅ Canonical URL in `BaseLayout.astro`
- ✅ `robots.txt` references sitemap (dynamic via `Astro.site`)
- ✅ JSON-LD `Person` schema in `<head>`
- ✅ `apple-touch-icon.png` (180×180) in `public/`
- ✅ `site.webmanifest` in `public/`
- ✅ `netlify.toml` with security headers (HSTS, nosniff, DENY, Referrer-Policy, Permissions-Policy)
- ✅ Cache headers (`/_astro/*` immutable, HTML no-cache, icons 30-day)
- ✅ Satori-rendered OG image route (`src/pages/og.png.ts`)
- ✅ Company logos wired into Companies strip (Partners Bank, Walletory, Purple Next, Refresh)
