# Polish overlay (pl)

Polish is the source language of the site: every FAQ article is written in Polish first and
machine-translated into the others. This overlay adds Polish rules to `core.md` and
`references/project.md`; where it disagrees with the core, it wins (see `SKILL.md`). It never loosens
the Meaning rules in `references/project.md`.

Corpus behind it (about 11,700 words): `src/faq/articles/pl/*.tsx`, `src/landing/Landing.pl.tsx`, the
`pl` table of `src/i18n/strings.ts` and the `pl` entries of `src/faq/registry.ts`. `file:line` refs are
lines on `master` at 1503711; later fixes may shift them by a few lines. Hit counts come from a regex
pass over that corpus.

Ids: `PL-P*` punctuation, `PL-C*` calques from English, `PL-A*` other Polish AI tells. Where a pattern
refines an upstream one, its § is given. As in the core, a pattern marked _weak alone_ needs another
tell in the same paragraph before you act on it; the others justify an edit on one sighting.

## 1. Punctuation (PL-P)

House policy, stricter than the norm: quotes `„…”`, at most one pause dash per paragraph. The dash is
ordinary Polish punctuation; what gives AI text away is how often it appears.

**How the sources were checked.** `sjp.pwn.pl` and `rjp.pan.pl` could not be opened from the research
session (blocked by its network policy). Every rule marked **[extract]** comes from a search engine's
extract of the cited page: the URL is real, but nobody read the page itself. **[unverified]** means no
official page was found: model knowledge, to be checked. Re-fetch the URLs to upgrade them.

| Id     | Rule                                                                                                                                                                                      | Source                                                                                                                                                                                                                                          | Status                                                     | Corpus, and what to do                                                                                                                                                                                                                                                                                                                   |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PL-P1  | The myślnik is standard punctuation. It sets off insertions (stronger than commas, weaker than parentheses), marks an omitted predicate, and can stand for an omitted _jest_ before _to_. | https://sjp.pwn.pl/zasady/Myslnik;629819.html · https://sjp.pwn.pl/zasady/407-93-7-myslnik-i-wtracenia;629826.html · https://sjp.pwn.pl/poradnia/haslo/myslnik-jako-znak-opuszczenia;9688.html                                                  | [extract]                                                  | Legitimate; density is the problem (PL-A4).                                                                                                                                                                                                                                                                                              |
| PL-P2  | Pauza (—) and półpauza (–) can both serve as myślnik; use one consistently.                                                                                                               | https://sjp.pwn.pl/poradnia/haslo/Pauza-i-polpauza;22084.html                                                                                                                                                                                   | [extract]                                                  | The corpus uses pauza `—` (195 times). Keep pauza.                                                                                                                                                                                                                                                                                       |
| PL-P3  | A dash used as punctuation has a space on both sides; a półpauza joining two numbers usually has none.                                                                                    | https://sjp.pwn.pl/poradnia/haslo/Myslnik-pauza-minus;16280.html · https://sjp.pwn.pl/poradnia/haslo/polpauza-miedzy-liczbami;1465.html                                                                                                         | [extract]                                                  | Compliant.                                                                                                                                                                                                                                                                                                                               |
| PL-P4  | Ranges: the editorial norm is a półpauza without spaces (`14–19`); a hyphen is tolerated; one form per publication.                                                                       | https://sjp.pwn.pl/poradnia/haslo/przedzialy-liczbowe;12896.html · https://sjp.pwn.pl/poradnia/haslo/dywiz-czy-polpauza;10411.html · https://sjp.pwn.pl/poradnia/haslo/przedzialy-czasowe;8030.html                                             | [extract]                                                  | Mixed (8 półpauza, 7 hyphen, e.g. `bottle-refill-planning.tsx:39` „15-20%”). **Do not change** a range in a humanizer pass: numbers are on the Do-not-touch list. A unification belongs in its own PR.                                                                                                                                   |
| PL-P5  | The Polish quotation mark is `„…”`; other marks in print are a typographic error.                                                                                                         | https://sjp.pwn.pl/poradnia/haslo/cudzyslow-polski;20834.html · https://sjp.pwn.pl/zasady/Cudzyslow;629866.html                                                                                                                                 | [extract]                                                  | 27 lines of FAQ prose use `"…"` (e.g. `bonk-crisis.tsx:13`, `what-the-chart-shows.tsx:52`); `strings.ts` uses `„…”`. Convert every straight pair in prose you edit to `„…”`.                                                                                                                                                             |
| PL-P6  | Nested quotes: outer `„…”`, inner `«…»` or `»…«`, one style kept.                                                                                                                         | https://sjp.pwn.pl/poradnia/haslo/cudzyslow-w-cudzyslowie;14669.html · https://sjp.pwn.pl/poradnia/haslo/akapity-i-cudzyslowy-wewnetrzne;11112.html                                                                                             | [extract]                                                  | None in the corpus. Use `„… »…« …”`.                                                                                                                                                                                                                                                                                                     |
| PL-P7  | Quotation marks are overused for irony; do not put them around figurative words or set phrases.                                                                                           | https://rjp.pan.pl/app/uploads/2025/12/2-zalacznik-do-komunikatu-po-redakcji-do-druku11-25-wersja-ostateczna-jednolita.pdf                                                                                                                      | [extract]                                                  | 8 scare quotes; see PL-A8.                                                                                                                                                                                                                                                                                                               |
| PL-P8  | Comma before _że_ opening a clause; with _chyba że, mimo że, dlatego że, zwłaszcza że_ the comma goes before the whole unit; none after _i/albo/oraz_ (_i że_).                           | https://sjp.pwn.pl/poradnia/haslo/przecinek-przed-ze;16504.html · https://sjp.pwn.pl/poradnia/haslo/Chyba-ze-i-inne-spojniki-z-ze;16506.html · https://sjp.pwn.pl/poradnia/haslo/Polaczenia-i-ze-albo-ze-i-jak-i-ktory-bez-przecinka;19902.html | [extract]                                                  | Compliant.                                                                                                                                                                                                                                                                                                                               |
| PL-P9  | A relative clause with _który_ is set off by commas; an embedded one needs two.                                                                                                           | https://sjp.pwn.pl/poradnia/haslo/Konieczne-dwa-przecinki;18917.html · https://sjp.pwn.pl/poradnia/haslo/Interpunkcja-wtracenia;16978.html                                                                                                      | [extract], partial (the basic rule itself is [unverified]) | Compliant.                                                                                                                                                                                                                                                                                                                               |
| PL-P10 | Comma before _aby/żeby_ opening a clause.                                                                                                                                                 | none found                                                                                                                                                                                                                                      | [unverified]                                               | Compliant.                                                                                                                                                                                                                                                                                                                               |
| PL-P11 | _czy_ meaning _albo/lub_ takes no comma; a repeated _czy…, czy…_ takes one before the second; _czy_ opening an indirect question takes one.                                               | https://sjp.pwn.pl/poradnia/haslo/przecinek-przed-czy;21112.html · https://sjp.pwn.pl/poradnia/haslo/przecinek-przed-powtorzonym-czy;4145.html                                                                                                  | [extract]                                                  | 5 errors: `bottle-refill-planning.tsx:22` „na pit stopie, czy przy źródle wody”; `bottle-vs-gel.tsx:54` „żel, czy banana”; `diy-flavor-additives.tsx:29` „na bidon, czy żel”; `diy-flavor-additives.tsx:41` „Jeśli izotonik, czy żel smakuje”; `Landing.pl.tsx:470` „biegasz, czy uprawiasz inny sport”. Drop the comma (or use _albo_). |
| PL-P12 | No comma between subject and predicate, nor before _to_ that introduces a nominal predicate.                                                                                              | https://sjp.pwn.pl/poradnia/haslo/przecinek-przed-to;19281.html · https://sjp.pwn.pl/poradnia/haslo/Watpliwosc-interpunkcyjna;22877.html                                                                                                        | [extract]                                                  | 2 errors: `carbs-per-hour-by-intensity.tsx:47` „…bez pomiaru mocy czy tętna, to zadanie sobie pytania”; `diy-flavor-additives.tsx:19-20` „Kilka kropli soku z cytryny, limonki albo pomarańczy, potrafi zmienić smak”.                                                                                                                   |
| PL-P13 | Decimal comma (`2,15`), never a point; no dot or comma as a thousands separator.                                                                                                          | https://sjp.pwn.pl/poradnia/haslo/Separator-dziesietny;18756.html · https://sjp.pwn.pl/poradnia/haslo/Reguly-zapisu-liczb;21756.html                                                                                                            | [extract]                                                  | Compliant.                                                                                                                                                                                                                                                                                                                               |
| PL-P14 | A space between a number and its unit: `60 g`, `5 km`.                                                                                                                                    | https://sjp.pwn.pl/poradnia/haslo/Odstepy-lub-ich-brak-w-oznaczeniach-jednostek-miar;16709.html · https://sjp.pwn.pl/poradnia/haslo/20-km-20km;126.html                                                                                         | [extract]                                                  | Compliant.                                                                                                                                                                                                                                                                                                                               |
| PL-P15 | Degrees Celsius: the PWN extract says no space (`30°C`), SI practice puts one (`30 °C`). The sources conflict.                                                                            | https://sjp.pwn.pl/poradnia/haslo/procent-i-stopien-Celsjusza;4189.html                                                                                                                                                                         | [extract] for PWN; SI **[unverified]**                     | Mixed (`hydration-water-per-hour.tsx:64` „27 °C”, `:96` „27°C”). Leave it: a project decision, not a style fix.                                                                                                                                                                                                                          |
| PL-P16 | Percent: `20%` and `20 %` are both correct.                                                                                                                                               | https://sjp.pwn.pl/poradnia/haslo/Jeszcze-raz-o-spacji-lub-jej-braku-po-znaku;21530.html · https://sjp.pwn.pl/poradnia/haslo/50percent-czy-50-percent;24560.html                                                                                | [extract]                                                  | The corpus writes `20%`. Keep it.                                                                                                                                                                                                                                                                                                        |
| PL-P17 | Capitalizing _Ty/Twój/Ci_ is optional courtesy, recommended in copy addressed to the reader.                                                                                              | https://sjp.pwn.pl/poradnia/haslo/uzycie-wielkiej-lite;22771.html · https://sjp.pwn.pl/poradnia/haslo/zaimki-w-zwrotach-do-czytelnika;12352.html                                                                                                | [extract]                                                  | 100% capitalized; see section 4.                                                                                                                                                                                                                                                                                                         |

Other slips worth fixing when you edit the sentence anyway (standard clause commas, **[unverified]**):
`bonk-crisis.tsx:36` „Sygnał ostrzegawczy widać zanim to nastąpi” (comma before _zanim_);
`what-the-chart-shows.tsx:43` „Zjedzenie więcej niż wynosi sufit nic nie daje” → „Zjedzenie więcej, niż
wynosi limit, nic nie daje”; typo `diy-flavor-additives.tsx:50` „meltodekstryna”. Leave „vs” / „vs.” as
it is (which is right is [unverified], and titles are registry decisions).

**Dash density.** FAQ prose has 130 pause dashes in 158 paragraphs; 30 paragraphs have 2 to 4 (e.g.
`bonk-crisis.tsx:18`, `carb-transporter-mix.tsx:38`, `pace-power-absorption.tsx:14` with 4 each). The
`dashes` content test lists them; a pass leaves at most one per paragraph (PL-A4).

## 2. Calques from English (PL-C)

Each entry: the pattern, its strength, the corpus count, a verbatim example and a rewrite with the same
meaning. Where the natural fix would change the meaning, the entry says so.

**PL-C1. Possessive _Twój/Twoje_ where Polish leaves the owner implied** · _weak alone_; act at three or
more in a paragraph, or on body parts. 53 hits; 16 on body parts (_Twoje jelito, Twój żołądek_);
`pace-power-absorption.tsx` has 7.

- `what-the-chart-shows.tsx:36` „Bez względu na to, ile zjesz, Twoje jelito wpuści do krwiobiegu tylko
  ograniczoną ilość węglowodanów na godzinę.” → „Bez względu na to, ile zjesz, jelito wpuści do
  krwiobiegu tylko ograniczoną ilość węglowodanów na godzinę.” (_zjesz_ already says whose gut.)
- `pace-power-absorption.tsx:15-16` „…ile węglowodanów spala Twój wysiłek i ile węglowodanów jest w
  stanie wchłonąć Twoje jelito.” → „…ile węglowodanów spalasz w wysiłku, a ile zdoła wchłonąć jelito.”
  (Not „ile z nich”: that would make the second amount part of the first.)
- Keep where the possessive points at the user's own data: `strings.ts:532` „To Twój żołądek”,
  `strings.ts:771` „Ty i Twój sprzęt”.

**PL-C2. _jest w stanie_ + infinitive for plain capacity** · _weak alone_. 7 hits, 4 in
`pace-power-absorption.tsx`.

- `heat-carb-plan.tsx:39` „bliżej tego, co jelito jest w stanie spokojnie obsłużyć” → „bliżej tego, co
  jelito spokojnie obsłuży”.
- `pace-power-absorption.tsx:71` „więcej, niż jest ono w stanie dostarczyć” → „więcej, niż ono zdoła
  dostarczyć”.

**PL-C3. The app as enabler: _Carb Fueling pozwala (Ci)_ + infinitive** · _weak alone_, and
**meaning-critical**. 7 hits; app as subject at `bottle-refill-planning.tsx:32`, `bottle-vs-gel.tsx:53`,
`fueling-100km-vs-300km.tsx:65`.

- `bottle-vs-gel.tsx:53` „Carb Fueling pozwala zaplanować wszystkie trzy formy naraz.” → „W Carb Fueling
  możesz zaplanować wszystkie trzy formy naraz.”
- _pozwala Ci zrobić X_ means the user does X with the tool. Never rewrite it as _Carb Fueling robi X_:
  that claims an automatic feature (project.md M8, #151 failure 1).
- Keep the possibility explicit. Prefer „W Carb Fueling możesz zaplanować…” over a bare perfective
  future („W Carb Fueling zaplanujesz…”): the future can read as a promise of what will happen, and
  the meaning reviewer flags it as a weight-2 modality change (stage 5 calibration).

**PL-C4. _realny / realnie_ for _real, really, realistic_** · _weak alone_, strong in clusters. 22 hits.

- `running-vs-cycling-carbs.tsx:43-44` „na biegu zaczął sprawiać realne problemy”: keep „realne”. Here it
  marks how serious the problem is, and dropping it weakens the claim (stage-8 meaning review).
- `gut-training-carb-tolerance.tsx:50` „Zmęczenie smakiem to też realny problem” → „Kłopot sprawia też
  zmęczenie smakiem”.
- Keep it where it contrasts an estimate with reality: `strings.ts:556` „u konkretnej osoby to realnie
  ±kilkaset ml”, and the legal disclaimer.

**PL-C5. _faktycznie_ for _actually_** · _weak alone_. 17 hits.

- `malto-fructose-blend.tsx:55` „ile faktycznie wchłoniesz w ciągu godziny” → „ile wchłoniesz w ciągu
  godziny”.
- Keep it where it marks planned against real: `bonk-crisis.tsx:16` „a tymi, które faktycznie
  dostarczasz”.

**PL-C6. Intensifier stack _naprawdę, dokładnie, po prostu, zupełnie_** · _weak alone_. 56 hits; with
PL-C4 and PL-C5, about 8 per 1,000 words.

- `what-the-chart-shows.tsx:83-84` „Płyny działają dokładnie tak samo, na swojej własnej parze linii:
  wypite płyny kontra utrata z potem — śledzisz to dokładnie tak samo, tylko dla nawodnienia zamiast
  węglowodanów.” → „Płyny działają tak samo, na własnej parze linii: wypite płyny kontra utrata z potem.
  Śledzisz je jak węglowodany, tylko dla nawodnienia.”
- `honey-sugar-diy-mix.tsx:37-38` „a nadmiar cukru po prostu zalega w żołądku” → „a nadmiar cukru zalega
  w żołądku”.
- Keep _dokładnie_ when it describes precision the app gives (#151 failure 7), and keep _naprawdę_ in
  titles (titles are registry proposals).

**PL-C7. _X ma znaczenie_ as a stand-alone sentence** · _weak alone_; strong as a one-line opener or
closer (§2). 5 hits.

- `carb-transporter-mix.tsx:54` „Proporcja ma znaczenie. Za dużo fruktozy i marnujesz zapas kanału od
  glukozy” → „Ważna jest też proporcja: przy nadmiarze fruktozy marnujesz zapas kanału od glukozy”.

**PL-C8. _potrafi_ with an inanimate subject** · _weak alone_. 9 hits, 4 in
`fueling-100km-vs-300km.tsx`.

- `diy-flavor-additives.tsx:19-20` „Kilka kropli soku z cytryny, limonki albo pomarańczy, potrafi zmienić
  smak całego bidonu.” → „Kilka kropli soku z cytryny, limonki albo pomarańczy może zmienić smak całego
  bidonu.” (Also fixes PL-P12.)

**PL-C9. English idioms translated word for word** · strong. 10 hits.

| file:line                            | verbatim                                                                                                              | same meaning                                                                                                                                                                             |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Landing.pl.tsx:505`                 | „Czujesz, jak żele czy izotoniki drenują Twój portfel, a nie chcesz z nich rezygnować?”                               | „Odczuwasz po kieszeni ceny żeli i izotoników, a nie chcesz z nich rezygnować?” (keep the question and the `<br />`)                                                                     |
| `fueling-100km-vs-300km.tsx:20`      | „Dobra wiadomość jest taka, że przy kilku godzinach…”                                                                 | „Na szczęście przy kilku godzinach…”                                                                                                                                                     |
| `fueling-100km-vs-300km.tsx:26-27`   | „Jazda ultra — 8 godzin i więcej (…) — to już inna historia.”                                                         | „Przy jeździe ultra, czyli 8 godzinach i więcej (…), sytuacja wygląda inaczej.”                                                                                                          |
| `fueling-100km-vs-300km.tsx:54`      | „zmęczenie potrafi w tym samym czasie zabić apetyt”                                                                   | „zmęczenie potrafi w tym samym czasie odebrać apetyt”                                                                                                                                    |
| `pace-power-absorption.tsx:25`       | „To jednak tylko połowa obrazu.”                                                                                      | „To jednak tylko połowa sprawy.”                                                                                                                                                         |
| `pace-power-absorption.tsx:46-48`    | „Ten rozjazd to spora część powodu, dla którego bardzo ciężkie wysiłki tak często kończą się problemami żołądkowymi.” | „Ten rozjazd w sporej mierze tłumaczy, dlaczego bardzo ciężkie wysiłki tak często kończą się problemami żołądkowymi.” (not „w dużej mierze”: that is stronger than „spora część”, pilot) |
| `hydration-water-per-hour.tsx:58-59` | „Traktuj to jako strefę ostrzegawczą, a nie klif.”                                                                    | „Traktuj to jako strefę ostrzegawczą, a nie ostrą granicę.” (the contrast stays: it corrects a real belief in a hard 2% threshold)                                                       |
| `honey-sugar-diy-mix.tsx:30`         | „bliska efektywnemu podziałowi 1:1 charakterystycznemu dla cukru”                                                     | „bliska podziałowi 1:1, jaki w praktyce daje cukier”                                                                                                                                     |
| `strings.ts:943`                     | „Kluczowe liczby obok wykresów węglowodanów i nawodnienia.”                                                           | „Najważniejsze liczby obok wykresów węglowodanów i nawodnienia.”                                                                                                                         |
| `registry.ts:447`                    | „…— ale Twój praktyczny cel powinien. Oto dlaczego.”                                                                  | „…, ale praktyczny cel powinien się różnić. Wyjaśniamy dlaczego.” (registry text: a proposal)                                                                                            |

**PL-C10. _prawdziwe / realne jedzenie_ (real food)** · _weak alone_. 3 hits.

- `fueling-100km-vs-300km.tsx:33` „Prawdziwe jedzenie i słone przekąski” → „Zwykłe jedzenie i słone
  przekąski”.

**PL-C11. _planować wokół_ (plan around)** · strong. 2 hits.

- `gut-training-carb-tolerance.tsx:72` „planuj wokół niego zamiast zgadywać” → „planuj w jego granicach,
  zamiast zgadywać”.

**PL-C12. _skalować się_ (to scale)** · strong. 2 hits.

- `fueling-100km-vs-300km.tsx:41` „Logistyka też skaluje się inaczej.” → „Z dystansem inaczej rośnie też
  logistyka.”

**PL-C13. _punkt startowy_ (starting point)**; native: _punkt wyjścia_ · _weak alone_. 3 hits; the same
corpus has _punkt wyjścia_ 3 times.

- `carb-transporter-mix.tsx:55-56` „to dobry punkt startowy dla większości rowerzystów” → „to dobry punkt
  wyjścia dla większości rowerzystów”.

**PL-C14. _strona popytu, podaż i popyt_ (demand side)** · _weak alone_. 3 hits.

- `what-the-chart-shows.tsx:52` „Przerywana linia "zapotrzebowania" to strona popytu.” → „Przerywana
  linia to zapotrzebowanie.” Leave the app's own label `strings.ts:737` „podaż kontra potrzeby” alone.

**PL-C15. Cleft and label openers (_What you lose is…_, _The downside is…_)** · _weak alone_, except the
cleft _Tym, co…, jest_, which is strong. 5 hits.

- `honey-sugar-diy-mix.tsx:42` „Tym, co tracisz przy domowym miksie, jest wygoda i powtarzalność dawki.” →
  „Przy domowym miksie tracisz wygodę i powtarzalność dawki.”
- `rice-cake-bars.tsx:48` „Zaletą tej formy jest tekstura:” alone in a clean paragraph: leave it.

**PL-C16. _zarówno…, jak i_** · _weak alone_. 2 hits.

- `heat-carb-plan.tsx:67-68` „zapotrzebowanie zarówno na płyny, jak i węglowodany” → „zapotrzebowanie i
  na płyny, i na węglowodany”.

**PL-C17. _niezależnie od tego / bez względu na to / obojętnie_ (regardless of)** · _weak alone_; the tell
is recurrence across articles. 15 hits.

- `carb-transporter-mix.tsx:24` „Transporter SGLT1 przepuszcza maksymalnie ok. 60 g glukozy na godzinę —
  niezależnie od tego, ile jej wypijesz.” → „Transporter SGLT1 przepuszcza maksymalnie ok. 60 g glukozy
  na godzinę, nawet jeśli wypijesz jej więcej.”

**PL-C18. _warto_ repeated** · _weak alone_; one per article is fine. 11 hits, 2 in
`fueling-100km-vs-300km.tsx:45,61`.

- `fueling-100km-vs-300km.tsx:61` „Warto rozpisać dawkowanie węglowodanów na nocne godziny z
  wyprzedzeniem” → „Dawkowanie węglowodanów na nocne godziny dobrze jest rozpisać z wyprzedzeniem”.
  Not „Rozpisz…”: an imperative is a stronger instruction (M5).

**PL-C19. Agentless passive** · _weak alone_. 3 relevant hits (legal and UI passives stay).

- `carb-transporter-mix.tsx:39` „To nie tylko teoria — zostało to bezpośrednio zmierzone.” → „Tę teorię
  potwierdzają bezpośrednie pomiary.”

**PL-C20. _kluczowy_ (key)** · _weak alone_. 1 hit, `strings.ts:943` (see PL-C9). Do not touch
`running-vs-cycling-carbs.tsx:26` „nie wykazały istotnej różnicy”: the statistical term.

**PL-C21. _Dlatego właśnie / właśnie dlatego_** · strong at the start of a sentence, _weak alone_
mid-sentence. 2 hits.

- `rice-cake-bars.tsx:15-17` „popularny wśród kolarzy długodystansowych i ultrasów właśnie dlatego, że
  smakuje zupełnie inaczej niż słodki żel czy izotonik.” → „popularny wśród kolarzy długodystansowych i
  ultrasów, bo smakuje zupełnie inaczej niż słodki żel czy izotonik.”
- Removing the phrase must not remove the causal link it carries (#151 failure 15).

**PL-C22. Sentence-initial _To + noun / To jest X_** · _weak alone_; act at two per paragraph. 23 hits.

- `bonk-crisis.tsx:26-28` „Gdy rezerwa jest bliska zera, organizm nie utrzymuje mocy — tempo gwałtownie
  spada, razem z koncentracją i koordynacją. To właśnie bomba.” → „Gdy rezerwa jest bliska zera,
  dochodzi do bomby: organizm nie utrzymuje mocy, tempo gwałtownie spada, a razem z nim koncentracja i
  koordynacja.”
- `what-the-chart-shows.tsx:37-38` „To jest sufit wchłaniania i na wykresie widać go jako poziomą linię
  ograniczenia.” → „Ta granica to limit wchłaniania; na wykresie widać go jako poziomą linię
  ograniczenia.”

**PL-C23. _To zjawisko czasem nazywa się X_** · _weak alone_. 2 hits.

- `fueling-100km-vs-300km.tsx:31-33` „…w ósmej potrafi być nie do przełknięcia. To zjawisko czasem nazywa
  się zmęczeniem smakowym.” → „…w ósmej potrafi być nie do przełknięcia (tzw. zmęczenie smakowe).”

**PL-C24. Sentence-initial _Więc_** · _weak alone_. 1 hit.

- `honey-sugar-diy-mix.tsx:23` „Więc mimo że na etykiecie sacharoza wygląda jak "zwykły cukier",
  organizm i tak zamienia ją…” → „Choć na etykiecie sacharoza wygląda jak „zwykły cukier”, organizm i tak
  zamienia ją…” (the concession stays; #151 dropped it, failure 11).

**PL-C25. A staging label and colon before the point (_Główne ryzyko jest proste:_, _W skrócie:_)** ·
_weak alone_. A colon before an explanation is normal Polish; the label in front is the tell. 5 hits.

- `fueling-100km-vs-300km.tsx:22-23` „Główne ryzyko jest proste: zabraknie węglowodanów za wcześnie i
  nogi odczują to na ostatnich kilometrach.” → „Główne ryzyko polega na tym, że węglowodanów zabraknie za
  wcześnie i nogi odczują to na ostatnich kilometrach.”

**PL-C26. _budować tolerancję, zbuduj plan_ (build)** · _weak alone_. 3 hits.

- `gut-training-carb-tolerance.tsx:24` „Najbezpieczniej budować tolerancję stopniowo.” →
  „Najbezpieczniej zwiększać tolerancję stopniowo.”

**PL-C27. _mieć (realny) sens, sensownie_ (make sense)** · _weak alone_. 3 hits; the title „…ma sens”
(`sodium-electrolytes-cycling.tsx:14`) is established usage.

- `carbs-per-hour-by-intensity.tsx:32-33` „Tak wysoki poziom sensownie osiągnąć tylko przy mieszance
  glukozowo-fruktozowej” → „Tak wysoki poziom da się rozsądnie osiągnąć tylko przy mieszance
  glukozowo-fruktozowej”.

**PL-C28. Noun-heavy phrasing (gerunds, _możliwość_ + gerund)** · _weak alone_. 8 curated hits.

- `carbs-per-hour-by-intensity.tsx:47-48` „Prosty sposób na ocenę intensywności bez pomiaru mocy czy
  tętna, to zadanie sobie pytania: czy możesz rozmawiać?” → „Intensywność łatwo ocenić bez pomiaru mocy
  czy tętna: zapytaj siebie, czy możesz rozmawiać.” (Also fixes PL-P12.)
- `bottle-vs-gel.tsx:49-50` „a zmiana smaku pomaga przywrócić możliwość zjedzenia kolejnego żelu.” → „a
  po zmianie smaku łatwiej znów zjeść żel.”

## 3. Polish AI tells (PL-A)

**PL-A1. Contrast formula _nie X, tylko Y / X, a nie Y / nie tylko X — to również Y_** · §1, strong. 21
hits of _, a nie_ / _, tylko_, 14 of _nie tylko_. A template repeats across articles:
`sodium-electrolytes-cycling.tsx:54` „Wniosek nie brzmi "…", tylko "…"” and
`running-vs-cycling-carbs.tsx:54` „Praktyczny wniosek nie brzmi "…". Brzmi raczej "…"”.

- `diy-flavor-additives.tsx:40-41` „Szczypta soli to nie tylko sód — to również wzmacniacz smaku,
  dokładnie tak jak w kuchni” → „Szczypta soli dostarcza sodu, ale też wzmacnia smak, tak jak w kuchni”.
- `heat-carb-plan.tsx:25-27` „Upał nie sprawia więc tylko, że pocisz się bardziej — sprawia też, że
  jelito bywa nieco mniej wydajne w przetwarzaniu tego, co do niego trafia.” → „W upale pocisz się więc
  bardziej, a jelito bywa nieco mniej wydajne w przetwarzaniu tego, co do niego trafia.” (_bywa_ and
  _nieco_ stay.)
- Keep a contrast that corrects a belief readers hold: „pij więcej” (`heat-carb-plan.tsx:30`), „to nie
  oznacza, że przy zwykłym ciepłym dniu trzeba przebudowywać cały plan” (`heat-carb-plan.tsx:63`).

**PL-A2. Aphoristic closer or punchline** · §2, §3, strong. 10 curated hits, e.g.
`bonk-crisis.tsx:27-28` „To właśnie bomba.”, `diy-flavor-additives.tsx:15-16` „Najlepszy plan
węglowodanowy nic nie da, jeśli po prostu przestaniesz go realizować.”, `what-the-chart-shows.tsx:60-61`
„to sedno czytania tego wykresu”, `pace-power-absorption.tsx:65-66` „Prawdę pokazuje dopiero test…”.

- `what-the-chart-shows.tsx:92-94` „Pokazanie tego całego procesu wprost, zamiast jednej liczby, to
  właściwy sens tego wykresu. Zamienia pytanie "Czy dziś zjadłem wystarczająco?", na które odpowiadasz
  dopiero po jeździe, w coś, co widzisz z wyprzedzeniem — godziny naprzód — i możesz jeszcze naprawić.” →
  „Po to wykres pokazuje cały proces zamiast jednej liczby: na pytanie, czy jedzenia dziś wystarczy,
  odpowiadasz nie dopiero po jeździe, ale z wyprzedzeniem, godziny naprzód, kiedy jeszcze możesz coś
  naprawić.” (Also removes the gendered _zjadłem_.)
- `bottle-refill-planning.tsx:38-39` „…uzupełnienie przy 15-20% zapasu to plan, uzupełnienie przy
  zerowym zapasie to kryzys.” → „Uzupełnienie przy 15-20% zapasu mieści się w planie, a przy zerowym
  zapasie oznacza już kryzys.” (Same scope; compare #151 failure 2.)

**PL-A3. Staged run-ups and announced surprises** · §4, strong. 10 hits: „Zobaczmy, co konkretnie się
zmienia.” (`fueling-100km-vs-300km.tsx:11`), „Zacznijmy od tego, co się nie zmienia.”
(`running-vs-cycling-carbs.tsx:24`), „I tu zaskoczenie:” (`pace-power-absorption.tsx:34`), „Liczby to
potwierdzają.” (`running-vs-cycling-carbs.tsx:47`), „Pamiętaj, że…” (`bottle-refill-planning.tsx:38`).

- `pace-power-absorption.tsx:34-35` „I tu zaskoczenie: w praktyce, dla większości zakresu
  intensywności, w jakim faktycznie jeździsz, ten sufit wchłaniania pozostaje mniej więcej stały.” →
  „Może to zaskakiwać, ale w praktyce w większości zakresu intensywności, w jakim jeździsz, limit
  wchłaniania pozostaje mniej więcej stały.”
- `running-vs-cycling-carbs.tsx:47-48` „Liczby to potwierdzają. Badania zawodów ultra pokazują
  dolegliwości żołądkowo-jelitowe u 70-85% biegaczy” → „Potwierdzają to badania zawodów ultra:
  dolegliwości żołądkowo-jelitowe ma 70-85% biegaczy”.
- Keep the landing page's question headlines (`Landing.pl.tsx:470,505,539`): the page's format.

**PL-A4. Dash density** · §8, adapted. One pause dash in a paragraph is _weak alone_ and allowed; two or
more is an edit (and fails the `dashes` test). Turn a dash pair into commas, _czyli_ or parentheses;
keep the one dash a careful writer would choose.

- `bonk-crisis.tsx:19-28` (4 dashes) „…Jelito dostarcza węglowodany we własnym tempie — ograniczonym
  sufitem wchłaniania (…). Jeśli spalanie przez dłuższy czas przewyższa dostawy, zapasy glikogenu —
  rezerwa węglowodanowa w mięśniach i wątrobie — się kończą. Gdy rezerwa jest bliska zera, organizm nie
  utrzymuje mocy — tempo gwałtownie spada…” → „…Jelito dostarcza węglowodany we własnym tempie,
  ograniczonym limitem wchłaniania (…). Jeśli spalanie przez dłuższy czas przewyższa dostawy, kończą się
  zapasy glikogenu, czyli rezerwy węglowodanowej w mięśniach i wątrobie. Gdy rezerwa jest bliska zera,
  organizm nie utrzymuje mocy — tempo gwałtownie spada…” (one dash kept).

**PL-A5. Echo: the same word in adjacent clauses** · _weak alone_. 4 curated hits.

- `fueling-100km-vs-300km.tsx:67-68` „wystarczy opisać swój wysiłek i odpowiednio przygotować się do
  zaplanowanego wysiłku.” → „wystarczy opisać planowany wysiłek i odpowiednio się do niego przygotować.”
- `bottle-refill-planning.tsx:15-16` „zapas z paru bidonów… całego zapasu… uzupełnisz zapasy”: vary the
  wording, not the scope (#151 failure 5 broadened it).

**PL-A6. Synonym cycling for one concept** · _weak alone_. 14 hits. Pick one word per concept and keep
it through the article.

- Transporter metaphor: _kanał_ (`carb-transporter-mix.tsx`), _bramka_ and _drzwi_ (both inside
  `honey-sugar-diy-mix.tsx`). Within one article, use one.
- Palate fatigue: „zmęczenie podniebienia” (`diy-flavor-additives.tsx:12`), „zmęczenie smakowe”
  (`fueling-100km-vs-300km.tsx:33`, `rice-cake-bars.tsx:14`), „zmęczenie smakiem”
  (`gut-training-carb-tolerance.tsx:50`). Prefer „zmęczenie smakowe”. `rice-cake-bars.tsx:55`
  „zmęczenie słodyczą, a nie tylko konsystencją” is a different concept.
- The app's line: „sufit wchłaniania” → „limit wchłaniania” (glossary, enforced by the tests). Bare
  „sufit” as a metaphor for one transporter's physiology is allowed; for the app's line prefer „limit”.

**PL-A7. Rhythmic triads and parallel fragments** · §6, strong in prose, harmless in recipe lists. 5
hits.

- `running-vs-cycling-carbs.tsx:50-51` „Taka sama podaż węglowodanów, podobna intensywność, zupełnie inny
  wynik — bo sam sport jest częścią obciążenia, nie tylko wysiłek.” → „Przy takiej samej podaży
  węglowodanów i podobnej intensywności wynik jest zupełnie inny, bo częścią obciążenia jest sam sport,
  nie tylko wysiłek.”
- `pace-power-absorption.tsx:51` „spokojnych, umiarkowanie-do-mocno intensywnych, wielogodzinnych” also
  carries an English hyphen calque (_moderate-to-hard_).

**PL-A8. Scare quotes around figurative words** · PL-P7, _weak alone_; act at two per article. 8 hits:
"resetuje" (`bottle-vs-gel.tsx:39`), "ożywia" (`diy-flavor-additives.tsx:41`), "włączyć"
(`gut-training-carb-tolerance.tsx:20`), "pożyczana" (`heat-carb-plan.tsx:19`), "drzwi"
(`honey-sugar-diy-mix.tsx:17`), "słono", "słone", "słonego pocenia"
(`sodium-electrolytes-cycling.tsx:37,57,61`).

- `bottle-vs-gel.tsx:38-39` „bo "resetuje" słodki posmak w ustach” → „bo przełamuje słodki posmak w
  ustach”.
- Keep quotes, as `„…”`, for app labels and presets („Izo”, „cukier”, „miód”), quoted advice („pij
  więcej”) and a term on first mention (`sodium-electrolytes-cycling.tsx:23` „słonymi pocącymi się”).

## 4. Form of address

The corpus speaks to the reader as **Ty**: second-person singular verbs (_spalasz, zjesz, Zacznij_) and
capitalized _Ty, Ci, Cię, Ciebie, Tobie, Twój_ in every case and position (83 forms, 0 lowercase; the
`address` content test enforces it). Never lowercase them, never switch to _Pan/Pani/Państwo_. The
editorial _my_ (_opisujemy_ `honey-sugar-diy-mix.tsx:13`, _piszemy_ `rice-cake-bars.tsx:13`) and
impersonal forms (_często zapomina się_) are fine. An inclusive _my_ inside Ty-address is a slip:
`bottle-vs-gel.tsx:40` „nawet gdy nie mamy już ochoty na słodycze” → „nawet gdy nie masz już ochoty na
słodycze”.

**Gender-neutral second person.** Polish past tense, conditional and adjective agreement mark gender.
Ways out, in order of preference:

1. Present or future instead of past: „złapałeś bombę” → „gdy złapiesz bombę”.
2. The event as subject: „jeśli dopadnie Cię bomba”, „gdy dopada Cię zmęczenie”.
3. A verb instead of an adjective or participle: „skupiony na oddechu” → „bo skupiasz się na oddechu”.
4. Impersonal forms: „niżby się chciało”, „należy”, „trzeba”, „widać”.
5. A noun phrase: „przy zmęczeniu”, „bez planu”.
6. Describe the attribute, not the person: „jeśli jesteś większym rowerzystą” → „jeśli masz większą
   masę ciała”.
7. Never slash forms (_złapałeś/-aś_) or _Państwo_.

Every gendered second-person form in the corpus, with a neutral rewrite of the same meaning:

| #   | file:line                            | verbatim                                                                    | neutral                                                                        |
| --- | ------------------------------------ | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 1   | `bottle-vs-gel.tsx:29`               | „więc nie zgadujesz, ile właśnie przyjąłeś”                                 | „więc nie zgadujesz, ile węglowodanów właśnie trafiło do organizmu”            |
| 2   | `bottle-vs-gel.tsx:30`               | „szybciej, niż byś chciał”                                                  | „szybciej, niżby się chciało”                                                  |
| 3   | `carbs-per-hour-by-intensity.tsx:49` | „Wysoka — że ledwo mówisz, skupiony na oddechu.”                            | „Wysoka — że ledwo mówisz, bo skupiasz się na oddechu.”                        |
| 4   | `carbs-per-hour-by-intensity.tsx:57` | „jeśli jesteś większym rowerzystą, celuj bliżej górnej granicy”             | „jeśli masz większą masę ciała, celuj bliżej górnej granicy”                   |
| 5   | `fueling-100km-vs-300km.tsx:59-60`   | „łatwo się rozjeżdża, gdy jesteś zmęczony”                                  | „łatwo się rozjeżdża, gdy dopada Cię zmęczenie”                                |
| 6   | `fueling-100km-vs-300km.tsx:61-62`   | „zamiast liczyć na to, że sam sobie o nim przypomnisz”                      | „zamiast polegać na własnej pamięci”                                           |
| 7   | `what-the-chart-shows.tsx:58`        | „tym, ile zjadłeś, i sufitem wchłaniania”                                   | „tym, ile zjesz, i limitem wchłaniania”                                        |
| 8   | `what-the-chart-shows.tsx:93`        | „pytanie "Czy dziś zjadłem wystarczająco?"”                                 | „pytanie, czy jedzenia dziś wystarczy”                                         |
| 9   | `Landing.pl.tsx:539`                 | „A może złapałeś kiedyś bombę i zastanawiasz się, jak temu przeciwdziałać?” | „A może dopadła Cię kiedyś bomba i zastanawiasz się, jak temu przeciwdziałać?” |
| 10  | `strings.ts:512`                     | „Wysoka = ledwo mówisz, skupiony na oddechu.”                               | „Wysoka = ledwo mówisz, bo skupiasz się na oddechu.”                           |
| 11  | `strings.ts:829`                     | „Kolor linii zmienia się zależnie od tego, co zjadłeś.”                     | „Kolor linii zmienia się zależnie od tego, co zjesz.”                          |
| 12  | `strings.ts:831`                     | „w czasie wysiłku powinieneś przyjąć tyle węglowodanów.”                    | „tyle węglowodanów należy przyjąć w czasie wysiłku.”                           |
| 13  | `registry.ts:303`                    | „co i ile powinieneś przyjmować”                                            | „co i ile należy przyjmować” (registry: a proposal)                            |

Not reader-gendered, leave as is: the generic masculine in the third person („dobrze odżywiony
rowerzysta”, _rowerzyści_, _biegacz_); the deliberately mixed example „55-kilogramowej biegaczki niż dla
95-kilogramowego kolarza” (`hydration-water-per-hour.tsx:54-55`); the app persona's own masculine voice
in the autoplan "thinking" lines („odrzuciłem”, „wymyśliłem”, `strings.ts:1032-1066`), a character
choice.

## 5. Not tells: keep them

- **Cycling and running slang**: _bomba, łapać/złapać bombę, pit stop, izo, izotonik, bidon, żel,
  flask, bukłak, malto, rice cake, ultras/ultrasi, bikepacking, jechać na kole, strefa 2, kadencja,
  waty, ściana_ (running), _podbieg, punkt odżywczy_, and _fueling_ as a loanword in titles.
- **App labels**: match `strings.ts` (glossary below) when prose names an element of the app. Natural
  words for the real thing stay: _sklep_, _punkt zaopatrzenia_, _pit stop_ for a stop on the route.
- **Native idioms that look like calques**: _odbić się czkawką_ (`heat-carb-plan.tsx:32-33`), _robić
  swoje_ (`rice-cake-bars.tsx:54`), _na papierze_ (`running-vs-cycling-carbs.tsx:20`), _dobrze leży_
  (`gut-training-carb-tolerance.tsx:45`), _nie do przełknięcia_, _solidnym tempem_
  (`pace-power-absorption.tsx:36`), _drugi koniec skali_ (`hydration-water-per-hour.tsx:71`).
- **Numbers, units and science**: SGLT1/GLUT5, _i wsp._, journal abbreviations, the English term in
  parentheses (_ang. salty sweaters_), _ok., np., wg, tzw._
- **Hedges that carry the sources' uncertainty**: _zwykle, często, ok., mniej więcej, bywa, nieco, może_
  (the 4 _nieco_ and 5 _bywa_ are backed by the cited studies; not §9 stacking).
- **The legal disclaimer** (`strings.ts:722`) and its stacked qualifiers.
- **The closing app paragraph and the `→` call-to-action** of each article: the site's template.
- **The autoplan "thinking" lines** (`strings.ts:1030-1074`): fragments like „Potrzebują.” and „Chyba.”
  are deliberate jokes, not §2 closers.
- **Landing format**: question headlines and the `·` feature list „Za darmo · bez konta · bez cookies ·
  działa w przeglądarce” (`Landing.pl.tsx:587-588`).
- **Link text that repeats another article's title**, e.g. „dlaczego nie wchłoniesz więcej niż ok. 90 g
  węglowodanów na godzinę” (the title of `carb-transporter-mix`, linked from 3 articles).
- Checked and dropped as tells (no hits, or normal Polish here): _w celu, co więcej, w przypadku, pozwala
  na, dedykowany, generalnie, finalnie, adresować, implementować, wspierać, zrobić różnicę, na koniec
  dnia, w tym artykule, istotny_ (statistical).

## 6. Glossary

The app's own labels from `strings.ts`. When prose names this element of the app, use the label
(declined as needed). Entries with "Never" are enforced by the `glossary` content test.

<!-- glossary:start -->

<!-- Generated from src/content/glossary.ts by `node scripts/gen-glossary.mjs`; do not edit. -->

- **Limit wchłaniania** (`legCap`): the absorption limit, the dashed line on the carb chart (legend, summary card). Never: `sufit\p{L}* wchłaniania` (regex, checked by the tests).
- **Zapotrzebowanie** (`need`): the requirement line, what you need per hour (chart legend).
- **Wchłonięte** (`absorbed`): the absorbed line, what the gut actually takes in (chart legend).
- **Niedobór** (`chartHelpDeficitLabel`): the deficit, hours where you absorb less than you need (chart help).
- **W żołądku** (`gutLane`): the gut lane, what sits in the stomach (chart strip).
- **Bidon** (`setupAddBottle`): bottle (gear type).
- **Flask** (`setupAddFlask`): soft flask (gear type).
- **Bukłak** (`setupAddBladder`): hydration pack / bladder (gear type).
- **Izo** (`izo`): sports drink as the content of a fill (next to water and gel).
- **Żel** (`gel`): gel, as a fill content and a mix type.
- **Cukier** (`ratioLabelSugar`): the table-sugar mix preset.
- **Miód** (`ratioLabelHoney`): the honey mix preset.
- **Napełnienie** (`fill`): one filling of a bottle, a bar on the chart.
- **dolewki** (`refills`): refills, the fills after the first one (recipes, timeline).
- **Postoje** (`shareStatStops`): stops, where you refill or buy food on the route.
- **Sklep** (`shopDefaultName`): the default name of a stop.
- **Mieszanka** (`tabMix`): the Mix tab (drink and gel recipe settings).
- **Skład bidonów** (`recipes`): the bottle recipes card, grams to measure per fill.
- **Zaproponuj plan** (`autoplanButton`): the autoplan button.

<!-- glossary:end -->
