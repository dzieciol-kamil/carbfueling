# German overlay (de)

The German copy was machine-translated from Polish, with English wording mixed in: it follows the Polish
sentence structure in most places (`fueling-100km-vs-300km.tsx:11-14` „Eine 300-km-Strecke ist nicht
einfach „100 km mal drei“. […] Schauen wir, was sich konkret ändert.“ mirrors PL „Zobaczmy, co
konkretnie się zmienia.“), while some phrases copy the English (`bottle-vs-gel.tsx:10` „Jede Form hat
einen echten Trade-off.“ = EN "Each format has a real trade-off."). So expect both Polish traces
(missing articles, possessives) and English ones (_echt_ for "real", _tatsächlich_ for "actually",
Anglicisms). This overlay adds German rules to `core.md` and `references/project.md`; where it
disagrees with the core, it wins (see `SKILL.md`). It never loosens the Meaning rules in
`references/project.md`.

Corpus behind it (about 8,900 words of FAQ prose): `src/faq/articles/de/*.tsx`,
`src/landing/Landing.de.tsx`, the `de` table of `src/i18n/strings.ts` and the `de` entries of
`src/faq/registry.ts`. `file:line` refs are lines at b9e2d93 (after the PL alignment of PR #161); a later
prettier rewrap may shift them by a few lines. Counts are lines matched by a regex pass over that corpus.

Ids: `DE-P*` punctuation, `DE-T*` traces of the translation, `DE-A*` other German AI tells. Where a
pattern refines an upstream one, its § is given. As in the core, a pattern marked _weak alone_ needs
another tell in the same paragraph before you act on it; the others justify an edit on one sighting.
The core's §12 and §16 word lists are English; §1 to §11 and the other structural patterns apply here as
the examples below show them.

**No native reviewer.** Nobody with German as a first language has reviewed this overlay or its
rewrites. The owner wants the full humanizer job anyway: act on every tell listed here, not a cautious
subset. What keeps the result safe is the Meaning rules in `references/project.md`, which stay absolute:
when a rewrite that removes a tell would change a claim, keep the claim's wording and list the sentence
in the report. Prefer the plainest correct German over a clever idiom you are not sure of.

## 1. Punctuation (DE-P)

House policy: quotes `„…“`, at most one Gedankenstrich (pause dash) per paragraph. The dash is ordinary
German punctuation; what gives AI text away is how often it appears.

**How the sources were checked.** `duden.de`, `rechtschreibrat.com` and Wikipedia could not be opened
from the research session (blocked by its network policy). **[extract]** means the rule comes from a
search engine's extract of the cited page: the URL is real, but nobody read the page itself.
**[secondary]** means the extract was of a page that cites Duden or DIN, not of Duden itself.
**[unverified]** means no page was found: model knowledge, to be checked. Re-fetch the URLs to upgrade
them.

| Id    | Rule                                                                                                                                                                        | Source                                                                                                                                                                                                                                                                          | Status                                                   | Corpus, and what to do                                                                                                                                                                                                                                                                                                                        |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DE-P1 | Quotation marks `„…“` (low opening, high closing); a quote inside a quote takes `‚…‘`. `»…«` is an accepted book-typography alternative, not used here.                     | https://www.duden.de/sprachwissen/rechtschreibregeln/anfuehrungszeichen (rule D 12) · https://grammis.ids-mannheim.de/rechtschreibung/6211                                                                                                                                      | [extract]                                                | Compliant since PR #155–#161: 46 lines with `„`, no straight `"` in prose. Keep `„…“`; use `‚…‘` inside a quote.                                                                                                                                                                                                                              |
| DE-P2 | The Gedankenstrich takes a space on each side. In German typesetting it is the en dash `–` (Halbgeviertstrich), not the em dash.                                            | https://www.duden.de/sprachwissen/rechtschreibregeln/gedankenstrich (hit, content not shown) · https://de.wikipedia.org/wiki/Halbgeviertstrich · DIN 5008 summary https://www.uni-passau.de/fileadmin/dokumente/beschaeftigte/kommunikation_marketing/webredaktion/DIN_5008.pdf | spacing [secondary]; the `–` glyph [unverified] on Duden | Every pause dash in the corpus is a spaced em dash `—` (FAQ 128). **Keep `—`** in a humanizer pass: switching the glyph is a corpus-wide decision for its own PR. The dash count is what matters: 31 paragraphs have more than one, 73 dashes between them, e.g. `pace-power-absorption.tsx:17-22` (4), `carb-transporter-mix.tsx:39-46` (4). |
| DE-P3 | Ranges (Bis-Strich): en dash without spaces, `30–60 g` (Duden; DIN 5008 spaces it).                                                                                         | https://de.wikipedia.org/wiki/Halbgeviertstrich · https://www.susemihl-texte.de/bindestrich-trennstrich-gedankenstrich-bis-strich-was-ist-eigentlich-was/                                                                                                                       | [secondary]                                              | Mixed (`1–2,5 Stunden` `carbs-per-hour-by-intensity.tsx:26`; `5-10 g` `gut-training-carb-tolerance.tsx:26`; `15-20 %` `bottle-refill-planning.tsx:39`). **Do not change** a range: numbers are on the Do-not-touch list.                                                                                                                      |
| DE-P4 | A space between number and unit, and before `%` (`90 g`, `20 %`), ideally non-breaking. Compounds have none (`2%-Schwelle` → `2-%-Schwelle`).                               | https://de.wikipedia.org/wiki/Prozentzeichen · https://languagetool.org/insights/de/beitrag/stil-prozentsymbol/                                                                                                                                                                 | [secondary] (LanguageTool says Duden requires the space) | `%` is mixed: `1,3%` `hydration-water-per-hour.tsx:59`, `ca. 20%` (sources line, `heat-carb-plan.tsx:81`) against `50 %` `carb-transporter-mix.tsx:44`. **Leave it**: units are on the Do-not-touch list; a unification belongs in its own PR.                                                                                                |
| DE-P5 | Decimal comma (`2,5`, `0,18 g`).                                                                                                                                            | none found                                                                                                                                                                                                                                                                      | [unverified]                                             | Compliant.                                                                                                                                                                                                                                                                                                                                    |
| DE-P6 | Comma before every subordinate clause (_dass, weil, wenn_, relative clauses), a pair around an inserted one (D 118).                                                        | https://www.duden.de/sprachwissen/rechtschreibregeln/komma                                                                                                                                                                                                                      | [extract]                                                | Compliant. Dash pairs you turn into commas must close the clause: „…, die jede harte Anstrengung verursacht, …“.                                                                                                                                                                                                                              |
| DE-P7 | Infinitive groups: comma required after _um, ohne, statt/anstatt, außer, als_, and when the group hangs on a noun or a correlate (_es, daran, darauf_); otherwise optional. | https://www.duden.de/sprachwissen/sprachratgeber/Das-Komma-bei-Infinitivgruppen · https://www.duden.de/sprachwissen/sprachratgeber/Kein-Komma-bei-Infinitivgruppen                                                                                                              | [extract]                                                | Compliant (`fueling-100km-vs-300km.tsx:67` „statt darauf zu vertrauen, dass…“).                                                                                                                                                                                                                                                               |

**Dash pairs inside a comma.** `sodium-electrolytes-cycling.tsx:63-64` „— aus einem Labortest oder
geschätzt anhand der oben beschriebenen Salty-Sweater-Anzeichen —, kannst du…“: the comma after the
closing dash is correct German, but it is still two dashes. Turn the pair into parentheses: „Wenn du deine
eigene Schweiß-Natriumkonzentration kennst (aus einem Labortest oder geschätzt anhand der oben
beschriebenen Anzeichen), kannst du…“.

## 2. Traces of the translation (DE-T)

Each entry: the pattern, its strength, the corpus count, a verbatim example and a rewrite with the same
meaning.

**DE-T1. Possessive _dein_ where German uses the article (_dein Darm, deine Muskeln_)** · _weak alone_;
act at three or more in a paragraph (Polish _Twój_ and English _your_ both pushed it in). 42 lines with
_dein-_ + Darm/Magen/Körper/Muskeln/Glykogen, 22 with the article.

- `bonk-crisis.tsx:22-24` „Deine Muskeln verbrennen Kohlenhydrate in einem Tempo, das von deiner
  Belastung abhängt: härteres Tempo, schnellerer Verbrauch. Dein Darm kann Kohlenhydrate nur in seinem
  eigenen Tempo liefern“ → „Die Muskeln verbrennen Kohlenhydrate umso schneller, je härter du fährst. Der
  Darm kann sie nur in seinem eigenen Tempo liefern“
- `pace-power-absorption.tsx:17-22` (_deine Anstrengung, dein Darm, dein Körper, dein Darm_ in one
  paragraph): keep one _dein_ where the reader's own body is the point, use the article for the rest.
- Keep it where it points at the user's own data or plan: „deine persönliche Aufnahmeobergrenze“
  (`carb-transporter-mix.tsx:60`), „deine trainierte Aufnahmeobergrenze“ (`pace-power-absorption.tsx:55`).

**DE-T2. Missing article (Polish has none)** · strong (a grammar slip). 5 hits.

| file:line                            | verbatim                                                | same meaning                                                        |
| ------------------------------------ | ------------------------------------------------------- | ------------------------------------------------------------------- |
| `rice-cake-bars.tsx:16-17`           | „Rice Cake ist eine der klassischen Antworten“          | „Der Rice Cake ist eine der klassischen Antworten“                  |
| `rice-cake-bars.tsx:61`              | „und nicht nur die Konsistenz von Gel“                  | „und nicht nur die Konsistenz der Gels“                             |
| `rice-cake-bars.tsx:62-63`           | „Der Sinn des Rice Cake als Abwechslung“                | „Als Abwechslung funktioniert der Rice Cake am besten, wenn…“       |
| `rice-cake-bars.tsx:69`              | „Füge Rice Cake zu deinem Plan hinzu →“                 | „Füge einen Rice Cake zu deinem Plan hinzu →“ (singular, `→` stays) |
| `sodium-electrolytes-cycling.tsx:34` | „was ohnehin schon in Gels oder Kohlenhydratmix steckt“ | „was ohnehin schon in Gels oder im Kohlenhydratmix steckt“          |

**DE-T3. _echt_ and _real_ for English "real" / Polish _realny_** · _weak alone_. 13 lines.

- `what-the-chart-shows.tsx:29-30` „Zwischen dem Essen von etwas und der Fähigkeit deines Körpers, es zu
  nutzen, vergeht echte Zeit.“ → „Zwischen dem Essen und dem Moment, in dem der Körper es nutzen kann,
  vergeht Zeit.“
- `gut-training-carb-tolerance.tsx:51` „Geschmacksermüdung ist ebenfalls ein reales Problem —“ →
  „Auch Geschmacksermüdung macht Probleme:“ (PL-C4 in the source).
- `running-vs-cycling-carbs.tsx:44` „in echte Probleme zu bringen“: keep „echte“. Here it marks how
  serious the problem is, and dropping it weakens the claim (stage-8 meaning review).
- Same tell: `bottle-vs-gel.tsx:10` „einen echten Trade-off“ (DE-T4), `hydration-water-per-hour.tsx:40`
  „einen echten Zielkonflikt“, `what-the-chart-shows.tsx:81` „zu einer echten Krise“,
  `carb-transporter-mix.tsx:36` „die reale Aufnahmeobergrenze“.
- `honey-sugar-diy-mix.tsx:55` „eine echte, deutlich günstigere Alternative“: _echt_ carries "viable"
  here (PL „realna”); write „eine brauchbare, deutlich günstigere Alternative“, never drop it (#151
  failure 15).
- Keep: „echten Fruchtgeschmack“ (fruit, not flavouring, `diy-flavor-additives.tsx:27`), „bei echter
  Hitze“ (against a cold day, `hydration-water-per-hour.tsx:70`), „in Echtzeit“.

**DE-T4. Anglicisms where German has a plain word** · _weak alone_ per term; act when two sit in one
paragraph. German cycling writing does use some (_Bikepacking, Snacks, Rice Cake_ as a dish name).
Hits: _Trade-off_ 1, _Sachet_ 3, _Fueling_ outside the app name 11 lines (_Fueling-Plan_, title _Fueling
bei 100 km_), _Presets_ 3, _Events_ 2, _Finisher_ 1, _killen_ 1.

- `bottle-vs-gel.tsx:10-11` „Jede Form hat einen echten Trade-off. Ein guter Fueling-Plan besteht nicht
  darin, eine Form für das ganze Rennen zu wählen,“ → „Jede Form hat ihre Vor- und Nachteile. Ein guter
  Verpflegungsplan besteht nicht darin, eine Form für das ganze Rennen zu wählen,“
- `fueling-100km-vs-300km.tsx:59-60` „kann gleichzeitig den Appetit killen“ → „kann gleichzeitig den
  Appetit verderben“ (also a register slip).
- `bottle-vs-gel.tsx:27-33` _Sachet_ ×3 → „Gelbeutel“ or „Gel“.
- `hydration-water-per-hour.tsx:82-83` „langsamere Finisher bei langen Events“ → „langsamere Teilnehmer
  bei langen Veranstaltungen“.
- _Presets_ in `honey-sugar-diy-mix.tsx:56,62` names the app's presets „Zucker“ and „Honig“ (glossary);
  „Voreinstellungen“ is the German word, but the term may stay where it names the app's feature, as in the
  CTA „Probiere die Zucker- und Honig-Presets aus →“.
- „Salty Sweaters“ (`sodium-electrolytes-cycling.tsx:24`) is introduced as a term in quotes: keep it on
  first mention; later „Salty-Sweater-Anzeichen“ (`:64`) can become „die oben beschriebenen Anzeichen“.

**DE-T5. Hyphenated noun stacks copied from English** · _weak alone_. 5 hits in prose (the sources
lines' „27°C-Hauttemperaturschwelle“ is on the Do-not-touch list).

- `running-vs-cycling-carbs.tsx:58-59` „Die Kohlenhydrat-pro-Stunde-Spannen nach Intensität und Dauer“ →
  „Die Spannen für Kohlenhydrate pro Stunde nach Intensität und Dauer“
- `bonk-crisis.tsx:47` „Sieh dir dein eigenes Zufuhr-Bedarf-Diagramm an →“ → „Sieh dir Zufuhr und Bedarf
  für deine eigene Strecke an →“ (CTA: target and `→` stay).
- Same tell: `carb-transporter-mix.tsx:50` (alt) „Glukose:Fruktose-Verhältnis-Presets“,
  `sodium-electrolytes-cycling.tsx:64` „Salty-Sweater-Anzeichen“, `honey-sugar-diy-mix.tsx:57`
  „Standard-Glukose-Fruktose-Verhältnis“.

**DE-T6. Literal metaphors and phrases from the English** · strong. 6 hits.

| file:line                            | verbatim                                                                                      | same meaning                                                                                           |
| ------------------------------------ | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `bottle-vs-gel.tsx:9`                | „Kohlenhydrate können auf verschiedene Arten zu dir kommen“                                   | „Kohlenhydrate kannst du auf verschiedene Arten aufnehmen“                                             |
| `diy-flavor-additives.tsx:60-61`     | „sie verändern den Geschmack, nicht die eigentliche Kohlenhydrat-Mathematik“                  | „sie verändern den Geschmack, nicht die Kohlenhydratrechnung“                                          |
| `honey-sugar-diy-mix.tsx:57-58`      | „sodass du mit derselben Aufnahme-Mathematik um beide Optionen herum planen kannst“           | „sodass du beide Optionen mit derselben Aufnahmerechnung planen kannst“ (_plan around_, PL-C11)        |
| `fueling-100km-vs-300km.tsx:46`      | „Auch die Logistik skaliert anders.“                                                          | „Mit der Distanz ändert sich auch die Logistik.“ (PL-C12)                                              |
| `hydration-water-per-hour.tsx:62-63` | „Behandle das als weiche Warnzone, nicht als Klippe.“                                         | „Behandle das als weiche Warnzone, nicht als harte Grenze.“ (the contrast stays: it corrects a belief) |
| `hydration-water-per-hour.tsx:81-83` | „dem einen akuten Notfall in diesem ganzen Themenfeld mit dokumentiertem Weg ins Krankenhaus“ | „dem einzigen akuten Notfall in diesem Bereich, der nachweislich im Krankenhaus enden kann“            |

**DE-T7. _man_ for the reader inside a du-text** · _weak alone_. 5 lines; 3 address the reader. A
generic _man_ is fine („Man verwechselt leicht…“, `pace-power-absorption.tsx:17`).

- `gut-training-carb-tolerance.tsx:17-18` „ist nicht fest — man kann sie trainieren, ähnlich wie einen
  Muskel“ → „ist nicht fest: Du kannst sie trainieren, ähnlich wie einen Muskel“
- `gut-training-carb-tolerance.tsx:21` „man kann sie nicht am Morgen vor dem Start einfach „einschalten“,
  indem man mehr trinkt“ → „du kannst sie nicht am Morgen vor dem Start einfach einschalten, indem du mehr
  trinkst“
- `fueling-100km-vs-300km.tsx:65-66` „wenn du müde bist, und einen geplanten Snack übersieht man leicht,
  wenn man halb schlafend auf dem Rad sitzt“ → „wenn du müde bist, und einen geplanten Snack übersiehst du
  leicht, wenn du halb schlafend auf dem Rad sitzt“

**DE-T8. Overlong sentences built around a dash insert** · _weak alone_, strong when the insert holds a
link. About a dozen prose sentences run past 40 words.

- `running-vs-cycling-carbs.tsx:38-45` „Dieses zusätzliche Durchschütteln — zusammen mit der Umleitung des
  Bluts vom Darm weg, die jede harte Anstrengung verursacht, beschrieben im Artikel darüber, ob Tempo oder
  Leistung beeinflussen, wie viel du aufnehmen kannst — reicht aus, um einen Magen, der auf dem Rad in
  Ordnung wäre, beim Laufen in echte Probleme zu bringen.“ → „Dazu kommt die Umleitung des Bluts vom Darm
  weg, die jede harte Anstrengung verursacht (beschrieben im Artikel darüber, ob Tempo oder Leistung
  beeinflussen, wie viel du aufnehmen kannst). Beides zusammen reicht aus, um einen Magen, der auf dem Rad
  in Ordnung wäre, beim Laufen in Schwierigkeiten zu bringen.“ The link and its `{' '}` stay around the same
  words (M9).

**DE-T9. _vs._ and _einen Unterschied machen_ in titles** · _weak alone_. _vs._ 4 in titles and UI
(`fueling-100km-vs-300km.tsx:8`, `running-vs-cycling-carbs.tsx:14`, `strings.ts:1900`); _einen
Unterschied machen_ 1 (`sodium-electrolytes-cycling.tsx:14`). Titles are registry proposals: „Laufen oder
Radfahren: …“, „…: wann zusätzliche Elektrolyte wirklich etwas bringen“. Sources lines keep _vs._

## 3. German AI tells (DE-A)

**DE-A1. Intensifier stack _tatsächlich, wirklich, genau, einfach, eigentlich_** · _weak alone_; the
densest tell in the corpus. Lines: _tatsächlich_ 28, _wirklich_ 21, _genau_ 19, _einfach_ 15,
_eigentlich_ 6.

- `pace-power-absorption.tsx:20-22` „Die Aufnahme — wie viele Kohlenhydrate pro Stunde dein Darm
  tatsächlich verarbeitet — hängt hauptsächlich von einem ganz anderen Mechanismus ab“ → „Die Aufnahme,
  also wie viele Kohlenhydrate pro Stunde der Darm verarbeitet, hängt hauptsächlich von einem ganz anderen
  Mechanismus ab“ (_hauptsächlich_ stays: M4.)
- `what-the-chart-shows.tsx:89-91` „Flüssigkeit funktioniert genau gleich, mit ihrem eigenen Linienpaar:
  getrunkene Flüssigkeit gegen Schweißverlust — du verfolgst es auf dieselbe Weise, nur für die
  Flüssigkeitszufuhr statt für Kohlenhydrate.“ → „Flüssigkeit funktioniert gleich, mit einem eigenen
  Linienpaar: getrunkene Flüssigkeit gegen Schweißverlust. Du verfolgst sie wie die Kohlenhydrate, nur für
  die Flüssigkeitszufuhr.“ (PL-C6 has the same rewrite.)
- Keep it where it carries a contrast or a precision claim: „die du tatsächlich zuführst“ (planned against
  real, `bonk-crisis.tsx:19`), „sodass du genau weißt“ (the app's output, `bottle-refill-planning.tsx:33`;
  #151 failure 7), „die 2%-Schwelle selbst ist tatsächlich umstritten“ (`hydration-water-per-hour.tsx:60-61`),
  and every title (registry proposals).

**DE-A2. „nicht X, sondern Y“, „nicht nur X — auch Y“** · §1, strong. _nicht nur_ 16 lines, _sondern_ 6.
One template repeats across articles: `sodium-electrolytes-cycling.tsx:56-57` „Die Erkenntnis lautet nicht
„…“, sondern „…““ and `running-vs-cycling-carbs.tsx:56-57` „Die praktische Schlussfolgerung lautet nicht
„…“. Sie lautet eher „…““.

- `carb-transporter-mix.tsx:39` „Das ist nicht nur Theorie — es wurde direkt gemessen.“ → „Direkte
  Messungen bestätigen diese Theorie.“
- `diy-flavor-additives.tsx:44-45` „Eine Prise Salz liefert nicht nur Natrium — sie wirkt auch als
  Geschmacksverstärker, genau wie in der Küche“ → „Eine Prise Salz liefert Natrium, wirkt aber auch als
  Geschmacksverstärker, wie in der Küche“
- `heat-carb-plan.tsx:26-28` „Hitze sorgt also nicht nur dafür, dass du mehr schwitzt — sie kann auch
  deinen Darm etwas weniger leistungsfähig machen“ → „In der Hitze schwitzt du also mehr, und der Darm kann
  etwas weniger leistungsfähig werden“ (_kann_ and _etwas_ stay: M4, M5.)
- `heat-carb-plan.tsx:17` „Hitze erhöht deine Schweißrate, aber das ist nicht alles —“ → „Hitze erhöht
  deine Schweißrate und belastet den Körper zusätzlich…“
- `what-the-chart-shows.tsx:76-77` „nicht in einem dramatischen Moment, sondern Minute für Minute,
  Kilometer für Kilometer“ → „Minute für Minute, Kilometer für Kilometer statt in einem dramatischen Moment“
  (with _still_, DE-A1).
- Keep a contrast that corrects a belief the reader holds: „Deshalb ist der Rat „trink einfach mehr“
  unvollständig“ (`heat-carb-plan.tsx:31`), „keine harte physiologische Grenze“
  (`gut-training-carb-tolerance.tsx:81`), the warning zone in DE-T6.

**DE-A3. Staged run-ups, announced surprises and staging labels** · §4, strong. 9 hits.

- `pace-power-absorption.tsx:36-37` „Und hier kommt die Überraschung: In der Praxis bleibt diese
  Aufnahmeobergrenze über den größten Teil des Intensitätsbereichs, in dem du tatsächlich fährst, ungefähr
  konstant.“ → „In der Praxis bleibt diese Aufnahmeobergrenze über den größten Teil des
  Intensitätsbereichs, in dem du fährst, ungefähr konstant.“
- `fueling-100km-vs-300km.tsx:13-14` „Schauen wir, was sich konkret ändert.“ → cut.
- `running-vs-cycling-carbs.tsx:24` „Fangen wir mit dem an, was gleich bleibt.“ → cut.
- `running-vs-cycling-carbs.tsx:48-49` „Die Zahlen bestätigen das. Studien zu Ultra-Wettkämpfen zeigen
  Magen-Darm-Beschwerden bei 70-85% der Läufer“ → „Das bestätigen Studien zu Ultra-Wettkämpfen: Sie zeigen
  Magen-Darm-Beschwerden bei 70-85% der Läufer“
- `fueling-100km-vs-300km.tsx:23` „Die gute Nachricht: Bei ein paar Stunden…“ → „Zum Glück hat sich bei
  ein paar Stunden…“
- `fueling-100km-vs-300km.tsx:25-27` „Das Hauptrisiko ist simpel: zu früh die Kohlenhydrate ausgehen
  lassen, und die Beine spüren es auf den letzten Kilometern.“ → „Das Hauptrisiko: Gehen die Kohlenhydrate
  zu früh aus, spüren es die Beine auf den letzten Kilometern.“ or „Das Hauptrisiko besteht darin, dass dir
  die Kohlenhydrate zu früh ausgehen und die Beine es auf den letzten Kilometern spüren.“
- „Denk daran:“ (`carbs-per-hour-by-intensity.tsx:17`, `bottle-refill-planning.tsx:38-39`) and „Kurz
  gesagt:“ (`malto-fructose-blend.tsx:30`): drop the label, keep the sentence.
- „Das Problem:“ (`bottle-vs-gel.tsx:17`) and „Der Nachteil:“ (`:30-31`) are _weak alone_: they name a
  drawback the paragraph needs.

**DE-A4. One-line closers and aphorisms** · §2, §3, strong. 7 hits.

- `bottle-refill-planning.tsx:38-40` „Füge Punkte hinzu, bevor die Lücke zu groß wird, nicht wenn es schon
  zu spät ist. Denk daran: Nachfüllen bei 15-20 % Restvorrat ist ein Plan, Nachfüllen bei null Prozent
  ist eine Krise.“ → „Füge Punkte hinzu, bevor die Lücke zu groß wird, nicht wenn es schon zu spät ist.
  Nachfüllen bei 15-20 % Restvorrat gehört zum Plan, Nachfüllen bei null Prozent bedeutet schon eine
  Krise.“ (_Restvorrat_ stays the whole supply, not the bottles: #151 failure 2.)
- `bonk-crisis.tsx:29-31` „Sind diese Reserven fast leer, kann dein Körper die Leistung nicht mehr halten:
  Das Tempo bricht schnell ein, zusammen mit Konzentration und Koordination. Das ist der Hungerast.“ →
  „Sind diese Reserven fast leer, kommt der Hungerast: Der Körper kann die Leistung nicht mehr halten, das
  Tempo bricht schnell ein, zusammen mit Konzentration und Koordination.“
- `running-vs-cycling-carbs.tsx:51-53` „Gleiche Kohlenhydratzufuhr, ähnliche Intensität, völlig anderes
  Ergebnis — weil die Sportart selbst Teil der Belastung ist“ (also a §6 triad) → „Bei gleicher
  Kohlenhydratzufuhr und ähnlicher Intensität ist das Ergebnis völlig anders, weil die Sportart selbst Teil
  der Belastung ist, nicht nur die Anstrengung.“
- `diy-flavor-additives.tsx:17-18` „Der beste Kohlenhydratplan bringt nichts, wenn du einfach aufhörst,
  ihn umzusetzen.“: a closer that restates the paragraph, as in PL-A2. Cut it only if the claim (a plan
  works only if you follow it) is still in the paragraph; otherwise keep it and drop _einfach_.
- `what-the-chart-shows.tsx:65-67` „…Stunde für Stunde nebeneinander zu beobachten, ist der Kern des
  Lesens dieses Diagramms.“ → „Beim Lesen dieses Diagramms geht es vor allem darum, beide Linien (Bedarf
  und Aufgenommenes) Stunde für Stunde nebeneinander zu beobachten.“
- `what-the-chart-shows.tsx:99-102` „Diesen gesamten Prozess direkt sichtbar zu machen, statt einer
  einzigen Zahl, ist der eigentliche Sinn dieses Diagramms. Es verwandelt die Frage „Habe ich heute genug
  gegessen?“, die du sonst erst nach der Fahrt beantwortest, in etwas, das du im Voraus siehst — Stunden im
  Voraus — und noch korrigieren kannst.“ → „Deshalb zeigt das Diagramm den ganzen Prozess statt einer
  einzigen Zahl: Ob du heute genug gegessen hast, siehst du nicht erst nach der Fahrt, sondern Stunden im Voraus,
  wenn du es noch korrigieren kannst.“ (also drops the first-person question, which steps out of the du voice.)
- `pace-power-absorption.tsx:67-68` „Die Wahrheit zeigt erst ein Test bei der Intensität, mit der du
  tatsächlich an den Start gehst.“ → „Wie du sie dort verträgst, zeigt erst ein Test bei der Intensität,
  mit der du an den Start gehst.“ It stays a statement (M5; #151 turned the EN one into an instruction).

**DE-A5. „X spielt eine Rolle.“ as a short stand-alone sentence** · _weak alone_; strong as a one-line
opener (§2). 3 hits.

- `carb-transporter-mix.tsx:54-55` „Das Verhältnis spielt eine Rolle. Zu viel Fruktose, und du
  verschenkst Kapazität am Glukose-Tor; zu wenig, und du verschenkst Kapazität am Fruktose-Tor.“ → „Auf das
  Verhältnis kommt es an: Bei zu viel Fruktose verschenkst du Kapazität am Glukose-Tor, bei zu wenig am
  Fruktose-Tor.“
- Same pattern: `malto-fructose-blend.tsx:40`, `heat-carb-plan.tsx:57`.

**DE-A6. „Dieses Phänomen wird manchmal X genannt.“** · _weak alone_. 1 hit (PL-C23 in the source).

- `fueling-100km-vs-300km.tsx:37-38` „…kann in der achten Stunde kaum noch runtergehen. Dieses Phänomen
  wird manchmal Geschmacksermüdung genannt.“ → „…kann in der achten Stunde kaum noch runtergehen
  (manchmal Geschmacksermüdung genannt).“

**DE-A7. Synonym cycling for one concept** · _weak alone_. Pick one word per concept per article.

- The transporter metaphor: _Kanal_ and _Tor_ inside `carb-transporter-mix.tsx` (`:18` „Kanäle“, `:30`
  „Kanal“, `:35` „Tore“, `:55` „Glukose-Tor“); _Tür_ in `honey-sugar-diy-mix.tsx`; _Tor_ in
  `malto-fructose-blend.tsx:36`. Within one article, use one.
- The limit: `gut-training-carb-tolerance.tsx:75-83` cycles _Limit, Aufnahmeobergrenze, Limits,
  Standardgrenze, Grenze, Grenze_. For the app's line use **Aufnahmeobergrenze** (glossary;
  _Aufnahmegrenze_ fails the test); a plain _Obergrenze_ for physiology is fine.
- _Gele_ and _Gels_ both occur (6 and 8 lines; Duden lists both): keep one plural per article.

**DE-A8. Scare quotes around figurative words** · _weak alone_; act at two per article. 6 hits:
„zurücksetzt“ (`bottle-vs-gel.tsx:41`), „geliehen“ (`heat-carb-plan.tsx:20`), „belebt“
(`diy-flavor-additives.tsx:46`), „einschalten“ (`gut-training-carb-tolerance.tsx:21`), „Türen“
(`honey-sugar-diy-mix.tsx:17`), „salzig“ (`sodium-electrolytes-cycling.tsx:39`).

- `bottle-vs-gel.tsx:41` „weil sie den süßen Geschmack im Mund „zurücksetzt““ → „weil sie den süßen
  Geschmack im Mund neutralisiert“.
- Keep quotes, as `„…“`, for app labels and presets („Izo“, „Zucker“, „Honig“, „Salz“), quoted advice
  („trink einfach mehr“) and a term on first mention („Salty Sweaters“).

## 4. Form of address

The corpus speaks to the reader as **du**, lowercase throughout. Formal _Sie/Ihnen/Ihr_: 0 hits; the `address` content test checks for
it. The capitalized _Sie_ and _Ihr_ in the corpus are sentence-initial "they/it" („Sie hängt von deiner
Körpergröße […] ab“, `hydration-water-per-hour.tsx:17`; „Ihr gegenüber steht…“,
`what-the-chart-shows.tsx:62`). The editorial _wir_ („beschreiben wir“, `malto-fructose-blend.tsx:26`)
is fine; _man_ for the reader is DE-T7.

**Gender-neutral second person.** German verbs, participles and predicate adjectives addressed to _du_
are not gender-marked („konzentriert auf deine Atmung“ is neutral), so the problem is limited to role
nouns. One hit: `carbs-per-hour-by-intensity.tsx:61-62` „bist du ein größerer Fahrer, ziel eher auf die
obere Grenze des angegebenen Bereichs“ → „wiegst du mehr, ziel eher auf die obere Grenze des angegebenen
Bereichs“. Generic masculine in the third person (_Radfahrer, Fahrer, Läufer, Freizeitfahrer_) is fine,
as is the deliberate „55 kg schwere Läuferin“ (`hydration-water-per-hour.tsx:57-58`). No gender star,
colon or slash forms.

## 5. Terms

- **App labels**: when prose names an element of the app, use the label from the glossary below, declined
  as needed. Known drifts in the prose:
  - _Verpflegungspunkt_ against the UI's **Stopp**: `bottle-refill-planning.tsx:31-32` „kannst du einen
    Verpflegungspunkt (Stop/Laden) hinzufügen“ names the app's stop (UI button „Stopp hinzufügen“, list
    „Stopps“, default name „Laden“) and also spells it the English way. Write „kannst du einen Stopp (z. B.
    einen Laden) hinzufügen“. The CTA „Füge Verpflegungspunkte zu deiner Route hinzu →“ (`:44`) names the
    same button: „Füge Stopps zu deiner Route hinzu →“. A real-world place stays natural: „an einem
    Verpflegungspunkt oder an einer Wasserquelle“ (`:23`), „an jedem Verpflegungspunkt“
    (`hydration-water-per-hour.tsx:83`), „Nachfüllpunkte im Voraus einzuplanen“ (link text,
    `fueling-100km-vs-300km.tsx:52`).
  - _Obergrenze_, _Limit_, _Begrenzungslinie_ for the **Aufnahmeobergrenze** line (DE-A7). The CTA „Sieh dir
    Bedarf und Obergrenze gemeinsam an →“ (`pace-power-absorption.tsx:90`) may say „Aufnahmeobergrenze“.
  - _Iso-Getränk_ (prose, the drink in general) against **Izo** (the app's fill content): both are fine in
    their place; write „Izo“ in quotes only when naming the app's mix or fill.
  - The UI itself says _Einbruch_ for a bonk („Größter Einbruch“); the FAQ's _Hungerast_ is the right word
    in prose.
- **Cycling words stay**: _Hungerast, Flasche, Trinkflasche, Gel, Riegel, Trikottasche, Antritt,
  Anstieg, Schwelle, Renntempo, Bikepacking, Ultra-Fahrt, Rice Cake_.
- **Numbers, units and science**: SGLT1/GLUT5, _et al._, journal abbreviations, _ca._, _z. B._, `g/h`: as
  written.

## 6. Not tells: keep them

- The legal disclaimer (`ftLegalBody`, `strings.ts:1885`), sources lines, link targets, the `→` of
  call-to-action links, the closing app paragraph of each article (the site's template).
- Hedges that carry the sources' uncertainty: _etwa, ca., ungefähr, grob, meist, oft, häufig, kann,
  etwas, leicht_ (M4; not §9 stacking).
- Native idioms that look like calques: _auf dem Papier_ (`running-vs-cycling-carbs.tsx:20`), _die halbe
  Wahrheit_ (`pace-power-absorption.tsx:27`), _nach hinten losgehen_ (`heat-carb-plan.tsx:34`), _auf
  Nummer sicher_ (`hydration-water-per-hour.tsx:83`), _runtergehen_ for food.
- Link text that repeats another article's title, e.g. „warum du nicht mehr als ca. 90 g Kohlenhydrate
  pro Stunde aufnehmen kannst“.
- The landing page's question headlines and its `·` feature list; the autoplan "thinking" lines in
  `strings.ts` (a persona's jokes).
- Checked and dropped as tells (no hits, or normal here): chains of _dass_ (0 sentences with two),
  _darüber hinaus_ as a connector (the one hit, `strings.ts:2232`, means "beyond that amount"),
  _entscheidend_ (0), _Sinn machen_ (0; „Sinn ergeben“ is used correctly), _zudem, des Weiteren,
  spannend, vielfältig, nahtlos_ (0), formal address (0).

## 7. Glossary

The app's own labels from `strings.ts`. When prose names this element of the app, use the label
(declined as needed). Entries with "Never" are enforced by the `glossary` content test.

<!-- glossary:start -->

<!-- Generated from src/content/glossary.ts by `node scripts/gen-glossary.mjs`; do not edit. -->

- **Aufnahmeobergrenze** (`legCap`): the absorption limit, the dashed line on the carb chart (legend, summary card). Never: `Aufnahmegrenze\p{L}*`, `Aufnahmelimits?` (regex, checked by the tests).
- **Bedarf** (`need`): the requirement line, what you need per hour (chart legend).
- **Aufgenommen** (`absorbed`): the absorbed line, what the gut actually takes in (chart legend).
- **Defizit** (`chartHelpDeficitLabel`): the deficit, hours where you absorb less than you need (chart help).
- **Im Magen** (`gutLane`): the gut lane, what sits in the stomach (chart strip).
- **Flasche** (`setupAddBottle`): bottle (gear type).
- **Flask** (`setupAddFlask`): soft flask (gear type).
- **Trinkblase** (`setupAddBladder`): hydration pack / bladder (gear type).
- **Izo** (`izo`): sports drink as the content of a fill (next to water and gel).
- **Gel** (`gel`): gel, as a fill content and a mix type.
- **Zucker** (`ratioLabelSugar`): the table-sugar mix preset.
- **Honig** (`ratioLabelHoney`): the honey mix preset.
- **Füllung** (`fill`): one filling of a bottle, a bar on the chart.
- **Nachfüllungen** (`refills`): refills, the fills after the first one (recipes, timeline).
- **Stopps** (`shareStatStops`): stops, where you refill or buy food on the route.
- **Laden** (`shopDefaultName`): the default name of a stop.
- **Mix** (`tabMix`): the Mix tab (drink and gel recipe settings).
- **Flaschenrezepte** (`recipes`): the bottle recipes card, grams to measure per fill.
- **Plan vorschlagen** (`autoplanButton`): the autoplan button.

<!-- glossary:end -->
