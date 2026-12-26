---
name: add-section
description: Scaffold a new homepage section under src/components/home/ — creates the .astro file with the project's standard structure, a typed copy block in SITE, registers it in src/pages/index.astro, and optionally adds a nav entry. Use when the user wants a new top-level homepage section (a peer of Now / Apps / Work / Tech / Contact).
---

# /add-section

Scaffold a peer section for the homepage. Follows the conventions in
`AGENTS.md` and the existing sections under
`src/components/home/`.

## Required information

Ask the user for:

- **Section name** (PascalCase, e.g., `Writing`). The component is
  `<Name>Section.astro` and the SITE key `home<Name>`.
- **Section anchor** (kebab-case, e.g., `writing`). Used as the
  section `id` and the nav `href`.
- **Heading** and **intro** — what the section says.
- **Add to nav?** — boolean. If yes, append to `SITE.shell.homeNav`.

## Files to touch

1. **`src/data/site.ts`** — add a typed copy block:

   ```ts
   homeWriting: {
       heading: "Notes",
       intro: "…",
   },
   ```

2. **`src/components/home/<Name>Section.astro`** — match the existing
   sections' shape:

   ```astro
   ---
   import { SITE } from "../../data/site.ts";

   const { heading, intro } = SITE.homeWriting;
   ---

   <section class="wrap section" id="writing">
       <div class="section-head">
           <h2 class="heading-2">{heading}</h2>
           <p class="lede">{intro}</p>
       </div>

       <!-- section body — tiles, list, whatever fits -->
   </section>
   ```

   - Use `<h2>` for the section heading (not `<h3>`).
   - Use `<article>` for each repeated item if the section is a list.
   - **No inline `style=""`** — scoped `<style>` only. The one
     allowed exception is dynamic CSS custom properties (e.g.,
     ``style={`--vt-name: ${transitionName};`}``).
   - Section-local visual tweaks go in a scoped `<style>` block. Shared
     styles stay in `src/styles/`.

3. **`src/pages/index.astro`** — import + render in `<main>`:

   ```astro
   import WritingSection from "../components/home/WritingSection.astro";
   ```

   Place `<WritingSection />` at the position the user wants. If unclear,
   default to *before* `<ContactSection />` (the closing section).

4. **`src/data/site.ts` → `shell.homeNav`** (only if user asked to add to nav):

   ```ts
   { label: "Writing", href: "#writing" },
   ```

## After writing

1. `yarn check:astro` — verifies imports + typed copy access.
2. `yarn build` — confirms the section renders in the static output.
3. If the section is in the nav, check the links still fit above 66rem and
   in the menu below it.

## Don't

- Don't add a section-specific stylesheet under
  `src/styles/components/` unless multiple sections need the same
  rules. Local tweaks belong in the scoped `<style>` block.
- Don't add a breakpoint beyond `45rem` and `66rem` (per AGENTS.md).
- Don't fight the `.wrap` `max-width: 77.5rem` cap. The section
  lives inside that container.
- Don't add `min-height` to cards to enforce row alignment — CSS
  Grid handles that.
