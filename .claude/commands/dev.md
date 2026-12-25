---
description: Multi-agent development workflow — analyze, architect, implement, review, test
argument-hint: <task description or "review" / "test">
---

> Stack: Astro 6 + TypeScript + vanilla CSS with @layer, Yarn, Biome
> AGENTS.md: AGENTS.md
> Validation: yarn check:code
> Narrow validation: yarn lint && yarn check:ts
> Package manager: yarn
> No React — vanilla <script> islands only

$ARGUMENTS

> Model recommendation: run features from an Opus (or stronger) session — the session model powers the Manager's plan and briefs. Each agent's own model is pinned in its frontmatter (see ~/.claude/agents/) regardless of session model.
> Sonnet is fine for /dev review or /dev test.

Read ~/.claude/skills/dev/SKILL.md and follow its instructions exactly.
