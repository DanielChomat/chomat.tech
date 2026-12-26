---
name: add-project
description: Scaffold a new project MDX entry under src/content/projects/ with valid frontmatter that matches the Zod schema in src/content.config.ts. Use when the user wants to add a portfolio project (shipped, building, archived, or private).
---

# /add-project

Scaffold a new project for the Content Collection at
`src/content/projects/`. The schema is in `src/content.config.ts`
(`projects`). If the schema has changed, trust the schema, not this doc.

Projects show only in "Earlier work" on `/experience`
(`src/components/experience/EarlierWork.astro`). For an app on the
homepage or `/apps`, edit `src/data/apps.ts` instead.

## Schema-required (Zod will reject the build without these)

- **title** — displayed name (e.g., "Walletory").
- **tagline** — one short line. Required, but not rendered.
- **status** — one of `shipped`, `building`, `archived`, `private`.
- **kind** — `personal` or `client`.

Plus you need:

- **Slug** — filename without `.mdx`, kebab-case. Becomes the entry
  id. Not a frontmatter field.

## Needed to show up (ask for these)

- **earlierLabel** — the line next to the title. Without it the project
  isn't listed anywhere.
- **year** — short label (`2023`, `21–23`).
- **order** — default `0`. Lower numbers come first.

Only `title`, `earlierLabel` and `year` are rendered, sorted by `order`.

## Valid but not rendered (skip unless the user asks)

`client`, `tech`, `links.{live, repo, caseStudy}` (`live` and `repo` are
URL-validated, so `live: "TBD"` breaks the build), `cover`, `bentoSize`,
`featured`, `sticker`, `homeLabel`, `startDate`, `endDate`.

## Writing the file

Create `src/content/projects/<slug>.mdx` with this shape:

```mdx
---
title: <Title>
tagline: "<one-liner>"
status: <shipped|building|archived|private>
kind: <personal|client>
earlierLabel: "<short description>"
year: "<short>"
order: 0
---

<prose body — 2–4 sentences, not rendered>
```

Quote string values that contain `:`, `#`, or smart quotes. Drop any
optional field you don't need rather than leaving it empty.

## After writing

1. Run `yarn check:astro` — it will surface schema errors immediately.
2. Tell the user the file path and that it appears under "Earlier work"
   on `/experience`.

## Anti-patterns

- Don't add a project to a hand-written list — `EarlierWork.astro`
  reads the collection.
- Don't invent fields that aren't in the schema; if the user wants
  metadata that doesn't exist, propose extending the schema in
  `src/content.config.ts` first and stop.
