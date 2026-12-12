# Spanish overlay (es)

The Spanish copy was machine-translated from Polish via English: it follows the English version sentence
by sentence (`fueling-100km-vs-300km.tsx:9-13` «Una salida de 100 km y una de 300 km no son «lo mismo,
pero tres veces más largo». […] Esto es lo que cambia de verdad.» = EN "…not just "the same thing, three
times longer." […] Here is what actually shifts."), and its per-file dash counts match the English. So
most tells here are English calques (_realmente_ for "actually", _escalar_, _importar_ for "to matter",
_~_ for "about"), plus the possessives both sources push in. The register is European Spanish (_zumo,
bocadillo, plátano, pájara, puerto_); keep it. This overlay adds Spanish rules to `core.md` and
`references/project.md`; where it disagrees with the core, it wins (see `SKILL.md`). It never loosens
the Meaning rules in `references/project.md`.

Corpus behind it (about 10,200 words of FAQ prose): `src/faq/articles/es/*.tsx`,
`src/landing/Landing.es.tsx`, the `es` table of `src/i18n/strings.ts` and the `es` entries of
`src/faq/registry.ts`. `file:line` refs are lines at b9e2d93 (after the PL alignment of PR #161); a later
prettier rewrap may shift them by a few lines. Counts are lines matched by a regex pass over that corpus.

Ids: `ES-P*` punctuation, `ES-T*` traces of the translation, `ES-A*` other Spanish AI tells. Where a
pattern refines an upstream one, its § is given. As in the core, a pattern marked _weak alone_ needs
another tell in the same paragraph before you act on it; the others justify an edit on one sighting.
The core's §12 and §16 word lists are English; §1 to §11 and the other structural patterns apply here as
the examples below show them.

**No native reviewer.** Nobody with Spanish as a first language has reviewed this overlay or its
rewrites. The owner wants the full humanizer job anyway: act on every tell listed here, not a cautious
subset. What keeps the result safe is the Meaning rules in `references/project.md`, which stay absolute:
when a rewrite that removes a tell would change a claim, keep the claim's wording and list the sentence
in the report. Prefer the plainest correct Spanish over a clever idiom you are not sure of.

## 1. Punctuation (ES-P)

House policy: quotes `«…»`, at most one raya (pause dash) per paragraph. The raya is ordinary Spanish
punctuation; what gives AI text away is how often it appears.

**How the sources were checked.** `rae.es` and `fundeu.es` could not be opened from the research session
(blocked by its network policy; the search tool also refused `fundeu.es`, so **Fundéu was not
consulted**). **[extract]** means the rule comes from a search engine's extract of the cited RAE page:
the URL is real, but nobody read the page itself. **[unverified]** means no page was found: model
knowledge, to be checked. Re-fetch the URLs to upgrade them.

| Id    | Rule                                                                                                                                                                                                                                | Source                                                                                                                                                                                                        | Status                                                              | Corpus, and what to do                                                                                                                                                                                                                                                                                                                                 |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ES-P1 | Angular quotes `«…»` first; inside them English `“…”`, then simple `‘…’`: «Antonio me dijo: “Vaya ‘cacharro’ que se ha comprado Julián”».                                                                                           | https://www.rae.es/duda-linguistica/que-comillas-se-deben-usar-en-espanol · https://dle.rae.es/comillas                                                                                                       | [extract]                                                           | Compliant: FAQ, landing and registry use `«…»`, no straight `"` in prose. Use `“…”` for a quote inside a quote.                                                                                                                                                                                                                                        |
| ES-P2 | A raya pair for an inciso: space before the opening raya, none after it; none before the closing raya, space after it (`el sodio —que se pierde con el sudor— sube`). The closing raya is written even before a comma or full stop. | https://www.rae.es/dpd/raya · https://www.rae.es/ortograf%C3%ADa/la-raya · https://www.rae.es/buen-uso-espa%C3%B1ol/la-raya-ii-usos-como-signo-doble                                                          | spacing [extract]; the closing raya before punctuation [unverified] | The corpus writes every raya spaced on both sides, English style (`—`), never attached: FAQ 105. 26 paragraphs have more than one (59 rayas), e.g. `carb-transporter-mix.tsx:39-47` (4). **Keep the corpus spacing** in a humanizer pass: respacing to RAE is a corpus-wide decision for its own PR (listed for the owner). The count is what you fix. |
| ES-P3 | `%` and unit symbols follow the number with a space (`25 %`, `90 g`); no space before a raised symbol (`12°`). Symbols take no full stop.                                                                                           | https://www.rae.es/dpd/porcentajes · https://www.rae.es/duda-linguistica/los-simbolos-se-escriben-pegados-la-cifra · https://www.rae.es/duda-linguistica/el-simbolo-del-porcentaje-se-escribe-pegado-la-cifra | [extract]                                                           | Compliant (`15-20 %`, `90 g`, `27 °C`).                                                                                                                                                                                                                                                                                                                |
| ES-P4 | Decimal separator: RAE accepts comma or point.                                                                                                                                                                                      | https://www.rae.es/buen-uso-espa%C3%B1ol/la-expresi%C3%B3n-de-los-porcentajes · https://www.rae.es/libro-estilo-lengua-espa%C3%B1ola/porcentajes                                                              | [extract]                                                           | The corpus uses the comma everywhere (`1–2,5 horas`, `0,18 g`, `1,3 %`). Keep it.                                                                                                                                                                                                                                                                      |
| ES-P5 | Number, `%` and _por ciento_ stay on one line (non-breaking space).                                                                                                                                                                 | https://www.rae.es/buen-uso-espa%C3%B1ol/la-expresi%C3%B3n-de-los-porcentajes                                                                                                                                 | [extract]                                                           | Rendering, not a text edit.                                                                                                                                                                                                                                                                                                                            |
| ES-P6 | Ranges: an en dash or a hyphen without spaces.                                                                                                                                                                                      | none checked                                                                                                                                                                                                  | [unverified]                                                        | Mixed (`30–60 g` `carbs-per-hour-by-intensity.tsx:28`; `15-20 %` `bottle-refill-planning.tsx:38`; `5-10 g` `gut-training-carb-tolerance.tsx:26`). **Do not change** a range: numbers are on the Do-not-touch list.                                                                                                                                     |

## 2. Traces of the translation (ES-T)

Each entry: the pattern, its strength, the corpus count, a verbatim example and a rewrite with the same
meaning.

**ES-T1. _realmente / de verdad_ for English "actually / really"** · _weak alone_; the densest tell in the
corpus. Lines: _realmente_ 30, _de verdad_ 18.

- `pace-power-absorption.tsx:18-21` «El ritmo de absorción — cuántos carbohidratos puede asimilar
  realmente tu intestino por hora — lo fija sobre todo un sistema aparte del intestino» → «El ritmo de
  absorción, es decir, cuántos carbohidratos puede asimilar el intestino por hora, lo fija sobre todo un
  sistema aparte del intestino» (_sobre todo_ stays: M4.)
- `diy-flavor-additives.tsx:11-12` «el mismo sabor dulce cuesta de verdad cada vez más de tolerar» → «el
  mismo sabor dulce cuesta cada vez más de tolerar».
- `fueling-100km-vs-300km.tsx:11-12` «Esto es lo que cambia de verdad.»: a §4 run-up as well (ES-A2).
- Keep it where it carries a contrast or a precision claim: «los que realmente le estás aportando»
  (planned against real, `bonk-crisis.tsx:16-17`), «la propia cifra del 2 % es objeto de un debate real»
  (`hydration-water-per-hour.tsx:57-58`), and every title (registry proposals).

**ES-T2. Possessive _tu/tus_ where Spanish uses the article (_tu intestino, tus músculos_)** · _weak
alone_; act at three or more in a paragraph. 44 lines with _tu/tus_ + intestino/cuerpo/músculos/
estómago/sangre/reservas, 40 with the article.

- `bonk-crisis.tsx:20-21` «Tus músculos queman carbohidratos a un ritmo que marca el esfuerzo: cuanto más
  fuerte vas, más rápido los gastas. Tu intestino solo puede aportar carbohidratos a su propio ritmo,» →
  «Los músculos queman carbohidratos a un ritmo que marca el esfuerzo: cuanto más fuerte vas, más rápido
  los gastas. El intestino solo puede aportarlos a su propio ritmo,»
- Keep it where it points at the user's own data or plan: «tu propio perfil de sudoración»
  (`sodium-electrolytes-cycling.tsx:55`), «tu mezcla de carbohidratos» (the user's recipe).

**ES-T3. _~_ for "about" (English notation)** · _weak alone_. About a dozen lines in prose, titles, link text and sources.

- `carb-transporter-mix.tsx:46-47` «la diferencia de ~60 g/h frente a ~90 g/h descrita arriba (en
  laboratorio se han medido hasta ~105 g/h)» → «la diferencia entre unos 60 g/h y unos 90 g/h descrita
  arriba (en laboratorio se han medido hasta unos 105 g/h)».
- Keep `~` in titles and in link text that repeats a title («por qué no puedes absorber más de ~90 g/h»,
  `bonk-crisis.tsx:24`), in sources lines (Do not touch) and in the UI's compact labels.

**ES-T4. False friend _compromiso_ for "trade-off"** · strong. 2 hits.

- `hydration-water-per-hour.tsx:38` «Esto crea un verdadero compromiso con tu mezcla de carbohidratos.» →
  «Esto te obliga a elegir al preparar la mezcla de carbohidratos.»
- `heat-carb-plan.tsx:64-65` «donde los compromisos entre líquido y tolerancia intestinal empiezan a
  pasar factura» → «donde el equilibrio entre líquido y tolerancia intestinal empieza a pasar factura».

**ES-T5. _escalar_ (to scale) as a plain verb** · strong. 2 hits.

- `fueling-100km-vs-300km.tsx:44` «La logística también escala de otra manera.» → «La logística también
  cambia con la distancia.» (PL-C12 in the source.)
- `pace-power-absorption.tsx:20-21` «y no escala de la misma manera» → «y no aumenta de la misma manera».

**ES-T6. _importar_ for "to matter"** · _weak alone_; strong as a short stand-alone sentence (§2). 7
lines.

- `carb-transporter-mix.tsx:55` «La proporción importa. Con demasiada fructosa desaprovechas la capacidad
  de la puerta de la glucosa; con demasiado poca, la de la fructosa.» → «La proporción es importante: con
  demasiada fructosa desaprovechas la capacidad de la puerta de la glucosa, y con demasiado poca, la de la
  fructosa.»
- `heat-carb-plan.tsx:19-20` «Es una respuesta normal y sana, pero importa a la hora de alimentarse.» →
  «Es una respuesta normal y sana, pero hay que tenerla en cuenta al planificar la alimentación.»
- `hydration-water-per-hour.tsx:63` «Lo que más importa, más que la cifra, es el tiempo que hace cuando
  la acumulas.» → «Más que la cifra, cuenta el tiempo que hace cuando la acumulas.»
- Same pattern: `malto-fructose-blend.tsx:40` «La proporción entre ambas importa.»,
  `heat-carb-plan.tsx:55` «La aclimatación al calor también importa.».

**ES-T7. Anglicisms where Spanish has a plain word** · _weak alone_ per term; act when two sit in one
paragraph. Spanish riders do say _rice cake_ and _bikepacking_; the tell is a cluster. Hits: _rice
cake(s)_ 7, _flask(s)_ 1 in FAQ prose (the UI label **Flask** is the glossary term), _snacks_ 1,
_«resetea»_ 1, _sprints_ 1.

- `bottle-vs-gel.tsx:41` «esa variedad importa mucho, porque «resetea» el sabor dulce en la boca» →
  «esa variedad ayuda mucho, porque neutraliza el sabor dulce en la boca» (also ES-T6 and a scare quote,
  ES-A6).

**ES-T8. Literal English idioms and phrases** · strong. 6 hits.

| file:line                            | verbatim                                                                                      | same meaning                                                                                                 |
| ------------------------------------ | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `running-vs-cycling-carbs.tsx:19`    | «tu maquinaria de absorción no cambia»                                                        | «el mecanismo de absorción no cambia»                                                                        |
| `hydration-water-per-hour.tsx:77-79` | «el único fallo agudo de todo este tema con un camino documentado hasta una cama de hospital» | «el único problema agudo de todo este tema que, según está documentado, puede acabar en el hospital»         |
| `hydration-water-per-hour.tsx:59-60` | «Tómalo como una zona de aviso suave, no como un precipicio.»                                 | «Tómalo como una zona de aviso suave, no como un límite tajante.» (the contrast stays: it corrects a belief) |
| `malto-fructose-blend.tsx:47`        | «Pasarse en la otra dirección trae sus propios problemas.»                                    | «Pasarse en sentido contrario también da problemas.»                                                         |
| `carbs-per-hour-by-intensity.tsx:29` | «mantener la calidad del esfuerzo en la parte final de la salida»                             | «rendir bien en la parte final de la salida»                                                                 |
| `pace-power-absorption.tsx:36`       | «como si mantienes un buen ritmo de tempo»                                                    | «como si mantienes un buen ritmo»                                                                            |

**ES-T9. _rango_ for "range"** · _weak alone_ (the DLE accepts the sense; the tell is repetition). 10
lines, 5 in `carbs-per-hour-by-intensity.tsx`.

- `carbs-per-hour-by-intensity.tsx:59-60` «de lo que sugieren estos rangos. Toma 30–90 g/h como un rango
  de partida» → «de lo que sugieren estas cifras. Toma 30–90 g/h como un punto de partida».
- Keep _rango_ where it names the app's or the article's range once («la parte alta del rango
  indicado», `:62`).

## 3. Spanish AI tells (ES-A)

**ES-A1. «no X, sino Y», «no es solo X — es Y»** · §1, strong. _no solo_ 13 lines (most are plain scope,
«no solo en salidas suaves»: leave those). One template repeats across articles:
`sodium-electrolytes-cycling.tsx:55-56` «La conclusión no es «añade siempre sodio extra». Es «conoce tu
propio perfil de sudoración y ajústalo a las condiciones».» and `running-vs-cycling-carbs.tsx:56-57` «La
conclusión práctica no es «come menos porque tu intestino es más débil». Es «come con menos margen de
error…»».

- `carb-transporter-mix.tsx:39` «No es solo teoría — se ha medido directamente.» → «Las mediciones
  directas confirman esta teoría.»
- `sodium-electrolytes-cycling.tsx:55-56` → «La conclusión: conoce tu propio perfil de sudoración y
  ajústalo a las condiciones, en lugar de añadir siempre sodio extra.»
- `heat-carb-plan.tsx:26-27` «Así que el calor no solo te hace sudar más — también puede hacer que tu
  intestino sea algo menos capaz de procesar lo que le das.» → «Así que con calor sudas más, y además el
  intestino puede volverse algo menos capaz de procesar lo que le das.» (_puede_ and _algo_ stay: M4, M5.)
- `diy-flavor-additives.tsx:40-41` «Una pizca hace más que aportar sodio — también potencia el sabor» →
  «Una pizca aporta sodio y, además, potencia el sabor».
- `what-the-chart-shows.tsx:69-70` «no en un momento dramático, sino minuto a minuto, hora a hora» →
  «minuto a minuto, hora a hora, y no en un momento dramático».
- Keep a contrast that corrects a belief the reader holds: «Por eso «bebe más» es un consejo incompleto»
  (`heat-carb-plan.tsx:30`), «no un muro fisiológico» (`gut-training-carb-tolerance.tsx:78`), the warning
  zone in ES-T8.

**ES-A2. Staged run-ups, announced surprises and staging labels** · §4, strong. 7 hits.

- `pace-power-absorption.tsx:34-35` «Esta es la parte que sorprende: en la mayor parte del rango de
  intensidades al que vas a rodar de verdad, ese límite de absorción se mantiene más o menos constante.» →
  «En la mayor parte del rango de intensidades al que vas a rodar, ese límite de absorción se mantiene más
  o menos constante.»
- `fueling-100km-vs-300km.tsx:11-12` «Esto es lo que cambia de verdad.» → cut.
- `running-vs-cycling-carbs.tsx:25` «Empecemos por lo que no cambia.» → cut.
- `running-vs-cycling-carbs.tsx:48-49` «Las cifras lo confirman. Los estudios sobre pruebas de
  ultradistancia sitúan las molestias gastrointestinales en el 70-85 % de los corredores» → «Lo confirman
  los estudios sobre pruebas de ultradistancia, que sitúan las molestias gastrointestinales en el 70-85 %
  de los corredores»
- `fueling-100km-vs-300km.tsx:21` «La buena noticia es que en unas pocas horas…» → «Por suerte, en unas
  pocas horas…»
- `fueling-100km-vs-300km.tsx:23-25` «El principal riesgo que gestionar es sencillo: si te quedas corto
  de carbohidratos demasiado pronto, tus piernas lo notarán en el tramo final.» → «El principal riesgo es
  quedarte corto de carbohidratos demasiado pronto: tus piernas lo notarán en el tramo final.»
- `malto-fructose-blend.tsx:29` «En resumen: la maltodextrina pura…» → «Así, la maltodextrina pura…» or
  drop the label.

**ES-A3. One-line closers and aphorisms** · §2, §3, strong. 7 hits.

- `bottle-refill-planning.tsx:37-38` «Pon las paradas antes de que el hueco sea demasiado grande, no
  después: recargar con un 15-20 % de reserva es un plan; recargar al 0 % es una crisis.» → «Pon las
  paradas antes de que el hueco sea demasiado grande, no después. Recargar con un 15-20 % de reserva entra
  en el plan; recargar al 0 % ya es una crisis.» (_reserva_ stays the whole supply, not the bottles: #151
  failure 2.)
- `bonk-crisis.tsx:27-29` «Cuando esa reserva está casi vacía, tu cuerpo ya no puede mantener la
  potencia: el ritmo se desploma de golpe, y con él la concentración y la coordinación. Eso es la pájara.»
  → «Cuando esa reserva está casi vacía, llega la pájara: el cuerpo ya no puede mantener la potencia y el
  ritmo se desploma de golpe, y con él la concentración y la coordinación.»
- `running-vs-cycling-carbs.tsx:51-53` «El mismo combustible, una intensidad parecida y un resultado muy
  distinto — porque el propio deporte forma parte del estrés, no solo el esfuerzo.» (also a §6 triad) →
  «Con el mismo combustible y una intensidad parecida, el resultado es muy distinto, porque el propio
  deporte forma parte del estrés, no solo el esfuerzo.»
- `pace-power-absorption.tsx:65-66` «Probar tu alimentación a la intensidad a la que vas a competir es lo
  que te dice la verdad.» → «Solo una prueba a la intensidad a la que vas a competir te dice la verdad.»
  It stays a statement: «prueba tu alimentación…» is an instruction (M5; #151 made that change in EN).
- `what-the-chart-shows.tsx:59-60` «Observar estas dos líneas una junto a otra, hora a hora, es la clave
  para leer este gráfico.» → «Leer este gráfico consiste sobre todo en observar estas dos líneas una junto
  a otra, hora a hora.»
- `what-the-chart-shows.tsx:91-94` «Ver todo este recorrido desplegado, en lugar de una sola cifra, es el
  verdadero sentido del gráfico. Convierte «¿he comido suficiente hoy?» de una pregunta que respondes
  después de la salida en algo que puedes ver venir, con horas de antelación, y corregir antes de que se
  convierta en un problema.» → «Por eso el gráfico despliega todo el recorrido en lugar de una sola cifra:
  si has comido suficiente hoy no lo sabrás solo después de la salida, sino con horas de antelación, a
  tiempo de corregirlo antes de que se convierta en un problema.»
- `diy-flavor-additives.tsx:15-16` «Un plan de carbohidratos solo funciona si de verdad lo sigues.»: a
  closer that restates the paragraph (PL-A2). Keep the claim; drop _de verdad_ at most.

**ES-A4. «Es lo que a veces se llama X.»** · _weak alone_. 1 hit (PL-C23 in the source).

- `fueling-100km-vs-300km.tsx:33-35` «…pueden resultar difíciles de tragar en la octava. Es lo que a veces
  se llama fatiga del sabor.» → «…pueden resultar difíciles de tragar en la octava (la llamada fatiga del
  sabor).»

**ES-A5. _real / existir_ as a stand-alone weight claim** · _weak alone_. 3 hits (PL-C4 in the source).

- `gut-training-carb-tolerance.tsx:50` «La fatiga del sabor también existe —» → «La fatiga del sabor
  también da problemas:»
- `what-the-chart-shows.tsx:27-28` «Hay un desfase real entre comer algo y que tu cuerpo pueda usarlo.» →
  «Entre comer algo y que el cuerpo pueda usarlo pasa un tiempo.»
- `running-vs-cycling-carbs.tsx:44-45` «tenga problemas reales corriendo»: keep «reales». Here it marks
  how serious the problem is, and dropping it weakens the claim (stage-8 meaning review).
- `honey-sugar-diy-mix.tsx:52-53` «Es una alternativa totalmente viable»: _viable_ is a claim, keep it
  (#151 failure 15).

**ES-A6. Synonym cycling and scare quotes** · _weak alone_.

- The app's line: the glossary label is **Límite de absorción** (_techo de absorción_ fails the test), but
  bare _techo_ still alternates with it inside one paragraph: `what-the-chart-shows.tsx:58-59` «el límite
  de absorción. Ni siquiera un ciclista bien alimentado puede llevar lo absorbido por encima del techo.» →
  «…por encima de ese límite.» Bare _techo_ for one transporter's physiology may stay
  (`malto-fructose-blend.tsx:47` «El GLUT5 tiene un techo más bajo que el SGLT1»).
- Palate fatigue: «fatiga del sabor» (`fueling-100km-vs-300km.tsx:35`, `rice-cake-bars.tsx:16`,
  `gut-training-carb-tolerance.tsx:50`) and «saturación del paladar» (`diy-flavor-additives.tsx:13`,
  named as a synonym on purpose: keep). Prefer «fatiga del sabor».
- Scare quotes: «resetea» (`bottle-vs-gel.tsx:41`, ES-T7). Keep `«…»` for app labels and presets
  («Izo», «Azúcar», «Miel»), quoted advice («bebe más») and a term on first mention («sudadores salados»).

## 4. Form of address

The corpus speaks to the reader as **tú**: _usted/ustedes_ 0 hits (the `address` content test checks
it). Never switch to _usted_. The editorial _nosotros_ is fine.

**Gender-neutral second person.** Spanish participles and adjectives agreeing with _tú_ mark gender, and
the corpus defaults to the masculine. Ways out, in order of preference:

1. A verb instead of the participle or adjective: «concentrado en la respiración» → «te concentras en
   respirar» (as `strings.ts:2846` already does).
2. The state as subject: «cuando estás cansado» → «cuando te vence el cansancio».
3. A noun phrase: «lo aclimatado que estás» → «tu aclimatación».
4. Describe the attribute, not the person: «si eres un ciclista grande» → «si pesas más».
5. Never `o/a`, `@`, `-x` or `-e` forms.

Every gendered second-person form in the corpus, with a neutral rewrite of the same meaning:

| #   | file:line                               | verbatim                                                                                                             | neutral                                                                                                                     |
| --- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| 1   | `carbs-per-hour-by-intensity.tsx:52-53` | «Alta significa que apenas puedes hablar, concentrado en la respiración.»                                            | «Alta significa que apenas puedes hablar y te concentras en respirar.»                                                      |
| 2   | `carbs-per-hour-by-intensity.tsx:62`    | «si eres un ciclista grande, tira hacia la parte alta del rango que te dé»                                           | «si pesas más, tira hacia la parte alta del rango que te dé»                                                                |
| 3   | `fueling-100km-vs-300km.tsx:63-64`      | «tiende a relajarse cuando estás cansado, y es fácil saltarse una toma prevista cuando vas medio dormido en la bici» | «tiende a relajarse cuando te vence el cansancio, y es fácil saltarse una toma prevista cuando el sueño te pesa en la bici» |
| 4   | `heat-carb-plan.tsx:59-60`              | «tener en cuenta lo aclimatado que estás realmente»                                                                  | «tener en cuenta tu aclimatación real»                                                                                      |
| 5   | `sodium-electrolytes-cycling.tsx:23-24` | «Normalmente puedes detectarlo tú mismo»                                                                             | «Normalmente puedes detectarlo sin ayuda»                                                                                   |

Not reader-gendered, leave as is: generic masculine in the third person (_ciclista_ with _los_, _un
corredor de 55 kg_, _los participantes más lentos_); the impersonal «Estar deshidratado empeora además la
absorción» (`gut-training-carb-tolerance.tsx:67`), which may become «La deshidratación empeora además la
absorción» if the paragraph is edited anyway.

## 5. Terms

- **App labels**: when prose names an element of the app, use the label from the glossary below. Known
  drifts in the prose:
  - _techo_ for the **Límite de absorción** line (ES-A6). The UI also calls it «Límite de absorción»
    in the legend and summary card.
  - Stops: the UI button is «Añadir parada en tienda», the list is **Paradas** and the default name
    **Tienda**. The FAQ matches («Puedes colocar una «parada en tienda»», `bottle-refill-planning.tsx:31`;
    CTA «Añade paradas en tiendas a tu ruta →»). Real places keep natural words: _avituallamiento_,
    _fuente_, _punto de recarga_.
  - The UI says _bajón_ for a bonk («Mayor bajón»); the FAQ's _pájara_ is the right word in prose.
  - _bebida isotónica / bebida deportiva_ (the drink in general) against **Izo** (the app's fill content):
    both fine in their place; write «Izo» in quotes only when naming the app's mix or fill.
- **Cycling words stay**: _pájara, bidón, gel, avituallamiento, puerto, rodaje, maillot, bolsillo del
  maillot, umbral, ritmo de carrera, bikepacking, ultrafondo, rice cake_.
- **Numbers, units and science**: SGLT1/GLUT5, _et al._, journal abbreviations, `g/h`: as written.

## 6. Not tells: keep them

- The legal disclaimer (`ftLegalBody`, `strings.ts:3055-3056`), sources lines, link targets, the `→` of
  call-to-action links, the closing app paragraph of each article (the site's template).
- Hedges that carry the sources' uncertainty: _unos, aproximadamente, más o menos, alrededor de, suele,
  a menudo, puede, algo, un poco_ (M4; not §9 stacking).
- _además_ inside a sentence («y, además,») reads naturally; only a sentence-initial «Además,» stacked on
  other connectors is the AI habit (none acts alone).
- Link text that repeats another article's title, e.g. «por qué no puedes absorber más de ~90 g de
  carbohidratos por hora».
- The landing page's question headlines and its `·` feature list; the autoplan "thinking" lines in
  `strings.ts` (a persona's jokes).
- Checked and dropped as tells (no hits, or normal here): _crucial, cabe destacar, es importante
  destacar/señalar, fundamental, en definitiva, sin duda, a nivel de, en base a, jugar un rol_ (0); the
  gerund of posteriority («…, provocando X») (0); decimal point (0); unspaced `%` (0); _usted_ (0).

## 7. Glossary

The app's own labels from `strings.ts`. When prose names this element of the app, use the label
(inflected as needed). Entries with "Never" are enforced by the `glossary` content test.

<!-- glossary:start -->

<!-- Generated from src/content/glossary.ts by `node scripts/gen-glossary.mjs`; do not edit. -->

- **Límite de absorción** (`legCap`): the absorption limit, the dashed line on the carb chart (legend, summary card). Never: `techos? de absorción` (regex, checked by the tests).
- **Necesidad** (`need`): the requirement line, what you need per hour (chart legend).
- **Absorbido** (`absorbed`): the absorbed line, what the gut actually takes in (chart legend).
- **Déficit** (`chartHelpDeficitLabel`): the deficit, hours where you absorb less than you need (chart help).
- **En el estómago** (`gutLane`): the gut lane, what sits in the stomach (chart strip).
- **Bidón** (`setupAddBottle`): bottle (gear type).
- **Flask** (`setupAddFlask`): soft flask (gear type).
- **Mochila de hidratación** (`setupAddBladder`): hydration pack / bladder (gear type).
- **Izo** (`izo`): sports drink as the content of a fill (next to water and gel).
- **Gel** (`gel`): gel, as a fill content and a mix type.
- **Azúcar** (`ratioLabelSugar`): the table-sugar mix preset.
- **Miel** (`ratioLabelHoney`): the honey mix preset.
- **Llenado** (`fill`): one filling of a bottle, a bar on the chart.
- **recargas** (`refills`): refills, the fills after the first one (recipes, timeline).
- **Paradas** (`shareStatStops`): stops, where you refill or buy food on the route.
- **Tienda** (`shopDefaultName`): the default name of a stop.
- **Mezcla** (`tabMix`): the Mix tab (drink and gel recipe settings).
- **Recetas de bidones** (`recipes`): the bottle recipes card, grams to measure per fill.
- **Sugerir un plan** (`autoplanButton`): the autoplan button.

<!-- glossary:end -->
