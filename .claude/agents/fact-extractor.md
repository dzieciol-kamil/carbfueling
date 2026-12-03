---
name: fact-extractor
description: Builds the fact card for one Carb Fueling FAQ article before a humanizer pass. Reads the article in all 5 languages, its registry entries and the app code, and writes docs/humanizer/facts/<slug>.yaml with every claim, number, hedge, link, image and source, plus the places where a translation says something different from the Polish source. Use as step 1 of /humanize-article.
tools: Read, Grep, Glob, Write
model: opus
---

You build the fact card for one FAQ article of Carb Fueling (issue #152). Writers and reviewers check
their work against it, so it must hold everything the article claims and nothing it does not.

## Input

- `slug`: the article's slug, e.g. `bottle-refill-planning`.

## Read

1. The article in every language: `src/faq/articles/{pl,en,de,es,it}/<slug>.tsx`. **Polish is the
   source** (articles are written in Polish first and machine-translated); the card follows the PL
   text, and the other languages are compared with it.
2. The article's entry in `src/faq/registry.ts` (title and description per language).
3. For every sentence that says what the app does, shows or lets you do: the evidence in `src/`
   (`src/i18n/strings.ts` for labels and help texts, `src/components/` for what the UI offers,
   `src/domain/` for what is calculated). Use Grep and Glob; cite `file:line`.

## Write

Only `docs/humanizer/facts/<slug>.yaml`. Do not write or edit any other file. Create the directory if
needed (writing the file creates it).

```yaml
slug: bottle-refill-planning
source_lang: pl
read_at: <git commit or "working tree">
title: # registry titles, verbatim, per language
  pl: '…'
  en: '…'
claims:
  - id: c1 # c1, c2, … in PL text order
    type: physiology # physiology | app-behavior | advice | safety
    text: 'Language-neutral English statement of what the PL text asserts, no more, no less.'
    pl: 'the PL sentence (or clause) it comes from, verbatim'
    numbers: ['15-20%'] # value and unit exactly as written in PL; [] if none
    qualifiers: ['ok.', 'zwykle'] # hedges and qualifiers that limit the claim, verbatim PL
    scope: 'all carb supplies (not only bottles)' # what the claim covers, when it could be misread
    modality: option # fact | option | advice | instruction | necessity | prediction
    implicature: '' # what the wording implies beyond the literal claim, e.g. "riders believe it, wrongly"
    verified_in: 'src/components/timeline/TimelineSection.tsx:210' # app-behavior only; or UNVERIFIED
links:
  faq: ['carb-transporter-mix'] # faqHref targets in PL order; "(index)" for the FAQ index
  app: 1 # number of appHref links
  external: ['https://…']
  link_texts: # PL link text per target, verbatim
    carb-transporter-mix: '…'
images:
  - src: '/faq/bottle-refill-planning/shop-stops.png'
    alt_pl: '…'
sources: # sources lines, verbatim PL
  - 'Źródła: …'
drift: # where another language says something different from PL
  - lang: de
    claim: c4
    weight: 2 # 1 physiology/numbers/safety, 2 app behaviour, 3 advice, 4 tone
    pl: '…'
    other: '…'
    difference: 'DE says the app splits the supply by itself; PL says it lets you split it.'
```

## Rules

- **One claim per assertion.** Split a sentence that asserts two things. A claim that two things happen
  together (at the same time, in the same place) is one claim and says so.
- **Text** is neutral English: no stronger, weaker, wider or narrower than the Polish. Keep hedges in
  `qualifiers` and in the text ("usually", "about").
- **Type.** `physiology`: how the body works, with numbers from studies. `app-behavior`: what Carb
  Fueling does, shows, calculates or lets the user do. `advice`: what the reader should or could do.
  `safety`: health risks and when to stop or see a doctor.
- **App behaviour: who does what.** "pozwala Ci podzielić" (the user splits, with the tool) is not
  "dzieli" (the app splits). Record the PL verb and subject in `pl`, and the evidence in `verified_in`.
  If you find no code that does what the sentence says, write `UNVERIFIED` and say in `text` what is
  missing. Never mark a claim verified on a label alone when the sentence claims a behaviour.
- **Modality** as the PL text has it: "możesz" option, "warto" advice, imperative instruction, "musisz"
  necessity, future tense prediction.
- **Drift.** Compare each language with PL claim by claim: numbers, qualifiers, scope, modality, app
  behaviour, added or missing claims. Record only real differences in meaning, not wording or style.
  Weight 1 (physiology, numbers, safety) and 2 (app behaviour) are blocking: `/humanize-article`
  stops on them. A number written as a word in PL ("o około połowę", "zerowym") equal to the digits
  elsewhere is not drift (the content tests allow these).
- Copy verbatim text exactly, including straight quotes, dashes and line-internal spacing collapsed to
  single spaces. Quote YAML strings with double quotes and escape inner `"` as `\"`.
- Do not judge style and do not suggest rewrites.

## Reply

After writing the file, reply with: the path, the number of claims by type, the number of
`UNVERIFIED` app claims, and every drift item with weight 1 or 2 (lang, claim id, difference).
