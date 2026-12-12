# English overlay (en)

The English copy was machine-translated from Polish (issue #152), and it was then the pivot for the
Spanish and Italian translations, which follow it sentence by sentence. The core (`core.md`) is written
for English, so its word lists and structural patterns apply here directly; this overlay adds the house
punctuation, the tells the Polish source left behind, and corpus calibration for the core patterns.
Where it disagrees with the core, it wins (see `SKILL.md`). It never loosens the Meaning rules in
`references/project.md`.

Corpus behind it (about 9,200 words of FAQ prose): `src/faq/articles/en/*.tsx`,
`src/landing/Landing.en.tsx`, the `en` table of `src/i18n/strings.ts` and the `en` entries of
`src/faq/registry.ts`. `file:line` refs are lines at b9e2d93 (after the PL alignment of PR #161); a later
prettier rewrap may shift them by a few lines. Counts are lines matched by a regex pass over that corpus.

Ids: `EN-P*` punctuation, `EN-T*` traces of the translation, `EN-A*` AI tells as they show up in this
corpus. Where a pattern refines an upstream one, its § is given. As in the core, a pattern marked _weak
alone_ needs another tell in the same paragraph before you act on it; the others justify an edit on one
sighting.

**No native reviewer.** Nobody with English as a first language has reviewed this overlay or its
rewrites. The owner wants the full humanizer job anyway: act on every tell listed here, not a cautious
subset. What keeps the result safe is the Meaning rules in `references/project.md`, which stay absolute:
when a rewrite that removes a tell would change a claim, keep the claim's wording and list the sentence
in the report.

## 1. Punctuation (EN-P)

House policy, stricter than any style guide: **no pause dashes in prose**; straight quotes stay.

**How the sources were checked.** `chicagomanualofstyle.org` could not be opened from the research
session (blocked by its network policy). **[extract]** means the rule comes from a search engine's
extract of the cited page: the URL is real, but nobody read the page itself. **[unverified]** means no
page was found: model knowledge, to be checked. Re-fetch the URLs to upgrade them.

| Id    | Rule                                                                                                                                                             | Source                                                                                                                                                                                     | Status       | Corpus, and what to do                                                                                                                                                                                                                                                                                                                                                                         |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| EN-P1 | The em dash: Chicago closes it up (`word—word`), AP spaces it (`word — word`). Both treat it as ordinary punctuation; neither caps it.                           | https://www.chicagomanualofstyle.org/qanda/data/faq/topics/HyphensEnDashesEmDashes/faq0108.html · https://apvschicago.com/2011/05/em-dashes-and-ellipses-closed-or-spaced.html (secondary) | [extract]    | The corpus spaces it (AP). The house rule is zero, so the spacing question never comes up: every pause dash goes (EN-A1). 105 pause dashes in FAQ prose, 72 paragraphs over the limit, every article affected; 4 on the landing page (`Landing.en.tsx:476,513,543,548`); 9 in registry titles and descriptions (proposals only).                                                               |
| EN-P2 | What replaces a dash: a comma, a colon, parentheses or a full stop. Chicago's em dash section (6.85) is the reference for the dash's uses.                       | Chicago 6.85                                                                                                                                                                               | [unverified] | Never an en dash or a spaced hyphen instead: the `dashes` content test counts those as pause dashes too. See EN-A1 for which replacement fits which dash.                                                                                                                                                                                                                                      |
| EN-P3 | Ranges take an en dash (`2–3`) or, informally, a hyphen; one form per publication (Chicago 6.78).                                                                | Chicago 6.78                                                                                                                                                                               | [unverified] | Mixed (`1–2.5 hours` `carbs-per-hour-by-intensity.tsx:25`; `15-20%` `bottle-refill-planning.tsx:37`; `80-90%` `pace-power-absorption.tsx:39`). **Do not change** a range: numbers are on the Do-not-touch list. A range is not a pause dash.                                                                                                                                                   |
| EN-P4 | Quotation marks: straight `"…"` in FAQ prose; UI strings use `‘…’` for labels. Neither is converted (house decision on #152, core §21 overridden in `SKILL.md`). | house rule                                                                                                                                                                                 | n/a          | FAQ: 24 lines with `"…"`, e.g. `bonk-crisis.tsx:35` `"carbs burned"`. UI: `strings.ts:1404` `The ‘+’ beside the chart`. Leave both as they are; do not flag them as §21.                                                                                                                                                                                                                       |
| EN-P5 | US punctuation puts a full stop or comma inside the closing quote (Chicago 6.9).                                                                                 | Chicago 6.9                                                                                                                                                                                | [unverified] | The corpus does this (`fueling-100km-vs-300km.tsx:11` `three times longer."`, `sodium-electrolytes-cycling.tsx:52` `"always add extra sodium."`) except `hydration-water-per-hour.tsx:76` `"to be safe".` Make it `"to be safe."` when you edit that paragraph.                                                                                                                                |
| EN-P6 | One spelling variety. The corpus is US (`fueling`, `color`, `liter`, `fiber`).                                                                                   | house rule                                                                                                                                                                                 | n/a          | UK strays: `litre` `hydration-water-per-hour.tsx:52,53` (but `liter` in `sodium-electrolytes-cycling.tsx:18-19`); `hyponatraemia` `hydration-water-per-hour.tsx:74`, `strings.ts:1562` (but `hyponatremia` `sodium-electrolytes-cycling.tsx:38`); `colour`, `realised` `strings.ts:1560`; `kilometre` `strings.ts:1404,1406`. Make them US when you edit the sentence; never in `ftLegalBody`. |
| EN-P7 | Number and unit: SI writes a space (`60 g`).                                                                                                                     | none checked                                                                                                                                                                               | [unverified] | Mixed: FAQ mostly `60g`, `90g/h`; `rice-cake-bars.tsx:20,37` `200 g`, `30 g`. **Leave it**: units are on the Do-not-touch list; a unification belongs in its own PR.                                                                                                                                                                                                                           |
| EN-P8 | Serial (Oxford) comma before the last item of a list.                                                                                                            | Chicago 6.19                                                                                                                                                                               | [unverified] | Used consistently (`diy-flavor-additives.tsx:18` "lemon, lime, or orange"). Keep it in lists you write while removing a dash.                                                                                                                                                                                                                                                                  |

## 2. Traces of the translation (EN-T)

The Polish source shows through in a few places. Each entry: the pattern, its strength, the corpus count,
a verbatim example and a rewrite with the same meaning.

**EN-T1. _real_ as filler (from Polish _realny_, _prawdziwy_)** · _weak alone_. 6 prose hits where
_real_ adds nothing (PL-C4 is the same tell in the source).

- `gut-training-carb-tolerance.tsx:46-47` "Flavor fatigue is real too — a flavor that tastes fine for one
  hour can become hard to stomach after three or four" → "Flavor fatigue is a problem too: a flavor that
  tastes fine for one hour can become hard to stomach after three or four"
- `bottle-vs-gel.tsx:10` "Each format has a real trade-off." → "Each format has its own trade-off." (The
  Polish says „swoje plusy i minusy”; _real_ was added in translation.)
- `running-vs-cycling-carbs.tsx:41` "into real trouble on foot": keep "real". Here it marks how serious
  the trouble is, and dropping it weakens the claim (stage-8 meaning review).
- `what-the-chart-shows.tsx:27` "There's a real lag between eating something and your body being able to
  use it." → "It takes time between eating something and your body being able to use it."
- Same tell: `hydration-water-per-hour.tsx:37` "a real tradeoff", `what-the-chart-shows.tsx:73` "a real
  crisis on the bike".
- Keep it where it contrasts with something else or is a fixed term: "real food" (the cycling term,
  `bottle-vs-gel.tsx:37`, `fueling-100km-vs-300km.tsx:35`), "real fruit flavor" (fruit, not flavoring,
  `diy-flavor-additives.tsx:23`), "in real time" (`hydration-water-per-hour.tsx:44`), "in real heat"
  (against a cold day, `hydration-water-per-hour.tsx:64`), "the real number" (against the estimate,
  `strings.ts:1140`), and the legal disclaimer.

**EN-T2. Missing article or plural (Polish has no articles)** · strong (a grammar slip). 2 hits.

- `bottle-refill-planning.tsx:37-38` "refilling at 15-20% supply left is a plan" → "refilling with
  15-20% of your supply left" (the rest of the sentence is EN-A3).
- `rice-cake-bars.tsx:60` "Add rice cake to your plan →" → "Add a rice cake to your plan →" (singular:
  the app's product is one "Rice cake"; the `→` stays).
- UI labels written as headlines without an article stay: `strings.ts:1207` "Above requirement" (label
  style).

**EN-T3. Polish idioms translated word for word** · strong. 2 hits.

| file:line            | verbatim                                                      | same meaning                                                                        |
| -------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `strings.ts:1292`    | "Banana and chews may overlap, a zero beer is one stop"       | "Banana and chews may overlap, an alcohol-free beer is one stop"                    |
| `Landing.en.tsx:543` | "Ever bonked out on a ride or a long run <br />— and wished…" | "Ever bonked on a ride or a long run <br />and wished…" (keep both `<br />`; EN-A1) |

The legal disclaimer's "You use the app on your own responsibility" (`strings.ts:1305`, from PL „na
własną odpowiedzialność”) is a calque too, but `ftLegalBody` is on the Do-not-touch list: report it,
do not edit it.

**EN-T4. _Izo_ in lowercase as a common noun** · _weak alone_. 4 hits, all UI: `strings.ts:1284` "so gel
cannot land in the izo bottle", `:1468`, `:1470`, `:1474`. _Izo_ is the app's label for the sports-drink
fill (glossary below), so keep the word and write it as the label: "the Izo bottle". Prose about drinks
in general says "sports drink" or "isotonic drink", not _izo_.

## 3. AI tells in this corpus (EN-A)

**EN-A1. Pause dashes** · §8, made absolute by EN-P1: every pause dash in prose goes, including the
one a careful writer would keep in Polish. Pick the replacement from what the dash does:

| The dash…                                       | Use                               | Corpus example                                                                                                                                                                          | Same meaning                                                                                                                                                                      |
| ----------------------------------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| …sets off a gloss or definition (a pair)        | commas or parentheses             | `pace-power-absorption.tsx:16-17` "Burn rate — how many carbs your body demands per hour — scales up directly with how hard you ride."                                                  | "Burn rate (how many carbs your body demands per hour) scales up directly with how hard you ride."                                                                                |
| …introduces a list or an explanation            | colon                             | `bottle-refill-planning.tsx:22-23` "Any shortfall has to come from somewhere along the way — a shop, a support stop, a water fountain."                                                 | "Any shortfall has to come from somewhere along the way: a shop, a support stop, a water fountain."                                                                               |
| …joins two full sentences                       | full stop                         | `carb-transporter-mix.tsx:22-23` "no matter how much glucose you drink — it's an active, sodium-linked carrier"                                                                         | "no matter how much glucose you drink. It's an active, sodium-linked carrier"                                                                                                     |
| …comes before _but_, _and_ or a trailing phrase | comma                             | `fueling-100km-vs-300km.tsx:54-55` "your carbohydrate need drops along with your intensity — but at the same time, fatigue can kill your appetite"                                      | "your carbohydrate need drops along with your intensity, but at the same time fatigue can kill your appetite"                                                                     |
| …adds a note to a list item                     | parentheses                       | `rice-cake-bars.tsx:21` "200 ml coconut milk — the thick, solid part only"                                                                                                              | "200 ml coconut milk (the thick, solid part only)"                                                                                                                                |
| …sits inside a parenthesis already (nested)     | split the sentence                | `rice-cake-bars.tsx:29-32` "…into an even rectangular block — cutting boards pressed against the sides help keep the edges straight (you can also use a zip-lock bag…) — and chill it…" | "…into an even rectangular block. Cutting boards pressed against the sides help keep the edges straight (you can also use a zip-lock bag…). Then chill it…" (steps stay in order) |
| …is in a title (`<h1>` = registry title)        | colon, as a registry **proposal** | `bonk-crisis.tsx:13` "What actually happens when you bonk — and how to see it coming"                                                                                                   | Propose "What actually happens when you bonk, and how to see it coming"; leave the h1 for the orchestrator.                                                                       |

A dash pair often hides a gloss the paragraph already gives elsewhere; then the gloss can go (project.md
"What #151 did well", the `pace-power-absorption.tsx:16-17` row), but only when the same words are
already there. Check M6 after splitting a sentence: _this_ and _it_ must still point at the same thing.

**EN-A2. "Not X but Y" and "isn't just X, it's Y"** · §1, strong. 14 lines with _not just / isn't just /
not only_; one template repeats across articles: `sodium-electrolytes-cycling.tsx:52-53` "The takeaway
isn't "always add extra sodium." It's "know your own sweat profile and adjust for the conditions."" and
`running-vs-cycling-carbs.tsx:51-52` "The practical takeaway isn't "eat less because your gut is
weaker." It's "eat with less margin for error…"".

- `carb-transporter-mix.tsx:36` "This isn't just theory — it's been measured directly." → "Direct
  measurements back the theory up." (theory and measurement both stay; PL-C19 has the same rewrite.)
- `sodium-electrolytes-cycling.tsx:52-53` → "The takeaway: know your own sweat profile and adjust for the
  conditions, rather than always adding extra sodium." (one sentence, same two pieces of advice.)
- `diy-flavor-additives.tsx:11` "Flavor is not just a nice extra on a long ride." → "On a long ride,
  flavor is more than a nice extra." The paragraph has company for it (_genuinely_, _actually_, EN-A5);
  alone it would be a plain correction.
- `what-the-chart-shows.tsx:68-69` "This is where bonk risk quietly builds — not in one dramatic moment,
  but minute by minute, hour by hour." → "This is where bonk risk builds, minute by minute and hour by
  hour rather than in one dramatic moment." (also EN-A4 _quietly_ and EN-A1.)
- Keep a contrast that corrects a belief the reader holds, and keep one that is itself a claim:
  `pace-power-absorption.tsx:16` "They are not the same, and they don't move together." (#151 dropped the
  second half; see `evals/en/a-151-failures.md`), `heat-carb-plan.tsx:27` "This is why "just drink more"
  is incomplete advice", `gut-training-carb-tolerance.tsx:73` "not a hard physiological wall",
  `hydration-water-per-hour.tsx:56-57` "a soft warning zone, not a cliff edge".

**EN-A3. One-line closers, aphorisms and "is what…" sentences** · §2, §3, strong. 7 hits.

- `bottle-refill-planning.tsx:37-38` "Put stops before a gap gets too big, not after: refilling at 15-20%
  supply left is a plan, refilling at 0% is a crisis." → "Put stops before a gap gets too big, not after.
  Refilling with 15-20% of your supply left fits the plan; refilling at 0% already means a crisis." (scope
  stays "supply", not "bottles": #151 failure 2.)
- `bonk-crisis.tsx:25-27` "Once that reserve is close to empty, your body can't keep up the power output:
  pace collapses fast, along with focus and coordination. That's the bonk." → "Once that reserve is close
  to empty, you bonk: your body can't keep up the power output, and pace collapses fast, along with focus
  and coordination."
- `pace-power-absorption.tsx:60-61` "Testing your fueling at the intensity you'll actually race is what
  tells you the truth." → "Only a test at the intensity you'll actually race shows you the truth." It
  stays a statement: "test your fueling at…" is an instruction (M5, and #151 made exactly that change).
- `bottle-vs-gel.tsx:10-11` "Picking the right one for the moment — not just one format for the whole race
  — is what makes a fueling plan work." → "A fueling plan works when you pick the right one for the moment
  instead of one format for the whole race."
- `what-the-chart-shows.tsx:57-59` "Watching these two lines side by side, hour by hour, is the core skill
  of reading this chart." → "Reading this chart comes down to watching these two lines side by side, hour
  by hour."
- `what-the-chart-shows.tsx:90-92` "Seeing this whole pipeline laid out, instead of one number, is the
  actual point of the chart. It turns "did I eat enough today" from a question you answer after the ride
  into something you can watch coming, hours ahead, and fix before it becomes a problem." → "The chart
  lays out the whole pipeline instead of one number so that "did I eat enough today" stops being a
  question you answer after the ride: you can watch it coming, hours ahead, and fix it before it becomes a
  problem."
- `running-vs-cycling-carbs.tsx:46-48` "Same fuel, same rough intensity, very different outcome — because
  the sport itself is part of the stress, not just the effort." (also a §6 triad) → "With the same fuel
  and roughly the same intensity, the outcome is very different, because the sport itself is part of the
  stress, not just the effort."

**EN-A4. Staged run-ups, announced surprises and staging labels** · §4, strong. 8 hits.

- `pace-power-absorption.tsx:32` "Here's the part that surprises people: for most of the intensity range
  you'll actually ride at, that absorption limit stays roughly constant." → "For most of the intensity
  range you'll actually ride at, that absorption limit stays roughly constant." (project.md, "What #151
  did well".)
- `fueling-100km-vs-300km.tsx:13` "Here is what actually shifts." → cut; the paragraphs that follow say
  it.
- `fueling-100km-vs-300km.tsx:22` "The good news is that over a few hours, gut fatigue has not built up
  yet" → "Over a few hours, fortunately, gut fatigue has not built up yet".
- `fueling-100km-vs-300km.tsx:24-25` "The main risk to manage is simple: run low on carbohydrate too
  early and your legs will feel it in the final stretch." → "The main risk to manage is running low on
  carbohydrate too early, which your legs will feel in the final stretch."
- `running-vs-cycling-carbs.tsx:23` "Start with the part that stays the same." → cut, and let the next
  sentence open the paragraph.
- `running-vs-cycling-carbs.tsx:44-45` "The numbers back this up. Studies of ultra-distance events put
  gastrointestinal complaints at 70-85% of runners" → "Studies of ultra-distance events back this up: they
  put gastrointestinal complaints at 70-85% of runners".
- `malto-fructose-blend.tsx:29` "The short version: pure maltodextrin, however you dose it, still caps
  out around 60g/h." → "In short, pure maltodextrin, however you dose it, still caps out around 60g/h."
- `bottle-vs-gel.tsx:16` "The catch is that one bottle holds one concentration." is _weak alone_: it
  states a drawback the paragraph needs. Leave it unless the paragraph has another tell.
- Keep the landing page's question headlines (`Landing.en.tsx:470,506,543`): the page's format.

**EN-A5. Intensifiers and §12 words: _actually, genuinely, really, exactly, simply, just, quietly, key_**
· §12, _weak alone_; act at two in a paragraph or next to another tell. Lines: _actually_ 40, _just_ 33,
_simply_ 8, _exactly_ 9, _genuinely_ 7, _really_ 6, _quietly_ 2, _key_ 1.

- `malto-fructose-blend.tsx:32` "This is exactly why most modern gels and drink mixes are not pure
  maltodextrin anymore." → "That's why most modern gels and drink mixes are no longer pure maltodextrin."
- `honey-sugar-diy-mix.tsx:50` "It's a genuinely viable, much cheaper option" → "It's a viable, much
  cheaper option" (_viable_ stays _viable_: #151 failure 15).
- `diy-flavor-additives.tsx:11-12` "the same sweet taste gets genuinely harder to stomach" → "the same
  sweet taste gets harder to stomach".
- `strings.ts:1523` "The key numbers beside the carb and hydration curves." → "The main numbers beside the
  carb and hydration curves."
- `Landing.en.tsx:506` "Do gels and isotonic drinks quietly drain <br />your wallet" → "Do gels and
  isotonic drinks drain <br />your wallet" (keep the `<br />` breaks and the question).
- Keep the word when it carries a contrast or a precision claim: "the carbs you're actually getting in"
  (planned against real, `bonk-crisis.tsx:16`), "so you know exactly how much powder" (the app's output,
  `bottle-refill-planning.tsx:32`; the PL equivalent is #151 failure 7), "how much carbohydrate your body
  has actually taken in" (`what-the-chart-shows.tsx:55-56`), "the 2% figure itself is genuinely disputed"
  (strength of the dispute, `hydration-water-per-hour.tsx:54-55`), and every title (registry proposals).

**EN-A6. "X matters." as a short stand-alone sentence** · _weak alone_; strong as a one-line opener
(§2). 3 hits.

- `carb-transporter-mix.tsx:50-51` "The ratio matters. Too much fructose and you waste the glucose door's
  capacity; too little and you waste the fructose door's." → "The ratio is important: too much fructose
  wastes the glucose door's capacity, too little wastes the fructose door's."
- Same pattern: `malto-fructose-blend.tsx:38` "The ratio between the two matters.",
  `heat-carb-plan.tsx:51` "Heat acclimatization matters too."

**EN-A7. "This is sometimes called X."** · _weak alone_. 1 hit (PL-C23 in the source).

- `fueling-100km-vs-300km.tsx:34-35` "…can become hard to stomach by hour eight. This is sometimes called
  flavor fatigue." → "…can become hard to stomach by hour eight (sometimes called flavor fatigue)."

**EN-A8. Synonym cycling for the app's line** · _weak alone_. The absorption limit is called _absorption
limit_, _ceiling_ and _cap_ in the same article (`what-the-chart-shows.tsx:39-45`: "the absorption
limit… a flat ceiling line… that ceiling… this ceiling… more than the cap"). When the text names the
chart's line, use **Absorption limit** (glossary; "absorption ceiling" and "absorption cap" fail the
`glossary` test). A bare _ceiling_ as a metaphor for one transporter's physiology may stay (as in
`carb-transporter-mix.tsx:24` "60g/h is your hard ceiling"); within one paragraph use one word.

- `what-the-chart-shows.tsx:45` "Eating more than the cap doesn't help — the extra just sits in your
  stomach longer." → "Eating more than the limit doesn't help: the extra sits in your stomach longer."

## 4. Form of address

The corpus speaks to the reader as **you**, and English has no gendered second-person forms, so there is
nothing to neutralize. The editorial _we_ ("we cover it in a separate article", `bottle-vs-gel.tsx:18`;
"we use salt", `sodium-electrolytes-cycling.tsx:60`) is fine. The third person "riders", "a larger
rider" is neutral. Possessives on body parts (_your gut, your muscles_) are normal English and not a tell
(unlike DE, ES and IT). Do not switch to "one" or to the passive to avoid _you_.

## 5. Terms

- **App labels**: when prose names an element of the app, use the label from the glossary below, as it
  is written in the UI ("the Requirement line", "the absorbed line", "the Mix tab", "Suggest a plan").
  Known drifts in the prose:
  - _ceiling_ / _cap_ for the **Absorption limit** line (EN-A8). Call-to-action links that name the line
    ("See your own ceiling →", `carb-transporter-mix.tsx:71`; "See your demand and your ceiling together
    →", `pace-power-absorption.tsx:83`) may say "absorption limit"; the link target and the `→` stay.
  - "shop stop" (`bottle-refill-planning.tsx:31,42`) matches the UI button "Add shop stop"; the glossary's
    stops are **Stops** and their default name **Shop**. Keep "shop stop" where the text means that
    button; "refill point", "aid station" and "a shop" for real places stay.
- **Cycling words stay**: _bonk_, _bottle_, _flask_, _gel_, _feed_, _aid station_, _spin_, _tempo_,
  _threshold_, _footstrike_, _bikepacking_, _ultra-distance_, _real food_, _flavor fatigue_.
- **Numbers, units and science**: SGLT1/GLUT5, _et al._, journal abbreviations, `~90g/h`, `g/h`: as
  written.

## 6. Not tells: keep them

- The legal disclaimer (`ftLegalBody`, `strings.ts:1304-1305`), with its stacked qualifiers and its
  dashes.
- Sources lines, link targets, the `→` of call-to-action links, the closing app paragraph of each article
  (the site's template: edit wording, not claims).
- Hedges that carry the sources' uncertainty: _roughly, about, around, often, usually, can, may, tends
  to, somewhat, a bit, slightly_ (not §9 stacking; M4).
- Link text that repeats another article's title, e.g. "why you can't absorb more than about 90g of
  carbs per hour" (`pace-power-absorption.tsx:27`, `running-vs-cycling-carbs.tsx:28`).
- The landing page's question headlines and its `·` feature list.
- The autoplan "thinking" lines in `strings.ts` (jokes in a persona's voice, not §2 closers).
- Checked and dropped as tells (no hits, or normal here): _crucial, robust, additionally, moreover,
  furthermore, delve, seamless, navigate, tapestry, pivotal, essential, vital, in fact, game changer,
  journey, leverage, empower_ (0 in prose); bold inline headers, emoji, title case (0); chat residue such
  as "I hope this helps" (0); "In short"/"Bottom line" closers (0); _requirement_ as a noun (it is the
  app's label, below).

## 7. Glossary

The app's own labels from `strings.ts`. When prose names this element of the app, use the label.
Entries with "Never" are enforced by the `glossary` content test.

<!-- glossary:start -->

<!-- Generated from src/content/glossary.ts by `node scripts/gen-glossary.mjs`; do not edit. -->

- **Absorption limit** (`legCap`): the absorption limit, the dashed line on the carb chart (legend, summary card). Never: `absorption[ -](?:ceiling|cap)s?` (regex, checked by the tests).
- **Requirement** (`need`): the requirement line, what you need per hour (chart legend).
- **Absorbed** (`absorbed`): the absorbed line, what the gut actually takes in (chart legend).
- **Deficit** (`chartHelpDeficitLabel`): the deficit, hours where you absorb less than you need (chart help).
- **In the stomach** (`gutLane`): the gut lane, what sits in the stomach (chart strip).
- **Bottle** (`setupAddBottle`): bottle (gear type).
- **Flask** (`setupAddFlask`): soft flask (gear type).
- **Hydration pack** (`setupAddBladder`): hydration pack / bladder (gear type).
- **Izo** (`izo`): sports drink as the content of a fill (next to water and gel).
- **Gel** (`gel`): gel, as a fill content and a mix type.
- **Sugar** (`ratioLabelSugar`): the table-sugar mix preset.
- **Honey** (`ratioLabelHoney`): the honey mix preset.
- **Fill** (`fill`): one filling of a bottle, a bar on the chart.
- **refills** (`refills`): refills, the fills after the first one (recipes, timeline).
- **Stops** (`shareStatStops`): stops, where you refill or buy food on the route.
- **Shop** (`shopDefaultName`): the default name of a stop.
- **Mix** (`tabMix`): the Mix tab (drink and gel recipe settings).
- **Bottle recipes** (`recipes`): the bottle recipes card, grams to measure per fill.
- **Suggest a plan** (`autoplanButton`): the autoplan button.

<!-- glossary:end -->
