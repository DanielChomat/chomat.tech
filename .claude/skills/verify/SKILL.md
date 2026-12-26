---
name: verify
description: Run check:astro + check:ts + build + biome and report the errors. Use before committing or pushing a branch.
---

# /verify

One-shot pre-push gate for chomat.tech. Catches the things that break
CI.

## Steps

1. **Astro type check**

   ```bash
   yarn check:astro
   ```

   Fails on missing exports, bad prop types, wrong Content Collection
   shapes. Hard error — stop here if it fails.

2. **TypeScript check**

   ```bash
   yarn check:ts
   ```

   Hard error — stop here if it fails.

3. **Production build**

   ```bash
   yarn build
   ```

   Catches MDX schema mismatches, missing slugs, broken imports the
   type checker can't see. Hard error — stop here if it fails.

4. **Biome (lint + format)**

   ```bash
   yarn check:lint
   ```

   Report every `error` and `warning`. `biome.json` already turns the
   unused-import and unused-variable rules off for `.astro` files.

## What this skill does not do

- It does not auto-fix. If you want fixes, run
  `npx biome check . --write` yourself and re-verify.
- It does not run tests — this repo has none yet.
- It does not push, commit, or open PRs. Use it as a gate; the user
  decides what's next.

## Output shape

After running, report:

- `check:astro`: pass / fail (and the diagnostic count if non-zero)
- `check:ts`: pass / fail
- `yarn build`: pass / fail (and which page failed if any)
- `biome`: error count and warning count

Keep it under ~10 lines unless something failed.
