# CONTENT.md — Copy editing kit for chomat.tech

A self-contained brief for rewriting/updating any text on the site. **Hand the whole
file to an LLM** (or use it yourself) and you won't need to re-analyze the codebase.

> Scope: this file is about **words**. For *adding* a new project/experience/section
> (scaffolding + schema), use the `/add-project`, `/add-experience`, `/add-section`
> skills instead. For visual/CSS rules see `AGENTS.md`.

---

## 0. How to use this

1. Find the text you want to change in the **Content map** (§3) → it tells you the
   exact file + field.
2. Paste this whole file into an LLM, then add your request (template in §7).
3. The LLM returns edited file(s). Run `yarn build` — if frontmatter is valid and no
   `SITE` key was dropped, it passes. Then `yarn dev` to eyeball.

---

## 1. Who it's for & the voice (don't relitigate)

- **Subject:** Daniel Chomat — senior React Native / mobile product engineer. Six years across fintech, healthcare, startups, agency.
- **Audience:** **broad personal brand** — balanced, identity-first. NOT a single
  hiring or freelance funnel. Speak to peers, clients, and the curious alike.
- **Voice:** **first person** ("I build…", "I shipped…"). Confident, tight, warm.
  Terse over flowery. Salvage warmth ("worked like a charm") but cut filler
  ("QA gurus", emoji headings).
- **Settled decisions — keep unless Daniel revisits:**
  - **No location, clock or availability / "open to freelance" text on the site.**
  - **No "Canada" / relocation messaging.** (Old Sanity bio + LinkedIn still say it;
    it was deliberately dropped.)
  - **"Six years (2019→)" framing.** Timeline = 4 entries (Refresh → Partners Bank →
    Freelance → Partners Bank again). Earlier roles (Unicorn 2017, 2018–19 freelance)
    are never timeline entries.
  - **Languages = `EN / ES / CZ` in the footer, no proficiency labels, no French.**

---

## 2. Where copy lives — two layers

1. **`src/data/site.ts`** — site-level strings (hero, section headings, CTAs,
   metadata, 404, footer). One big `SITE` object, `as const`. **Edit string values
   only — never rename/remove keys** (components depend on them). App and
   case-study prose is in `src/data/apps.ts`, `evens.ts`, `patrin.ts` and `vatnow.ts`.
2. **`src/content/` MDX + JSON** — per-item content with YAML frontmatter:
   - `projects/*.mdx` — "Earlier work" on `/experience`
   - `experience/*.mdx` — roles (body + frontmatter)
   - `companies/*.json` — company logo row on `/experience`, company chips on the homepage

The facts in the MDX were migrated from the original Sanity CMS (a one-time export, not kept
in the repo) plus **LinkedIn** (`cz.linkedin.com/in/danielchomat`) and the old live site —
the **migrated MDX is now the source of truth**. **Never invent facts** — pull from the
existing content, Daniel's LinkedIn, or ask Daniel. (Old CMS data is re-exportable from
Sanity if a fact needs re-checking.)

---

## 3. Content map — what you see on the page → where it comes from

### Homepage (`/`)

| On screen | Source |
|---|---|
| Browser tab title / meta description | `site.ts → meta.title`, `meta.description` |
| OG share-card text | `site.ts → homeHero.name`, `meta.ogTagline`, `meta.ogLocale` |
| Nav labels and button | `site.ts → shell.homeNav`, `shell.cta` |
| Hero | `site.ts → homeHero.*` |
| App names, statuses, blurbs | `apps.ts → APPS[]` |
| "Right now" tiles | `site.ts → homeNow.*` |
| Apps section heading, day-job tile, link | `site.ts → homeApps.*` |
| Experience heading, intro, career storage text | `site.ts → homeWork.*` |
| Career blocks and the jobs under them | each `experience/*.mdx`: `company`, `heading`, `intervals`, `homeRole`, `summary`, `tech`, `tile` |
| Company chips | `companies/*.json` (`name`) |
| Tech section | `site.ts → homeTech.*` (lists are the `TECH_*` constants) |
| Contact panel | `site.ts → contactSection.*` |
| Footer | `site.ts → siteFooter.*` |

### Experience page (`/experience`)

| On screen | Source |
|---|---|
| Page title/description, heading, intro | `site.ts → experienceStory.*` |
| Role tiles | each `experience/*.mdx`: `heading` or `company`, `intervals`, `roleLine`, `tile` |
| Role text | `experience/*.mdx`: `lead`, **body**, `tech` |
| "Earlier work" | `projects/*.mdx` with `earlierLabel`: `title`, `earlierLabel`, `year` |
| Company names/logos | `companies/*.json` (`name`, `logo`) |

### Other pages

| Page | Source |
|---|---|
| `/apps` | `site.ts → appsPage.*`, `apps.ts` (`APPS`, `EARLY_APPS`) |
| `/evens/case-study`, `/patrin`, `/vatnow` | `evens.ts`, `patrin.ts`, `vatnow.ts` (plus `apps.ts`) |
| `/evens` (product page) | static HTML in `public/evens/` |
| `/404` | `site.ts → lostPage.*` |

---

## 4. Render rules & constraints (so edits don't break layout)

- **`summary` vs body:** experience `summary` shows on the homepage; `lead` and the
  MDX **body** show on `/experience`. Don't repeat the lead in the body.
- **Projects show only on `/experience`**, and only with `earlierLabel` set. Their
  `tagline` and body aren't rendered.
- **Length guides:** experience bodies 2–4 sentences; app blurbs and one-liners one
  short sentence.
- Use `&nbsp;` in MDX bodies to keep tight pairs together (e.g. `React&nbsp;Native`)
  so they don't wrap.

---

## 5. Frontmatter schema (valid values — build fails otherwise)

Canonical schema: `src/content.config.ts`.

**projects/\*.mdx**
```yaml
title: string                 # required
tagline: string               # required (short line)
status: shipped|building|archived|private   # required
kind: personal|client         # required
client: string                # client work only
tech: [string, ...]
year: string                  # e.g. "2024", "21–23"
earlierLabel: string          # set to list it under "Earlier work"
order: number                 # lower = first
# Valid but not rendered today; keep them when editing a file:
bentoSize: sm|md|lg|xl
featured: boolean
sticker: { tone: butter|sage|rose|sky|lavender|teal, text: string }
homeLabel: string
```

**experience/\*.mdx**
```yaml
company: string               # required
title: string                 # required
intervals:                    # required, ≥1; "present" = current role
    - { start: YYYY-MM-DD, end: YYYY-MM-DD | present }
location: string
tech: [string, ...]
nda: boolean
summary: string               # required, one sentence (homepage)
heading: string               # only when it differs from company
roleLine: string              # required, e.g. "mobile engineer"
homeRole: string              # e.g. "front-end"
lead: string                  # required, one sentence (/experience)
tile: butter|mint|apricot|pink|lilac   # required
tint: butter|sage|rose|sky|lavender|mint|blossom|coral|peach|lime|teal|""
order: number                 # 0 = current, grows downward
# body: 2–4 sentence MDX below the ---
```

**companies/\*.json** — `{ "name": string, "logo": string, "url": string, "order": number }`
(only `name` is required).

---

## 6. Voice examples (before → after)

- "Built the first Czech app-only bank." → "I helped build the first Czech app-only
  bank — then came back to ship the next version."
- "Experimenting with small mobile apps…" → "Small mobile apps in evenings and weekends —
  parenting, travel, and everyday utilities. Simple, focused, useful."
- "Reads more than they should." → "I read more than I should."

---

## 7. Paste-ready prompt

```
You are editing copy for chomat.tech, Daniel Chomat's personal site. The CONTENT.md
brief below is your only context — do not ask to read the codebase.

Rules:
- Voice: first person, broad personal brand, tight + warm (CONTENT.md §1).
- Do NOT invent facts; use only what I give you or what's in the brief. Flag anything
  you're unsure about instead of guessing.
- Keep the settled decisions (no Canada, "six years" framing, EN/ES/CZ languages).
- Change string VALUES only in site.ts — never keys. Keep frontmatter enums valid (§5).
- Respect render constraints (§4): summary vs body, which project fields are visible.

Output: for each file, give the full new file contents OR exact find/replace blocks.

--- CONTENT.md ---
<paste this whole file>
--- END ---

What I want to change:
<<< describe the change — e.g. "rewrite the hero lead to open with mobile",
    "update the Right now tiles: I just started at <Company>", "add a project: …" >>>
```
