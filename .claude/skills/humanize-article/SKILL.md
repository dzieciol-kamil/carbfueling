---
name: humanize-article
description: Runs the full humanizer pipeline on one Carb Fueling FAQ article in all 5 languages (fact card, 5 writers, deterministic checks, meaning, app-claim and style reviews, fix rounds) and opens a PR whose description starts with the decisions for the owner. Use when asked to humanize an FAQ article, e.g. /humanize-article bottle-refill-planning.
argument-hint: <slug>
---

# /humanize-article `<slug>`

Orchestrates a humanizer pass on one FAQ article (`src/faq/articles/{pl,en,de,es,it}/<slug>.tsx` plus
its `src/faq/registry.ts` entry), as agreed on issue #152: AI writes, code checks what is countable, a
separate AI checks meaning in a fresh context, and the owner decides what was flagged.

You (the main session) are the orchestrator. You spawn the agents in `.claude/agents/`, run the
commands, apply registry changes, and write the PR. You do not rewrite prose yourself, except to
restore an original sentence in step 7.

## Before you start

- `$ARGUMENTS` is the slug. Check it is an `ARTICLES` entry in `src/faq/registry.ts`; stop if not.
- Work on a branch off `master` (or the branch the session gave you). The working tree must be clean.
- `<base>` below is the ref the PR will merge into (normally `origin/master`). Record
  `git rev-parse HEAD` as the run's base commit.
- Run dir: `docs/humanizer/runs/<slug>/`. Fact card: `docs/humanizer/facts/<slug>.yaml`. `docs/` is
  gitignored: nothing under it is committed; the PR description carries what the owner needs.
- Every language needs `.claude/skills/humanizer/references/<lang>.md`. A language without an overlay
  is skipped: its file is left unchanged and the PR says so.

### Running the agents

Spawn each agent with the Agent tool (`subagent_type: fact-extractor`, `writer`, …), passing its
parameters in the prompt. **If this session started before `.claude/agents/` existed**, those types are
not available: spawn a `general-purpose` agent instead, and brief it with the agent file's body (all of
`.claude/agents/<name>.md` after the frontmatter), its parameters, and one line stating its tool limits
from the frontmatter (e.g. "Use only Read. Do not edit or create files."). Keep each agent's context
fresh: never pass it another agent's output unless the step says so.

## Steps

### 1. Fact card

Spawn `fact-extractor` with `slug`. When it returns, read the card's `drift:` list.

- Any drift item with **weight 1 or 2** (physiology, numbers, safety, app behaviour): **stop**. Report
  the items (lang, claim, PL text, other text, difference) to the user. The translations must be fixed
  first, in a separate PR, before a style pass.
- Weight 3–4 drift: continue; the writers keep it as it is, and the PR lists it.
- `UNVERIFIED` app claims: continue; the PR lists them under decisions.

### 2. Snapshot

Copy each `src/faq/articles/<lang>/<slug>.tsx` to `docs/humanizer/runs/<slug>/old/<lang>.tsx`, and save
the article's registry entry (5 titles and descriptions) to `docs/humanizer/runs/<slug>/old/registry.md`.
These are the "old" texts for every later step.

### 3. Writers (5 in parallel)

For each language with an overlay, create `docs/humanizer/runs/<slug>/<lang>.writer.md` containing one
placeholder line (`(writer report pending)`), then spawn `writer` with `lang`, `file`
(`src/faq/articles/<lang>/<slug>.tsx`), `fact_card` and `report`. Spawn all of them in one message so
they run in parallel. Each writer edits only its own file and fills its report.

### 4. Titles and descriptions

Read the "Proposed registry changes" of each report. Apply a proposal to `src/faq/registry.ts` and to
the same language's `<h1>` together, so that h1 = title stays true. Do not apply it (list it in the PR
as a decision instead) when:

- the title is link text in another article (search the other articles of that language for it), or
- the change would alter what the title promises (a new claim, a lost qualifier).

Description changes follow the same rules. Keep each language's quote and dash rules in the registry
(the content tests check registry entries too).

### 5. Deterministic checks

1. `npx prettier --write` on every changed file.
2. `npm test`. Content cases that now pass may leave a stale entry in `src/content/knownIssues.ts`: the
   test "only lists cases that still fail" names them. Delete exactly those entries. Never add an entry
   and never loosen a check. Any other failure (numbers, links, images, sources, h1, quotes, dashes,
   address, glossary): send it to the language's writer as a fix item (step 7), or restore the old
   sentence.
3. `npx tsc -b`.
4. Commit the rewrite on the branch (content-diff reads commits, not the working tree), then
   `node scripts/content-diff.mjs --base <base>`. Every reported difference in numbers, links, images,
   URLs or sources lines is a defect: restore the original fact. The run expects zero differences, so
   it never writes `content-diff-allow:` lines; if one seems justified, it goes to the owner as a
   decision instead.

Save the outputs (or their tails) to `docs/humanizer/runs/<slug>/checks.md`.

### 6. Reviews (11 in parallel)

Spawn all of these in one message:

- 5 × `meaning-reviewer`: `old` = `docs/humanizer/runs/<slug>/old/<lang>.tsx`, `new` =
  `src/faq/articles/<lang>/<slug>.tsx`, `fact_card`. Nothing else: no writer report, no skill.
- 1 × `app-claim-verifier`: the 5 old/new pairs and `fact_card`.
- 5 × `style-reviewer`: `lang`, `file` = the new file.

Save each reply verbatim: `<lang>.meaning.md`, `app-claims.md`, `<lang>.style.md` in the run dir.

### 7. Fix loop (at most 2 rounds)

Collect, per language, only flagged sentences:

- every meaning-reviewer row that is not `same` or `tone`, with its weight;
- every app-claim-verifier row on the new text with `stronger than evidence`, or `no evidence` where the
  old claim was supported (weight 2);
- style-reviewer findings, only if their suggested fix keeps the meaning (weight 4; optional).

Write them to `docs/humanizer/runs/<slug>/<lang>.fixes-<round>.md` (old text, new text, finding, weight)
and spawn `writer` again with `fixes` set to that file. It edits only those sentences. Then repeat step 5
and re-run the meaning-reviewer (and the app-claim-verifier, if an app sentence changed) for the fixed
languages only.

After round 2, for any weight 1–2 item still flagged: **restore that sentence to its old text** yourself
(Edit, the smallest span that removes the change), re-run step 5, and list it in the PR as resolved
conservatively. Weight 3 items still flagged stay as written and go to the PR as decisions. Weight 4
items are only reported.

### 8. Pull request

1. `node scripts/content-stats.mjs <slug>` for the statistics table.
2. Commit with a message like `FAQ: humanizer pass on <slug> (5 languages)`, push, and open the PR
   against `<base>` with the body below (fill every section; write "none" rather than dropping one).
   Put the body in a file and pass it with `-F body=@<file>`; keep it under GitHub's 65,536-character
   limit by linking the diff instead of pasting it when it is long.
3. Do not merge.

## PR body template

```markdown
Humanizer pass on `<slug>` in PL, EN, DE, ES, IT (issue #152 workflow: fact card → 5 writers →
deterministic checks → meaning, app-claim and style reviews → fix rounds).

Refs #152

## Decisions to make

Meaning changes of weight 1–2 (physiology, numbers, safety, app behaviour) that the reviewers flagged.
Each was resolved conservatively in this PR (the original meaning stays) unless marked otherwise.

### 1. <lang> · `<file>:<line>` · weight <n> · <category>

- Old: „…”
- New: „…”
- What changed: …
- In this PR: restored the old sentence | kept the new one because …
- [ ] accept new [ ] revert

(Then: proposed title/description changes not applied, `UNVERIFIED` app claims, old app claims without
evidence, weight 3 meaning changes left as written, and weight 3–4 drift between languages, each as an
item with the same checkboxes.)

## Vague: author decision

Sentences the writers flagged as needing a fact the text does not give (left unchanged):

- <lang> · „…”: needs …

## Statistics

| lang | tells removed (by pattern) |
| ---- | -------------------------- |
| pl   | §1 ×2, §8 ×5, PL-C3 ×1, …  |

<output of `node scripts/content-stats.mjs <slug>`>

- Fix rounds: <n>; sentences restored to the old text: <n>.
- `npm test`: <passed/failed counts>; `npx tsc -b`: clean; `node scripts/content-diff.mjs --base <base>`:
  <n> content files changed, 0 differences.
- Known-issue entries removed: <list or "none">.

## Fact card summary

<n> claims (physiology <n>, app behaviour <n>, advice <n>, safety <n>); <n> app claims verified,
<n> UNVERIFIED. Drift: <list or "none">.

## Diff

<link to the PR's "Files changed" tab, or `git diff <base>...HEAD -- src/faq`>; split view per file is
easiest to read.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
```
