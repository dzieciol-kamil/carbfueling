# Italian overlay (it)

The Italian copy was machine-translated from Polish via English: it follows the English version sentence
by sentence (`fueling-100km-vs-300km.tsx:9-11` «Un giro di 100 km e uno di 300 km non sono «la stessa
cosa, tre volte più lunga». […] Ecco cosa cambia davvero.» = EN "…not just "the same thing, three times
longer." […] Here is what actually shifts."), and its per-file dash counts match the English. A few
Polish traces remain (`what-the-chart-shows.tsx:29` «e digeriscono gradualmente» copies the Polish
reflexive „trawią się”). So most tells here are English calques (_davvero_ for "actually", _scalare_,
_contare_ for "to matter", _fueling_, _~_), plus the possessives both sources push in. This overlay adds
Italian rules to `core.md` and `references/project.md`; where it disagrees with the core, it wins (see
`SKILL.md`). It never loosens the Meaning rules in `references/project.md`.

Corpus behind it (about 9,500 words of FAQ prose): `src/faq/articles/it/*.tsx`,
`src/landing/Landing.it.tsx`, the `it` table of `src/i18n/strings.ts` and the `it` entries of
`src/faq/registry.ts`. `file:line` refs are lines at b9e2d93 (after the PL alignment of PR #161); a later
prettier rewrap may shift them by a few lines. Counts are lines matched by a regex pass over that corpus.

Ids: `IT-P*` punctuation, `IT-T*` traces of the translation, `IT-A*` other Italian AI tells. Where a
pattern refines an upstream one, its § is given. As in the core, a pattern marked _weak alone_ needs
another tell in the same paragraph before you act on it; the others justify an edit on one sighting.
The core's §12 and §16 word lists are English; §1 to §11 and the other structural patterns apply here as
the examples below show them.

**No native reviewer.** Nobody with Italian as a first language has reviewed this overlay or its
rewrites. The owner wants the full humanizer job anyway: act on every tell listed here, not a cautious
subset. What keeps the result safe is the Meaning rules in `references/project.md`, which stay absolute:
when a rewrite that removes a tell would change a claim, keep the claim's wording and list the sentence
in the report. Prefer the plainest correct Italian over a clever idiom you are not sure of.

## 1. Punctuation (IT-P)

House policy: quotes `«…»`, at most one lineetta (pause dash) per paragraph. The lineetta is ordinary
Italian punctuation; what gives AI text away is how often it appears.

**How the sources were checked.** `accademiadellacrusca.it` and `treccani.it` could not be opened from
the research session (blocked by its network policy). **[extract]** means the rule comes from a search
engine's extract of the cited page: the URL is real, but nobody read the page itself. **[unverified]**
means no page was found: model knowledge, to be checked. Re-fetch the URLs to upgrade them.

| Id    | Rule                                                                                                                                                                                                                                                                   | Source                                                                                                                                                                                                                                                                                                                                 | Status       | Corpus, and what to do                                                                                                                                                                                                                                                                                                                                                |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| IT-P1 | Crusca treats `«…»` and `“…”` as interchangeable for quotations; Treccani says `«…»` are the most used for quotes and speech, `“…”` mostly for a word in a special sense, `‘…’` for a single expression or a definition. Crusca's own style: outer `«…»`, inner `“…”`. | https://accademiadellacrusca.it/it/consulenza/la-punteggiatura/143 · https://www.treccani.it/magazine/lingua_italiana/articoli/scritto_e_parlato/punteggiatura10.html · https://accademiadellacrusca.it/sites/www.accademiadellacrusca.it/files/page/2017/08/10/norme_editoriali_italiano_digitale.pdf                                 | [extract]    | House rule `«…»` (inner `“…”`). FAQ, landing and registry comply. `strings.ts` quotes UI labels with `‘…’` on 12 lines (e.g. `strings.ts:2499` «Apri il menu ‘Piano’ e scegli ‘Suggerisci un piano’.»): when you edit such a string, make it «Apri il menu «Piano» e scegli «Suggerisci un piano».». The typographic apostrophe (`all’ora`) is not a quote: leave it. |
| IT-P2 | The full stop goes after the closing quote (`«Viva la vita».`), inside only when the quoted sentence's own stop is quoted.                                                                                                                                             | https://www.treccani.it/magazine/lingua_italiana/domande_e_risposte/varie/varie_82.html                                                                                                                                                                                                                                                | [extract]    | Compliant (`sodium-electrolytes-cycling.tsx:55` «…sodio extra». È «…»).                                                                                                                                                                                                                                                                                               |
| IT-P3 | The lineetta sets off an inciso, like commas or parentheses, and takes spaces; the trattino (short, unspaced) joins words or numbers, and is accepted for number ranges (`2001-2011`).                                                                                 | https://www.treccani.it/vocabolario/lineetta/ · https://www.treccani.it/magazine/lingua_italiana/articoli/scritto_e_parlato/punteggiatura13.html · https://www.treccani.it/magazine/lingua_italiana/domande_e_risposte/varie/varie_101.html · https://www.treccani.it/magazine/lingua_italiana/domande_e_risposte/varie/varie_133.html | [extract]    | The corpus spaces the em dash (`—`), as the norm allows: FAQ 105. 26 paragraphs have more than one (59 lineette), e.g. `carb-transporter-mix.tsx:37-44` (4), `pace-power-absorption.tsx:15-20` (2). Ranges are almost all trattino (`30-60 g`, `15-20%`): **do not change** a range (Do-not-touch list).                                                              |
| IT-P4 | Decimal comma (`2,5`).                                                                                                                                                                                                                                                 | https://www.treccani.it/enciclopedia/numeri_(XXI-Secolo)/                                                                                                                                                                                                                                                                              | [extract]    | Compliant.                                                                                                                                                                                                                                                                                                                                                            |
| IT-P5 | A space between number and unit symbol (`5 kg`, `37,5 °C`), preferably non-breaking.                                                                                                                                                                                   | secondary style sites only                                                                                                                                                                                                                                                                                                             | [unverified] | Compliant (`90 g`, `27 °C`).                                                                                                                                                                                                                                                                                                                                          |
| IT-P6 | Space before `%`: SI says yes; Italian press usually writes `50%`.                                                                                                                                                                                                     | no Crusca or Treccani ruling found                                                                                                                                                                                                                                                                                                     | [unverified] | The corpus always writes `50%` (13 lines, none spaced). **Leave it**: consistent, and units are on the Do-not-touch list.                                                                                                                                                                                                                                             |

## 2. Traces of the translation (IT-T)

Each entry: the pattern, its strength, the corpus count, a verbatim example and a rewrite with the same
meaning.

**IT-T1. _davvero_ for English "actually / really"** · _weak alone_; the densest tell in the corpus. 49
lines.

- `pace-power-absorption.tsx:18-20` «Il tasso di assorbimento — quanti carboidrati l'intestino può davvero
  assumere all'ora — è determinato soprattutto da un sistema separato nell'intestino» → «Il tasso di
  assorbimento, cioè quanti carboidrati l'intestino riesce ad assorbire in un'ora, dipende soprattutto da
  un sistema separato nell'intestino» (_soprattutto_ stays: M4.)
- `diy-flavor-additives.tsx:11-12` «lo stesso sapore dolce diventa davvero più difficile da digerire» →
  «lo stesso sapore dolce diventa più difficile da mandare giù» (_digerire_ is a mistranslation of
  "stomach" here: the text is about taste).
- Keep it where it carries a contrast or a precision claim: «quelli che stai davvero assumendo» (planned
  against real, `bonk-crisis.tsx:18-19`), «quanto carboidrato il tuo corpo ha davvero assunto»
  (`what-the-chart-shows.tsx:59`), and every title (registry proposals).

**IT-T2. Possessive where Italian uses the article (_il tuo intestino, i tuoi muscoli_)** · _weak alone_;
act at three or more in a paragraph. 18 lines with _il tuo/i tuoi/la tua/le tue_ +
intestino/corpo/muscoli/stomaco/sangue/riserve, 25 with the article.

- `bonk-crisis.tsx:22-23` «I tuoi muscoli bruciano carboidrati a un ritmo dettato dallo sforzo: ritmo più
  duro, consumo più veloce. Il tuo intestino può fornire carboidrati solo al proprio ritmo» → «I muscoli
  bruciano carboidrati a un ritmo dettato dallo sforzo: più spingi, più ne consumi. L'intestino può
  fornirli solo al proprio ritmo»
- `carb-transporter-mix.tsx:16` «Il tuo intestino assorbe lo zucchero attraverso due porte separate» →
  «L'intestino assorbe lo zucchero attraverso due porte separate».
- Keep it where it points at the user's own data or plan: «il tuo limite di assorbimento allenato»
  (`pace-power-absorption.tsx:50-51`), «il tuo profilo di sudorazione».

**IT-T3. _~_ for "circa"** · _weak alone_. 11 lines in prose, titles, link text and sources.

- `carb-transporter-mix.tsx:43-44` «il divario tra ~60 g/h e ~90 g/h descritto sopra» → «il divario tra
  circa 60 e circa 90 g/h descritto sopra».
- Keep `~` in titles and in link text that repeats a title («perché non puoi assorbire più di ~90 g/h»,
  `bonk-crisis.tsx:26`), and in sources lines (Do not touch).

**IT-T4. _fueling_ and other Anglicisms where Italian has a plain word** · _weak alone_ per term; act
when two sit in one paragraph. Italian sports writing does use _runner, snack, preset, rice cake_; the
tell is a cluster. Hits: _fueling_ outside the app's name 11 lines in prose and link text, _runner_ 4,
_range_ 1, _in input_ 1, _stressor_ 1, _«resetta»_ 1.

- `heat-carb-plan.tsx:19-20` «È una risposta normale e sana, ma che conta per il fueling.» → «È una
  risposta normale e sana, ma va considerata quando pianifichi l'alimentazione.»
- `bottle-vs-gel.tsx:10-12` «è ciò che fa funzionare un piano di fueling» → «un piano di alimentazione»
  (the sentence is IT-A3).
- `fueling-100km-vs-300km.tsx:22` «vicino alla cima del proprio range allenato» → «vicino al limite alto
  del proprio intervallo allenato».
- `heat-carb-plan.tsx:66-67` «Carb Fueling prende in input la temperatura del percorso» → «Carb Fueling
  usa come dato di input la temperatura del percorso» (keep "input": the rider enters it; plain «usa»
  reads as if the app found the temperature itself; stage-8 review).
- `running-vs-cycling-carbs.tsx:66` «lo stressor meccanico è semplicemente assente» → «lo stress meccanico
  è semplicemente assente».
- `bottle-vs-gel.tsx:41` «perché «resetta» il gusto dolce in bocca» → «perché neutralizza il gusto dolce
  in bocca» (also a scare quote, IT-A6).
- The CTA «Osserva la tua linea di fueling →» (`what-the-chart-shows.tsx:99`) may become «Osserva la tua
  linea di alimentazione →»; target and `→` stay.

**IT-T5. False friends and calqued verbs** · strong for _assumere che_ and _hanno trovato che_; _weak
alone_ for the rest. Hits: _assumere che_ ("to assume") 1, _hanno trovato che_ ("found that") 1,
_contro_ ("vs") 2, _genuinamente_ 2, _scalare / cambiare scala_ 2.

- `pace-power-absorption.tsx:50-51` «Quindi puoi tranquillamente assumere che il tuo limite di
  assorbimento allenato regga per tutto il giro.» → «Quindi puoi tranquillamente presumere che il tuo
  limite di assorbimento allenato regga per tutto il giro.»
- `carb-transporter-mix.tsx:40-41` «Gli studi sull'alimentazione combinata glucosio-fruttosio
  (Jeukendrup, 2010) hanno trovato che» → «…hanno dimostrato che» (same strength as EN "found": not
  «suggeriscono», not «provano»).
- `bonk-crisis.tsx:47` «Traccia il tuo apporto contro il fabbisogno →» → «Confronta il tuo apporto con il
  fabbisogno →» (CTA: target and `→` stay). Same: `what-the-chart-shows.tsx:84` «liquido bevuto contro
  perdite di sudore» → «liquido bevuto a confronto con le perdite di sudore».
- `honey-sugar-diy-mix.tsx:54-55` «È un'opzione genuinamente valida» → «È un'opzione valida a tutti gli
  effetti» (_valida_ is a claim, keep it: #151 failure 15). `heat-carb-plan.tsx:65` «sforzi genuinamente
  caldi e lunghi» → «sforzi davvero caldi e lunghi» only if the paragraph has no other _davvero_; else
  «sforzi lunghi con molto caldo».
- `pace-power-absorption.tsx:20` «e non scala allo stesso modo» → «e non aumenta allo stesso modo»;
  `fueling-100km-vs-300km.tsx:43` «Anche la logistica cambia scala.» → «Con la distanza cambia anche la
  logistica.» (PL-C12 in the source.)

**IT-T6. Literal English idioms and phrases** · strong. 8 hits.

| file:line                            | verbatim                                                                                                            | same meaning                                                                                  |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `carbs-per-hour-by-intensity.tsx:67` | «Carb Fueling calcola i numeri per il tuo giro»                                                                     | «Carb Fueling fa i calcoli per il tuo giro»                                                   |
| `pace-power-absorption.tsx:25`       | «Ma quel numero è solo metà del quadro.»                                                                            | «Ma quel numero racconta solo metà della storia.» (the claim stays; #151 dropped it in EN)    |
| `running-vs-cycling-carbs.tsx:20-21` | «gli stessi numeri sulla carta possono giocare in modo molto diverso nella pratica»                                 | «gli stessi numeri sulla carta possono dare risultati molto diversi nella pratica»            |
| `running-vs-cycling-carbs.tsx:43-44` | «basta a far scivolare in un problema reale, a piedi, uno stomaco che in bici sarebbe stato a posto»                | «basta a mettere in difficoltà, nella corsa, uno stomaco che in bici sarebbe stato a posto»   |
| `what-the-chart-shows.tsx:62`        | «è l'abilità di base per leggere questo grafico»                                                                    | see IT-A3                                                                                     |
| `heat-carb-plan.tsx:17-18`           | «e mette anche uno stress extra sulla temperatura corporea centrale»                                                | «e mette anche sotto sforzo la temperatura corporea centrale»                                 |
| `hydration-water-per-hour.tsx:82-83` | «l'unica modalità di guasto acuto in tutto questo argomento con un percorso documentato fino a un letto d'ospedale» | «l'unico problema acuto di tutto questo tema che, come è documentato, può finire in ospedale» |
| `what-the-chart-shows.tsx:56`        | «è il lato della domanda del quadro»                                                                                | «rappresenta il fabbisogno» (the label «fabbisogno» stays in quotes)                          |

**IT-T7. _giro caldo_ for "hot ride"** · _weak alone_. 5 hits (`bottle-vs-gel.tsx:16`,
`heat-carb-plan.tsx:36,68,85`, `hydration-water-per-hour.tsx:43`).

- `heat-carb-plan.tsx:36` «Un approccio migliore per i giri caldi è diluire leggermente le borracce.» →
  «Quando pedali col caldo, conviene diluire leggermente le borracce.» Check M5: «approccio migliore» is a
  comparison; «conviene» keeps it as advice. If in doubt: «Con il caldo, un approccio migliore è diluire
  leggermente le borracce.»

**IT-T8. Grammar slips left by the translation** · strong. 4 hits.

| file:line                     | verbatim                                                                     | same meaning                                                                        |
| ----------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `what-the-chart-shows.tsx:29` | «Arrivano prima nello stomaco e nell'intestino, e digeriscono gradualmente.» | «Arrivano prima nello stomaco e nell'intestino, dove vengono digeriti poco a poco.» |
| `what-the-chart-shows.tsx:36` | (alt) «man mano che i carboidrati digeriscono»                               | «man mano che i carboidrati vengono digeriti»                                       |
| `honey-sugar-diy-mix.tsx:45`  | «Quello che rinunci con un mix fatto in casa è comodità e costanza.»         | «Con un mix fatto in casa rinunci a comodità e costanza.»                           |
| `diy-flavor-additives.tsx:44` | «a parte quale sia il tuo obiettivo complessivo di sodio»                    | «indipendentemente dal tuo obiettivo complessivo di sodio»                          |

**IT-T9. _tappa_ for a refill stop** · strong in a cycling text: _tappa_ is a race stage (as in «gare
multi-tappa», `running-vs-cycling-carbs.tsx:48`, which is right). See section 5.

## 3. Italian AI tells (IT-A)

**IT-A1. «non X, ma Y», «non solo X — anche Y»** · §1, strong. _non solo_ 8 lines. One template repeats
across articles: `sodium-electrolytes-cycling.tsx:55-56` «La conclusione non è «aggiungi sempre sodio
extra». È «conosci il tuo profilo di sudorazione e adattati alle condizioni».» and
`running-vs-cycling-carbs.tsx` (the same «non è… È…» pair).

- `carb-transporter-mix.tsx:37` «Non è solo teoria — è stato misurato direttamente.» → «Le misurazioni
  dirette confermano questa teoria.»
- `sodium-electrolytes-cycling.tsx:55-56` → «La conclusione: conosci il tuo profilo di sudorazione e
  adattati alle condizioni, invece di aggiungere sempre sodio extra.»
- `heat-carb-plan.tsx:26-27` «Quindi il caldo non ti fa solo sudare di più — può anche rendere il tuo
  intestino un po' meno capace di digerire ciò che gli dai.» → «Quindi con il caldo sudi di più, e
  l'intestino può diventare un po' meno capace di digerire ciò che gli dai.» (_può_ and _un po'_ stay:
  M4, M5.)
- `diy-flavor-additives.tsx:41-42` «Un pizzico non fa solo da apporto di sodio — funziona anche da
  esaltatore di sapore» → «Un pizzico apporta sodio, ma funziona anche da esaltatore di sapore».
- `what-the-chart-shows.tsx:71-72` «si accumula silenziosamente — non in un momento drammatico, ma minuto
  per minuto, ora per ora» → «si accumula minuto per minuto, ora per ora, e non in un momento drammatico».
- Keep a contrast that corrects a belief the reader holds: «Ecco perché «bevi di più» è un consiglio
  incompleto» (`heat-carb-plan.tsx:30`), «non un muro fisiologico» (`gut-training-carb-tolerance.tsx:79`),
  «una zona di allerta morbida, non come un limite netto» (`hydration-water-per-hour.tsx:63-64`).

**IT-A2. Staged run-ups, announced surprises and staging labels** · §4, strong. 7 hits. «Ecco perché»
inside an argument reads naturally; leave it.

- `pace-power-absorption.tsx:34-35` «Ecco la parte che sorprende: per la maggior parte dell'intervallo di
  intensità a cui pedali davvero, quel limite di assorbimento resta più o meno costante.» → «Per la
  maggior parte dell'intervallo di intensità a cui pedali, quel limite di assorbimento resta più o meno
  costante.»
- `fueling-100km-vs-300km.tsx:11` «Ecco cosa cambia davvero.» → cut.
- `running-vs-cycling-carbs.tsx:24` «Parti dalla parte che resta uguale.» → cut.
- `running-vs-cycling-carbs.tsx:47-48` «I numeri lo confermano. Gli studi su eventi ultra-distanza mettono
  i disturbi gastrointestinali al 70-85% dei runner» → «Lo confermano gli studi su eventi ultra-distanza,
  che mettono i disturbi gastrointestinali al 70-85% dei runner»
- `fueling-100km-vs-300km.tsx:20` «La buona notizia è che nell'arco di poche ore…» → «Per fortuna,
  nell'arco di poche ore…»
- `fueling-100km-vs-300km.tsx:23-24` «Il rischio principale da gestire è semplice: restare senza
  carboidrati troppo presto e le gambe se ne accorgeranno nel tratto finale.» → «Il rischio principale è
  restare senza carboidrati troppo presto: le gambe se ne accorgeranno nel tratto finale.»
- `malto-fructose-blend.tsx:30` «In breve: le maltodestrine pure…» → drop the label.

**IT-A3. One-line closers, aphorisms and «è ciò che…»** · §2, §3, strong. 7 hits.

- `bottle-refill-planning.tsx:37-38` «Metti le tappe prima che un divario diventi troppo grande, non dopo:
  ricaricare quando resta il 15-20% di scorta è un piano, ricaricare allo 0% è una crisi.» → «Aggiungi le
  soste prima che un divario diventi troppo grande, non dopo. Ricaricare quando resta il 15-20% di scorta
  rientra nel piano; ricaricare allo 0% è già una crisi.» (_scorta_ stays the whole supply, not the
  bottles: #151 failure 2; _tappe_ → _soste_, section 5.)
- `bonk-crisis.tsx:29-31` «Una volta che quella riserva è quasi vuota, il corpo non riesce più a
  mantenere la potenza: il ritmo crolla in fretta, insieme a concentrazione e coordinazione. Questa è la
  crisi di fame.» → «Quando quella riserva è quasi vuota arriva la crisi di fame: il corpo non riesce più a
  mantenere la potenza e il ritmo crolla in fretta, insieme a concentrazione e coordinazione.»
- `bottle-vs-gel.tsx:10-12` «Scegliere quello giusto per il momento — non un solo formato per tutta la
  gara — è ciò che fa funzionare un piano di fueling.» → «Un piano di alimentazione funziona quando scegli
  quello giusto per il momento, invece di un solo formato per tutta la gara.»
- `running-vs-cycling-carbs.tsx:50-51` «Stesso carburante, intensità grossomodo simile, esito molto
  diverso — perché lo sport stesso fa parte dello stress, non solo lo sforzo.» (also a §6 triad) → «A
  parità di carburante e con un'intensità grossomodo simile, l'esito è molto diverso, perché lo sport
  stesso fa parte dello stress, non solo lo sforzo.»
- `pace-power-absorption.tsx:64-65` «Testare il tuo fueling all'intensità a cui gareggerai davvero è ciò
  che ti dice la verità.» → «Solo un test all'intensità a cui gareggerai ti dice la verità.» It stays a
  statement: «testa la tua alimentazione…» is an instruction (M5; #151 made that change in EN).
- `what-the-chart-shows.tsx:61-62` «Osservare queste due linee fianco a fianco, ora per ora, è l'abilità
  di base per leggere questo grafico.» → «Leggere questo grafico vuol dire soprattutto osservare queste due
  linee fianco a fianco, ora per ora.»
- `what-the-chart-shows.tsx:93-95` «Vedere tutto questo processo dispiegato, invece di un solo numero, è
  il vero scopo del grafico. Trasforma «ho mangiato abbastanza oggi» da una domanda a cui rispondi dopo il
  giro in qualcosa che puoi vedere arrivare, ore prima, e correggere prima che diventi un problema.» →
  «Per questo il grafico mostra tutto il processo invece di un solo numero: se oggi hai mangiato abbastanza
  non lo scopri solo dopo il giro, ma lo vedi arrivare ore prima, quando puoi ancora correggere prima che
  diventi un problema.»

**IT-A4. «X conta.» as a short stand-alone sentence** · _weak alone_; strong as a one-line opener (§2). 3
hits.

- `carb-transporter-mix.tsx:53` «Il rapporto conta. Troppo fruttosio e sprechi la capacità della porta del
  glucosio; troppo poco e sprechi quella della porta del fruttosio.» → «Il rapporto è importante: con
  troppo fruttosio sprechi la capacità della porta del glucosio, con troppo poco quella della porta del
  fruttosio.»
- Same pattern: `malto-fructose-blend.tsx:40` «Il rapporto tra i due conta.», `heat-carb-plan.tsx:56`
  «Conta anche l'acclimatazione al caldo.»

**IT-A5. _reale / vero_ as a weight word, and «questo si chiama a volte X»** · _weak alone_. 21 lines with
_reale/vero_; most are fine. Act on these (PL-C4 and PL-C23 in the source):

- `gut-training-carb-tolerance.tsx:50` «Anche la stanchezza di gusto è reale —» → «Anche la stanchezza di
  gusto crea problemi:»
- `what-the-chart-shows.tsx:29-30` «C'è un vero ritardo tra mangiare qualcosa e il corpo che riesce a
  usarlo.» → «Tra mangiare qualcosa e il momento in cui il corpo riesce a usarlo passa del tempo.»
- `bottle-vs-gel.tsx:9-10` «Ogni formato ha un compromesso reale.» → «Ogni formato ha i suoi pro e
  contro.» (the Polish says „swoje plusy i minusy”).
- `hydration-water-per-hour.tsx:41` «Questo crea un vero compromesso con il tuo mix di carboidrati.» →
  «Questo ti obbliga a scegliere quando prepari il mix di carboidrati.»
- `fueling-100km-vs-300km.tsx:33-34` «…all'ottava. Questo si chiama a volte stanchezza di gusto.» →
  «…all'ottava (la cosiddetta stanchezza di gusto).»
- Keep: «il cibo vero» (the cycling term, `bottle-vs-gel.tsx:39`), «la stessa soglia del 2% è oggetto di
  un vero dibattito» (strength of the dispute, `hydration-water-per-hour.tsx:61-62`).

**IT-A6. Synonym cycling and scare quotes** · _weak alone_.

- Palate fatigue: «stanchezza di gusto» (`diy-flavor-additives.tsx:12`, `fueling-100km-vs-300km.tsx:34`,
  `gut-training-carb-tolerance.tsx:50`) and «affaticamento del palato» (named as a synonym on purpose in
  `diy-flavor-additives.tsx:13`: keep). Prefer «stanchezza di gusto».
- The app's line is **Limite di assorbimento** (`legCap`, `capNote`, `tCap`, `carbOverCapLabel`) and the FAQ
  uses «limite di assorbimento» throughout (owner decision, #163). A back-reference to it is «il limite»,
  never «la soglia». _Soglia_ stays only for physiological thresholds (transporter ceilings, the 2%
  dehydration threshold, «gara a soglia»).
- Scare quotes: «resetta» (IT-T4). Keep `«…»` for app labels and presets («Izo», «Zucchero», «Miele»),
  quoted advice («bevi di più») and a term on first mention («sudatori salati»).

## 4. Form of address

The corpus speaks to the reader as **tu**: _Lei/Suo/Sua_ 0 hits (the `address` content test checks it).
Never switch to _Lei_. The editorial _noi_ is fine; an impersonal _si_ for general statements is fine.

**Gender-neutral second person.** Italian participles and adjectives agreeing with _tu_ mark gender, and
the corpus defaults to the masculine. Ways out, in order of preference:

1. A verb instead of the participle or adjective: «concentrato sul respiro» → «e pensi solo a respirare».
2. The state as subject: «quando sei stanco» → «quando arriva la stanchezza».
3. A noun phrase: «quanto sei davvero acclimatato» → «il tuo reale livello di acclimatazione».
4. Describe the attribute, not the person: «se sei un atleta più corpulento» → «se pesi di più».
5. Never `o/a`, `*`, `ə` or `-u` forms.

Every gendered second-person form in the corpus, with a neutral rewrite of the same meaning:

| #   | file:line                               | verbatim                                                                                                | neutral                                                                                                             |
| --- | --------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 1   | `carbs-per-hour-by-intensity.tsx:53-54` | «Alta significa che riesci a malapena a parlare, concentrato sul respiro.»                              | «Alta significa che riesci a malapena a parlare e pensi solo a respirare.»                                          |
| 2   | `strings.ts:2260`                       | «Alta = riesci a malapena a parlare, concentrato sul respiro.»                                          | «Alta = riesci a malapena a parlare e pensi solo a respirare.»                                                      |
| 3   | `carbs-per-hour-by-intensity.tsx:63`    | «se sei un atleta più corpulento, tendi verso l'estremità alta»                                         | «se pesi di più, tendi verso l'estremità alta»                                                                      |
| 4   | `fueling-100km-vs-300km.tsx:62-63`      | «quando sei stanco, ed è facile dimenticare un pasto programmato quando sei mezzo addormentato in bici» | «quando arriva la stanchezza, ed è facile dimenticare un pasto programmato quando in bici ti si chiudono gli occhi» |
| 5   | `heat-carb-plan.tsx:60-61`              | «tenere conto di quanto sei davvero acclimatato»                                                        | «tenere conto del tuo reale livello di acclimatazione»                                                              |
| 6   | `honey-sugar-diy-mix.tsx:39-40`         | «Qualunque sia la quantità che bevi, resti limitato a circa 60 g all'ora»                               | «Qualunque sia la quantità che bevi, il limite resta di circa 60 g all'ora»                                         |
| 7   | `hydration-water-per-hour.tsx:41-43`    | «sei limitato in quanto liquido semplice quella borraccia può anche contenere»                          | «quella borraccia può contenere meno liquido semplice»                                                              |
| 8   | `sodium-electrolytes-cycling.tsx:24-25` | «Di solito puoi accorgertene da solo»                                                                   | «Di solito puoi accorgertene senza test»                                                                            |

Not reader-gendered, leave as is: generic third person (_gli atleti_, _un atleta più corpulento_ at
`carbs-per-hour-by-intensity.tsx:58-59`, _un corridore di 55 kg_); the plural impersonal «Essere
disidratati peggiora ulteriormente l'assorbimento» (`gut-training-carb-tolerance.tsx:67`), which may
become «La disidratazione peggiora ulteriormente l'assorbimento» if the paragraph is edited anyway.

## 5. Terms

- **App labels**: when prose names an element of the app, use the label from the glossary below. Known
  drifts:
  - **Stops: _tappa_ against _sosta_.** The glossary label is **Soste** (`shareStatStops`), and the UI
    uses _sosta/soste_ in 20 places (help «aggiunge una sosta», `strings.ts:2570`; «Le tue soste»), but
    the add button still says «Aggiungi tappa» (`addShopStop`, `strings.ts:2314`) and the print strip
    «Tappe» (`strings.ts:2807`). That split is a `strings.ts` fix for the owner, outside a humanizer pass.
    In prose, a _tappa_ meaning a refill stop becomes _sosta_:
    - `bottle-refill-planning.tsx:31-32` «Puoi posizionare una «tappa» a ogni punto di rifornimento…
      tra i tratti fra le tappe» → «Puoi aggiungere una «sosta» in ogni punto di rifornimento… tra i tratti
      fra una sosta e l'altra» (_puoi_ stays an option: #151 failure 6).
    - `bottle-refill-planning.tsx:37` «Metti le tappe prima che…» → «Aggiungi le soste prima che…»
      (IT-A3).
    - `bottle-refill-planning.tsx:42` CTA «Aggiungi tappe al tuo percorso →» → «Aggiungi soste al tuo
      percorso →» (target and `→` stay).
    - `bottle-refill-planning.tsx:27` (alt) «i segnalini delle tappe» → «i segnalini delle soste».
    - `what-the-chart-shows.tsx:18` «una banana a una tappa» → «una banana a una sosta».
    - `fueling-100km-vs-300km.tsx:49` link text «mappare in anticipo le tappe di ricarica» → «pianificare
      in anticipo le soste per ricaricare».
    - A real-world place keeps a natural word, but not _tappa_: «una tappa di supporto»
      (`bottle-refill-planning.tsx:23`, `bottle-vs-gel.tsx:19`) → «un punto di ristoro»; «a ogni ristoro»
      (`hydration-water-per-hour.tsx:84`) is right as it is.
    - `registry.ts:84` «Dove posizionare le tappe di rifornimento…»: a registry proposal («le soste»).
  - The UI says _calo_ for a bonk («Calo maggiore»); the FAQ's _crisi di fame_ is the right word in prose.
  - _bevanda isotonica / bevanda sportiva_ (the drink in general) against **Izo** (the app's fill
    content): both fine in their place; write «Izo» in quotes only when naming the app's mix or fill.
- **Cycling words stay**: _crisi di fame, borraccia, gel, ristoro, salita, uscita, giro, soglia, ritmo
  gara, bikepacking, ultra-distanza, rice cake, runner_; _flask_ is the UI label (**Flask**).
- **Numbers, units and science**: SGLT1/GLUT5, _et al._, journal abbreviations, `g/h`: as written.

## 6. Not tells: keep them

- The legal disclaimer (`ftLegalBody`, `strings.ts:2469-2470`), sources lines, link targets, the `→` of
  call-to-action links, the closing app paragraph of each article (the site's template).
- Hedges that carry the sources' uncertainty: _circa, più o meno, grossomodo, intorno a, di solito,
  spesso, può, un po', leggermente_ (M4; not §9 stacking).
- Native idioms that look like calques: _sulla carta_ (`running-vs-cycling-carbs.tsx:20`), _ritorcersi
  contro_ (`heat-carb-plan.tsx:32-33`), _mandare giù_, _restare a secco_.
- Link text that repeats another article's title, e.g. «perché non puoi assorbire più di ~90 g di
  carboidrati all'ora».
- The landing page's question headlines and its `·` feature list; the autoplan "thinking" lines in
  `strings.ts` (a persona's jokes).
- Checked and dropped as tells (no hits, or normal here): _fondamentale, inoltre_ (as a stacked
  connector), _è importante notare/sottolineare, cruciale, in definitiva, senza dubbio_ (0); straight `"`
  in prose (0); decimal point (0); _Lei_ (0). _chiave_ occurs once, in a UI hint (`strings.ts:2781` «I
  numeri chiave…»): _weak alone_, «I numeri principali…» if the string is edited.

## 7. Glossary

The app's own labels from `strings.ts`. When prose names this element of the app, use the label
(inflected as needed).

<!-- glossary:start -->

<!-- Generated from src/content/glossary.ts by `node scripts/gen-glossary.mjs`; do not edit. -->

- **Limite di assorbimento** (`legCap`): the absorption limit, the dashed line on the carb chart (legend, summary card). Never: `sogli[ae] di assorbimento` (regex, checked by the tests).
- **Fabbisogno** (`need`): the requirement line, what you need per hour (chart legend).
- **Assorbito** (`absorbed`): the absorbed line, what the gut actually takes in (chart legend).
- **Deficit** (`chartHelpDeficitLabel`): the deficit, hours where you absorb less than you need (chart help).
- **Nello stomaco** (`gutLane`): the gut lane, what sits in the stomach (chart strip).
- **Borraccia** (`setupAddBottle`): bottle (gear type).
- **Flask** (`setupAddFlask`): soft flask (gear type).
- **Sacca idrica** (`setupAddBladder`): hydration pack / bladder (gear type).
- **Izo** (`izo`): sports drink as the content of a fill (next to water and gel).
- **Gel** (`gel`): gel, as a fill content and a mix type.
- **Zucchero** (`ratioLabelSugar`): the table-sugar mix preset.
- **Miele** (`ratioLabelHoney`): the honey mix preset.
- **Riempimento** (`fill`): one filling of a bottle, a bar on the chart.
- **ricariche** (`refills`): refills, the fills after the first one (recipes, timeline).
- **Soste** (`shareStatStops`): stops, where you refill or buy food on the route.
- **Negozio** (`shopDefaultName`): the default name of a stop.
- **Mix** (`tabMix`): the Mix tab (drink and gel recipe settings).
- **Ricette per borraccia** (`recipes`): the bottle recipes card, grams to measure per fill.
- **Suggerisci un piano** (`autoplanButton`): the autoplan button.

<!-- glossary:end -->
