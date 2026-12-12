# Project rules (all languages)

House rules for a humanizer pass on Carb Fueling site copy. They apply to every language; each
`references/<lang>.md` adds that language's punctuation, tells and glossary. Decisions come from issue
#152. The examples are from PR #151, the trial run whose Polish rewrites read better but changed meaning
15 times.

The copy is reference and advice text about exercise physiology and about the app. Readers act on it
(how many grams per hour, when to refill, what the app does for them), so a smoother sentence that says
something slightly different is a defect, not a style choice.

## Meaning (absolute)

Nothing in the core or an overlay overrides these. When a rewrite would break one, keep the original
wording for that sentence.

- **M1. No new claims.** Do not add a fact, number, example, reason, consequence, warning or benefit,
  even a true one. The core's "add a specific detail you know to be true" does not apply. A sentence
  that is vague stays vague: list it under "vague: author decision" in the report and, at most, say
  the same thing more simply.
- **M2. Same facts.** Every claim of the original is still in the rewrite, with the same strength.
  Do not drop a small claim because it sounds like filler: "więc dokładnie wiesz" says how precise the
  app's output is, "ma tu przewagę" states an advantage.
- **M3. Same scope.** Keep what a claim covers: "zapas" (all supplies) is not "zapas w bidonach" (only
  bottles); "węglowodany" is not "węglowodany i płyny"; "dla wielu rowerzystów" is not "dla
  rowerzystów". Scope words: all, whole, most, many, some, only, also, often, in most cases, and their
  equivalents.
- **M4. Same hedges and qualifiers.** Keep every hedge that is there: "ok.", "zwykle", "często",
  "nieco", "lekko", "bywa", "może", "mniej więcej", "około", "~", "up to", "roughly", "largely". They
  carry the sources' uncertainty. Do not add hedges either. Close enough ("wystarczająco blisko, żeby")
  is not the same as a plain consequence ("więc").
- **M5. Same modality.** An option stays an option ("możesz dodać", "you can"), advice stays advice
  ("warto", "it's worth"), an instruction stays an instruction ("dodaj"), a necessity stays a necessity
  ("musisz"), a prediction stays a prediction ("uzupełnisz"). "Testing X is what tells you" is a
  statement, "test X" an instruction.
- **M6. Same referents.** Every pronoun and demonstrative ("to", "ten", "ta", "it", "this", "that",
  "dies", "esto", "questo") points at the same thing after the rewrite. If you cut or move its
  antecedent, rewrite the reference. "Both options" must still mean the same two options.
- **M7. Same nuance and implicature.** Keep what the wording implies: "myśląc, że" (they believe it, and
  the text says they are wrong); "próbuje osiągnąć" (an aim, not an identity); a concession ("mimo że",
  "although"); a cause ("dlatego", "because"); a comparison ("charakterystycznemu dla cukru"); an
  alternative ("albo", "or").
- **M8. Same app behaviour.** Who does what is a claim. "Carb Fueling pozwala Ci podzielić" (you split
  it, with the tool) is not "Carb Fueling podzieli" (the app splits it by itself). Never strengthen:
  shows → calculates, lets you → does, can → will, estimates → knows, one of → all. Never add a
  feature or a step. When you are not sure what the app does, keep the original verb and subject. The
  `app-claim-verifier` agent checks every such sentence against `src/`.
- **M9. No moved claims.** A claim stays in its paragraph, on its side of a link or an image. Link text
  keeps its meaning; link text that repeats another article's title keeps matching that title.
- **M10. Keep ambiguity ambiguous.** When the original can be read two ways ("obu opcji": sugar vs
  honey, or home-made vs ready-made?), do not pick one by naming it. Keep the vague wording and list
  the sentence under "vague: author decision" in the report. Choosing a reading is a new claim (PL
  pilot, honey-sugar-diy-mix).
- **M11. Overlay examples are not licences.** A rewrite shown in an overlay table was checked for that
  sentence only. If the "same meaning" column is stronger or weaker than the original you are editing
  (e.g. „spora część” → „w dużej mierze”), keep the original strength (PL pilot, pace-power-absorption).

## Do not touch

- The legal disclaimer (`ftLegalBody` in `strings.ts`): not a word, not a dash.
- Sources lines (`<p style={articleSourcesStyle}>` in articles): text, punctuation and links.
- Numbers and units: the value, the unit and the way a range is written (`15-20%` stays `15-20%`,
  `2–3` stays `2–3`). A number word stays a word and a digit stays a digit: PL "o około połowę" and
  "zerowym zapasie" stand for the 50% and 0% of the other languages (#152 keeps the PL wording).
- Link targets (`faqHref(...)`, `appHref(...)`, `href="…"`), the number of links, and which words are
  linked.
- Images: `src`, and the image's place between paragraphs. Alt text is prose and may be edited (same
  meaning, same length roughly).
- The `→` at the end of call-to-action links.
- SEO title separators in `scripts/build-static.mjs` (`Carb Fueling — …`, `` `${title} — Carb Fueling` ``).
- Code: imports, component names, props, `style={…}`, attribute values other than `alt`, `{' '}`,
  `lang=`/`slug=` props, string keys in `strings.ts`.
- `src/faq/registry.ts`. Title and description changes are proposals in the report; the orchestrator
  applies them centrally.

## Titles: h1 = registry title

Each article's `<h1>` must equal its `registry.ts` title in the same language (the `h1-title` content
test). If the title needs a change, propose the new title (and description, if needed) in the report
and leave the h1 alone; the orchestrator changes registry and h1 together. A title can also be link text
in other articles (PL example: „dlaczego nie wchłoniesz więcej niż ok. 90 g węglowodanów na godzinę” is
linked from 3 articles), so a new title lists those links too.

## JSX and TSX safety

- Edit JSX text nodes and `alt` strings only. Keep every tag, attribute, `{…}` expression and `{' '}` in
  place; `{' '}` before and after an inline `<a>` keeps the spaces around the link.
- In JSX text, `{`, `}`, `<` and `>` cannot appear raw. Typographic quotes and apostrophes are fine.
- In `strings.ts` (single-quoted literals), an ASCII apostrophe must be escaped (`\'`); typographic
  quotes need no escape. Template literals keep their `${…}` parts untouched.
- After editing, run `npx prettier --write <file>`: it rewraps JSX text to the 100-column width, so
  line numbers move.

## Structure and length

- Keep the paragraphs and their order. Merge or split only when the result is clearly better, and say
  so in the report; never across a link, an image or a heading.
- Length stays roughly the same per file (typically within ±10%). Removing a run-up or a closer
  shortens a paragraph; that is fine. Report the change in words.
- The closing app paragraph and the arrow call-to-action at the end of each article are the site's
  template, not a core §13 closing paragraph. Edit their wording, not what they claim.

## Terms

Each overlay ends with a glossary block generated from `src/content/glossary.ts`. The terms there are
the app's own labels from `strings.ts`. When prose names an element of the app (a chart line, a panel,
a button, a gear type), it uses that label, declined as the grammar needs. Variants listed under
"Never" fail the `glossary` content test. Ordinary cycling words for the same real-world thing stay
fine ("pit stop", "sklep" as a place).

## Punctuation, address, register

These summarize the decisions on #152; the overlay has the details and the sources.

| Lang | Quotes         | Pause dashes (`—`, or a spaced `–`/`-`) | Address                                            |
| ---- | -------------- | --------------------------------------- | -------------------------------------------------- |
| EN   | straight `"…"` | none in prose                           | you                                                |
| PL   | `„…”`          | at most 1 per paragraph                 | Ty, capitalized in every form (Ty, Ci, Cię, Twój…) |
| DE   | `„…“`          | at most 1 per paragraph                 | du                                                 |
| ES   | `«…»`          | at most 1 per paragraph                 | tú                                                 |
| IT   | `«…»`          | at most 1 per paragraph                 | tu                                                 |

The dash rule counts per paragraph, so a paragraph with three dashes keeps at most one, and the best
one to keep is the one a careful writer would choose. The `quotes`, `dashes` and `address` content tests
enforce the table. Use gender-neutral phrasing for the reader where the language allows it without
contortions; a generic masculine in the third person ("rowerzysta", "der Radfahrer") is fine.

## The report

The `writer` agent and any manual run report:

1. Tells found, by id (`§1`, `PL-C3`, …), with a count and one example each.
2. Proposed title/description changes, with the reason.
3. "Vague: author decision": sentences that need a fact the text does not give.
4. Self-check: for each fact-card claim (or each claim you listed), "kept" or what changed and why it
   is the same meaning.
5. Length (words before → after), pause dashes and straight quotes before → after.

## What went wrong in #151 (do not repeat)

Polish, `master` line numbers. Each row: the original, the #151 rewrite, why it is wrong, and a rewrite
that would have kept the meaning.

| #   | Rule       | Original                                                                                                                                                                                                             | #151 rewrite                                                                                                                                                                                                                | Why it is wrong                                                                                                                      | Same meaning                                                                                                                                                                                                                                                                                                                                                                              |
| --- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | M8         | `bottle-refill-planning.tsx:32` „Carb Fueling pozwoli Ci podzielić wtedy cały zapas węglowodanów na porcje”                                                                                                          | „Carb Fueling podzieli wtedy cały zapas węglowodanów na porcje”                                                                                                                                                             | The user splits the supply with the tool; the rewrite says the app does it by itself.                                                | „W Carb Fueling podzielisz wtedy cały zapas węglowodanów na porcje”                                                                                                                                                                                                                                                                                                                       |
| 2   | M3, M1     | `bottle-refill-planning.tsx:38-39` „Dodawaj punkty, zanim luka zrobi się zbyt duża, a nie gdy już jest za późno. Pamiętaj, że uzupełnienie przy 15-20% zapasu to plan, uzupełnienie przy zerowym zapasie to kryzys.” | „Ustawiaj punkt tak, żeby dojeżdżać do niego z 15-20% zapasu w bidonach. Jeśli planujesz dotrzeć do sklepu z pustymi bidonami, każde opóźnienie (zamknięty sklep, wolniejsze tempo niż w planie) oznacza jazdę bez paliwa.” | "zapasu" (all supplies) narrowed to bottles; new reasoning added (closed shop, slower pace); the timing advice dropped.              | „Dodawaj punkty, zanim luka zrobi się zbyt duża. Uzupełnienie przy 15-20% zapasu mieści się w planie, a przy zerowym zapasie oznacza już kryzys.”                                                                                                                                                                                                                                         |
| 3   | M6         | `honey-sugar-diy-mix.tsx:21-22` „…z jednej reszty glukozy i jednej reszty fruktozy, połączonych ze sobą. Enzym w jelicie zwany sacharazą rozbija to wiązanie”                                                        | „…z jednej reszty glukozy i jednej reszty fruktozy. Enzym jelitowy sacharaza rozbija to wiązanie”                                                                                                                           | Cutting „połączonych ze sobą” leaves „to wiązanie” pointing at nothing.                                                              | Keep „połączonych ze sobą”, or „…reszty fruktozy, połączonych wiązaniem. Sacharaza, enzym jelitowy, rozbija je…”                                                                                                                                                                                                                                                                          |
| 4   | M7         | `honey-sugar-diy-mix.tsx:35-36` „którą część rowerzystów wsypuje do bidonu, myśląc, że to proste i tanie paliwo”                                                                                                     | „którą część rowerzystów wsypuje do bidonu jako proste i tanie paliwo”                                                                                                                                                      | „myśląc, że” marks a belief the article then corrects; the neutral „jako” reads as the article endorsing it.                         | Keep „myśląc, że to proste i tanie paliwo”.                                                                                                                                                                                                                                                                                                                                               |
| 5   | M3         | `bottle-refill-planning.tsx:15-16` „nie zmieścisz całego zapasu węglowodanów w bidonach”                                                                                                                             | „nie zmieścisz w bidonach… wszystkich węglowodanów i płynów”                                                                                                                                                                | Fluids added: scope broadened.                                                                                                       | „nie zmieścisz w bidonach na starcie całego zapasu węglowodanów”                                                                                                                                                                                                                                                                                                                          |
| 6   | M5         | `bottle-refill-planning.tsx:31` „możesz dodać punkt zaopatrzenia”                                                                                                                                                    | „dodaj punkt zaopatrzenia”                                                                                                                                                                                                  | An option became an instruction.                                                                                                     | Keep „możesz dodać”.                                                                                                                                                                                                                                                                                                                                                                      |
| 7   | M2         | `bottle-refill-planning.tsx:33` „więc dokładnie wiesz, ile…”                                                                                                                                                         | „więc wiesz, ile…”                                                                                                                                                                                                          | „dokładnie” here describes the app's output, not an intensifier.                                                                     | Keep „dokładnie wiesz”.                                                                                                                                                                                                                                                                                                                                                                   |
| 8   | M7, M8     | `bottle-refill-planning.tsx:34-35` „ile… zabrać ze sobą — albo dokupić na trasie”                                                                                                                                    | „ile… zabrać ze sobą, a ile dokupić na trasie”                                                                                                                                                                              | The alternative became a split: the app now claims to tell you how much to buy.                                                      | „ile… zabrać ze sobą albo dokupić na trasie”                                                                                                                                                                                                                                                                                                                                              |
| 9   | M5         | `bottle-refill-planning.tsx:22` „Brakującą część musisz uzupełnić po drodze”                                                                                                                                         | „Resztę uzupełnisz po drodze”                                                                                                                                                                                               | Necessity became a prediction.                                                                                                       | „Brakującą część trzeba uzupełnić po drodze”                                                                                                                                                                                                                                                                                                                                              |
| 10  | M7         | `honey-sugar-diy-mix.tsx:12-13` „czyli dokładnie to, co próbuje osiągnąć gotowy napój izotoniczny”                                                                                                                   | „czyli to samo, co gotowy napój izotoniczny”                                                                                                                                                                                | What the drink aims for became an identity claim.                                                                                    | „czyli to, do czego dąży gotowy napój izotoniczny”                                                                                                                                                                                                                                                                                                                                        |
| 11  | M7         | `honey-sugar-diy-mix.tsx:23-24` „Więc mimo że na etykiecie sacharoza wygląda jak "zwykły cukier", organizm i tak zamienia ją…”                                                                                       | „Organizm zamienia więc zwykły cukier…”                                                                                                                                                                                     | The concession (label vs chemistry) is gone.                                                                                         | „Choć na etykiecie sacharoza wygląda jak „zwykły cukier”, organizm i tak zamienia ją…”                                                                                                                                                                                                                                                                                                    |
| 12  | M4, M7     | `honey-sugar-diy-mix.tsx:30-32` „bliska efektywnemu podziałowi 1:1 charakterystycznemu dla cukru… To wystarczająco blisko, żeby miód zachowywał się przy wchłanianiu podobnie”                                       | „bliska 1:1… Przy wchłanianiu miód zachowuje się więc podobnie”                                                                                                                                                             | The link to sugar's split and the "close enough" hedge are gone.                                                                     | „bliska podziałowi 1:1, jaki w praktyce daje cukier… To wystarczy, żeby miód zachowywał się przy wchłanianiu podobnie”                                                                                                                                                                                                                                                                    |
| 13  | M2         | `honey-sugar-diy-mix.tsx:38` „Domowy miks z cukru albo miodu ma tu przewagę — otwiera obie bramki naraz”                                                                                                             | „Cukier i miód korzystają z obu drzwi naraz”                                                                                                                                                                                | The explicit advantage claim is only implied now.                                                                                    | „Domowy miks z cukru albo miodu ma tu przewagę: otwiera oboje drzwi naraz”                                                                                                                                                                                                                                                                                                                |
| 14  | M4         | `honey-sugar-diy-mix.tsx:43-44` „ważenie cukru czy miodu ręcznie łatwiej lekko zaburzyć”                                                                                                                             | „przy ręcznym ważeniu… łatwiej o błąd”                                                                                                                                                                                      | „lekko” dropped: the error sounds bigger.                                                                                            | „przy ręcznym ważeniu cukru czy miodu łatwiej o drobny błąd”                                                                                                                                                                                                                                                                                                                              |
| 15  | M5, M7, M6 | `honey-sugar-diy-mix.tsx:51-55` „To realna, dużo tańsza alternatywa… Dlatego właśnie w narzędziu do mieszania w Carb Fueling znajdziesz gotowe presety… żeby móc planować wokół obu opcji”                           | „to rozsądny wybór… W narzędziu… są gotowe presety… więc oba warianty zaplanujesz”                                                                                                                                          | "Viable" became "recommended"; the reason the presets exist is gone; "both options" (home vs ready mix) now reads as sugar vs honey. | „Nic z tego nie czyni domowego miksu gorszą opcją. Dla wielu rowerzystów to realna i dużo tańsza alternatywa: inne źródło węglowodanów, a wynik nie jest słabszy. Dlatego w narzędziu do mieszania w Carb Fueling obok standardowej proporcji glukoza-fruktoza znajdziesz gotowe presety „cukier” i „miód”, żeby obie opcje, domową i gotową, planować z tą samą matematyką wchłaniania.” |

## What #151 did well (do this)

| Pattern                   | Original                                                                                          | Rewrite                                                                                             |
| ------------------------- | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| §8, title dash → colon    | „Miód albo cukier zamiast gotowego proszku — czy to działa tak samo dobrze?”                      | „…proszku: czy to działa tak samo dobrze?” (proposed for the registry too)                          |
| §1, answer first          | „W większości przypadków tak — działa niemal identycznie.”                                        | „W większości przypadków działa niemal identycznie.”                                                |
| PL-C22, "To" opener       | „To ten sam mechanizm, który opisujemy w artykule”                                                | „Działa tu mechanizm opisany w artykule”                                                            |
| PL-C15, cleft             | „Tym, co tracisz przy domowym miksie, jest wygoda i powtarzalność dawki.”                         | „Przy domowym miksie tracisz wygodę i powtarzalność dawki.”                                         |
| PL-A6, one metaphor       | „drzwi” … „bramki” for the same transporter                                                       | „drzwi” throughout                                                                                  |
| PL-C6, intensifiers       | „nadmiar cukru po prostu zalega w żołądku”                                                        | „nadmiar cukru zalega w żołądku”                                                                    |
| §8, dash pair             | „osmolalności — czyli stężenia roztworu — tak żeby”                                               | „osmolalności, czyli stężenia roztworu, żeby”                                                       |
| PL-P11, enumerative „czy” | „w sklepie, na pit stopie, czy przy źródle wody”                                                  | „w sklepie, na pit stopie albo przy źródle wody”                                                    |
| §4, §2 (EN)               | "Here's the part that surprises people: for most of the intensity range…"                         | "For most of the intensity range…"                                                                  |
| §8, dash pair (EN)        | "Burn rate — how many carbs your body demands per hour — scales up directly"                      | "Burn rate rises directly with how hard you ride." (the gloss was already in the previous sentence) |
| §2 (EN)                   | "Riding harder increases what you need. It does not automatically increase what you can take in." | "Riding harder raises what you need without automatically raising what you can take in."            |
