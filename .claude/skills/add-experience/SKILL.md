---
name: add-experience
description: Scaffold a new experience MDX entry under src/content/experience/ with valid frontmatter matching the Zod schema in src/content.config.ts. Use when the user wants to add a job, role, freelance period or return stint.
---

# /add-experience

Scaffold an experience entry for the Content Collection at
`src/content/experience/`. The schema is in `src/content.config.ts`
(`experience`). `intervals` is an array of
`{ start: Date, end: Date | "present" }`.

## One file per stint

Each role gets its own file. A return to a previous employer is a new
file too (see `partners-bank-2021.mdx` and `partners-bank.mdx`), with a
`heading` such as "Partners Bank, again".

**Schema-required (Zod will reject the build without these):**

- **company** — display name.
- **title** — role (e.g., "Mobile Engineer").
- **intervals** — at least one `{ start, end }` pair. `end: present`
  if it's the current role. The homepage shows only the first one.
- **summary** — one sentence, shown on the homepage.
- **roleLine** — follows the years on `/experience`
  ("mobile engineer, Prague").
- **lead** — opening sentence on `/experience`.
- **tile** — `butter | mint | apricot | pink | lilac`.

Plus:

- **Slug** — filename without `.mdx`, kebab-case. It's the anchor the
  homepage links to (`/experience#<slug>`).
- **Body** — MDX prose below the frontmatter, 2–4 sentences. Don't
  repeat the lead.

**Worth asking anyway (optional, but visible):**

- **homeRole** — follows the years on the homepage ("front-end").
- **heading** — display name when it differs from `company`.
- **tech** — list for the "Built with …" line. Defaults to `[]`.
- **order** — `0` is the current role and earlier roles grow upward.

**Not rendered today (skip unless the user asks):** `location`, `nda`,
`tint`.

## Writing the file

Create `src/content/experience/<slug>.mdx`:

```mdx
---
company: <Display name>
title: <Role>
intervals:
    - start: YYYY-MM-DD
      end: YYYY-MM-DD            # or `present`
tech:
    - <tech>
    - <tech>
summary: "<one-line summary>"
roleLine: "<role, city>"
homeRole: "<short role>"
lead: "<opening sentence>"
tile: <butter|mint|apricot|pink|lilac>
order: 0
---

<prose body>
```

Dates are real YAML dates (no quotes), `present` is the literal
unquoted word. `order` grows from the current role (`0`) to older ones;
`/experience` lists newest first and the homepage oldest first.

## After writing

1. `yarn check:astro` — catches schema drift immediately.
2. Both the homepage experience section and `/experience` will pick
   the entry up from the collection. No manual wiring.
3. The homepage timeline has four columns, so a fifth role wraps.

## Anti-patterns

- Don't put company copy in `src/data/site.ts` — that file is for
  site-level prose only. Experience copy lives in the MDX.
- Don't add the entry to a hand-written list anywhere; both consumers
  read the collection.
- Don't change `order` without coordinating with the user — it
  re-shuffles the timeline.
