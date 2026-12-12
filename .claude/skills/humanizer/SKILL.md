---
name: humanizer
description: |
  Rewrites Carb Fueling site copy (FAQ articles, landing pages, footer, SEO meta, longer UI
  texts) in one given language so it stops reading as AI-written, without changing what it
  says. Use for a humanizer pass on a content file or passage; needs the language (pl, en, de,
  es, it) and, for an FAQ article, its fact card from docs/humanizer/facts/.
---

# Humanizer for Carb Fueling site copy

This is the project's entry point to the upstream humanizer skill (blader/humanizer, vendored in
`core.md`, see `UPSTREAM.md`). The upstream skill removes AI-writing patterns from English prose and is
allowed to add detail and reshape text. Here the copy is reference and advice text about physiology and
about an app, written in Polish first and machine-translated into the other languages, so the
project rules below narrow what the core allows: **the meaning must stay exactly the same**.

## Inputs

- **Language**: `pl`, `en`, `de`, `es` or `it`. One run handles one language.
- **The text**: a file path (file mode) or a pasted passage. Content files are
  `src/faq/articles/<lang>/<slug>.tsx`, `src/landing/Landing.<lang>.tsx`, the `<lang>` table of
  `src/i18n/strings.ts` (footer `ft*` keys and longer help texts) and the SEO meta in
  `scripts/build-static.mjs`. `src/faq/registry.ts` is never edited here (see `references/project.md`).
- **Fact card** (FAQ articles): `docs/humanizer/facts/<slug>.yaml`, written by the `fact-extractor`
  agent. It lists every claim, number, qualifier, link and image the article carries. When there is
  none, read the claims off the original text yourself before editing.

## Read, in this order

1. `core.md`: the upstream patterns §1 to §26 and its process ("How to work"). Pattern ids in reports
   use its numbers (`§1`, `§8`, ...).
2. `references/project.md`: house rules for every language. Its **Meaning** rules are absolute.
3. `references/<lang>.md`: the language overlay: punctuation norms, that language's own tells (ids like
   `PL-C3`, `PL-A1`), form of address, things that are not tells, and the glossary (generated from
   `src/content/glossary.ts`).

If `references/<lang>.md` does not exist, stop and say so: the core's word lists and punctuation rules
are English, and running them alone on another language does damage. Adding a language means adding
its overlay file; nothing in this file changes.

## Precedence

When two sources disagree, the higher one wins:

1. The **Meaning** rules and the **Do not touch** list in `references/project.md`. Nothing overrides
   them, including an overlay or a pattern that "calls for cutting".
2. `references/<lang>.md`.
3. The rest of `references/project.md`.
4. `core.md`.

Known conflicts, already decided:

| core.md says                                                                                | here                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| How to work, step 2: "Where the text is generic, add a specific detail you know to be true" | Never add a fact, number, example, reason or consequence. A vague sentence is listed for the author ("vague: author decision") and left as it is, or said more simply with the same content. |
| §8: no em or en dashes at all                                                               | The language's dash limit: EN none in prose, PL/DE/ES/IT at most one pause dash per paragraph. Ranges (`15-20%`, `2–3`) are not pause dashes and keep their form.                            |
| §21: straight quotes                                                                        | EN keeps straight `"…"`. PL `„…”`, DE `„…“`, ES/IT `«…»`.                                                                                                                                    |
| §20: arrows as decoration                                                                   | The `→` at the end of a call-to-action link stays.                                                                                                                                           |
| §12, §16 word lists                                                                         | English only. Other languages use their overlay's lists. The structural patterns (§1 to §11, §13 to §15, §17 to §25) apply in every language, judged by the overlay's examples.              |
| §26 (writing for the wrong reader)                                                          | Does not apply: site copy is not a reply.                                                                                                                                                    |
| Voice: "you may add a reaction where the writer would"                                      | No. FAQ and landing copy is reference and advice text: plain, friendly, second person. Keep jokes that are already there; add none.                                                          |
| File mode: "merge or split paragraphs, change structure"                                    | Only as `references/project.md` allows (no claim crosses a link, an image or a paragraph boundary it did not cross before).                                                                  |

## Process

Follow the core's "How to work" with these additions:

1. **Before editing**, list the claims (from the fact card, or read them off the text): what each
   sentence asserts, its numbers, hedges, scope words, modality and, for the app, who does what.
2. **Mark the tells** by id: `§n` from the core, `PL-…`/`DE-…` from the overlay. Weak-alone patterns
   need company in the same paragraph.
3. **Rewrite** text nodes only (see JSX safety in `references/project.md`).
4. **Check the draft** sentence by sentence against the list from step 1: every claim still there,
   nothing narrowed, broadened, strengthened, weakened or added. Then check punctuation, address and
   glossary against the overlay. Then read it aloud in the target language.
5. **Run the deterministic checks**: `npm test -- src/content` (quotes, dashes, address, glossary,
   cross-language numbers and links, h1 = registry title) and `npx tsc -b`. Once the change is
   committed, `node scripts/content-diff.mjs --base <base>` must report no difference in numbers,
   links, images, URLs or sources lines.

## Output

- **File mode**: write only the final text into the file. Then report: tells found (by id, with counts),
  proposed registry title/description changes (never applied by you), the "vague: author decision"
  list, and the self-check from step 4. When run by the `writer` agent, the report goes where the
  agent's instructions say.
- **Pasted text**: return the final rewrite and the same report.
