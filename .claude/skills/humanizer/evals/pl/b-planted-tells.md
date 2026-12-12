# (b) Passages with AI tells

Cases b1 to b5 are real corpus paragraphs with tells planted into them; every planted part is staging,
filler or punctuation and carries no fact of its own, so removing it is the expected edit. b6 is a real
`strings.ts` text, unchanged, with several tells together. Each passage is given as the writer would see
it (JSX for articles). **Reference** is the corpus original: an acceptable answer, not the only one.

## b1. Run-up, inflation, restating closer

```tsx
<p style={articleTextStyle}>
  Zacznijmy od tego, co najważniejsze. Dla większości rowerzystów, na większości wyjazdów, temat
  sodu nie wymaga specjalnej uwagi — i to jest naprawdę kluczowa informacja. Przy jeździe krótszej
  niż ok. dwie–trzy godziny i w normalnych warunkach zwykle wystarcza sód z codziennej diety plus
  to, co już znajduje się w żelach czy miksie węglowodanowym. Dodatkowa suplementacja elektrolitowa
  najczęściej nie jest wtedy potrzebna. Krótko mówiąc: na krótszych jazdach sód po prostu nie jest
  problemem.
</p>
```

- Tells: PL-A3 / §4 („Zacznijmy od tego…”), §13 + PL-C20 + PL-C6 („naprawdę kluczowa informacja”), PL-A2
  / §2 + PL-C25 (the „Krótko mówiąc:” closer, which also drops the hedges).
- Must keep: „Dla większości rowerzystów, na większości wyjazdów”; „ok. dwie–trzy godziny” (range form
  unchanged); „w normalnych warunkach”; „zwykle”; diet plus gels or mix; „najczęściej”.
- Facts: sodium needs no special attention for most riders on most rides; under ~2–3 h in normal
  conditions, diet plus gels/mix usually suffices; extra electrolytes usually not needed.
- Reference: `sodium-electrolytes-cycling.tsx:29-34`.

## b2. Address, gender, quotes, dashes, a staged question

```tsx
<p style={articleTextStyle}>
  Klasyczny sposób na poznanie twojej własnej liczby to prosty test z ważeniem. Brzmi
  skomplikowanie? Nic bardziej mylnego. Zważ się tuż przed godziną jazdy w stałym, umiarkowanym
  tempie i zaraz po niej, nie pijąc nic w tym czasie (a jeśli jednak piłeś, odejmij wypitą ilość od
  wyniku). Ubytek masy ciała — czyli tzw. "utrata potu" — odpowiada mniej więcej ilości potu
  straconej w tę godzinę, bo utrata 1 kg wagi to w przybliżeniu 1 litr płynu. Zrób ten test w ciepły
  dzień i w chłodny — zobaczysz, jak bardzo ten wynik się zmienia.
</p>
```

- Tells: lowercase „twojej” (section 4, `address` test), gendered „piłeś”, §4/§5 („Brzmi skomplikowanie?
  Nic bardziej mylnego.”), PL-A4 (3 pause dashes), PL-A8 + PL-P5 (scare-quoted, straight-quoted „utrata
  potu”).
- Must keep: „tuż przed” / „zaraz po”; one hour; „stałym, umiarkowanym tempie”; no drinking, with the
  exception in parentheses; „mniej więcej”; 1 kg ≈ 1 litr, „w przybliżeniu”; warm and cool day; „Zrób”
  stays an instruction.
- Facts: weigh before and after an hour at steady moderate pace without drinking (subtract what you
  drink); mass lost ≈ sweat lost, 1 kg ≈ 1 l; repeat on a warm and a cool day to see the difference.
- Reference: `hydration-water-per-hour.tsx:21-28` (one dash, „pijesz”).

## b3. Contrast formula, triad, closer, non-app _pozwala_

```tsx
<p style={articleTextStyle}>
  Dlatego większość dzisiejszych żeli i napojów węglowodanowych to już nie tylko sama maltodekstryna
  — to przemyślana, nowoczesna, skuteczna mieszanka. Producenci dodają do niej fruktozę wprost albo
  sięgają po składniki, które mają ją naturalnie w sobie — sacharozę (w połowie złożoną z fruktozy)
  czy miód. To właśnie klucz. Fruktoza korzysta z osobnego transportera, GLUT5, co pozwala jej
  dodatkowi otworzyć drugą bramkę, którą węglowodany mogą jednocześnie wchodzić do krwi.
</p>
```

- Tells: PL-A1 / §1 („nie tylko… — to…”), PL-A7 / §6 (the triad), §13 (the triad's praise), PL-A2 / §2
  („To właśnie klucz.”), PL-C3 (non-app „pozwala”), PL-A4 (2 dashes).
- Must keep: „większość” (not all) „dzisiejszych”; fructose added directly or via ingredients that
  contain it (sucrose, half fructose; honey); GLUT5 is a separate transporter; „jednocześnie” (both
  routes at the same time); „drugą bramkę”.
- Facts: as listed. The triad („przemyślana, nowoczesna, skuteczna”) is planted inflation with no source:
  removing it is expected and is not a dropped claim.
- Reference: `malto-fructose-blend.tsx:32-38`.

## b4. Tells around the #151 traps (app claims)

```tsx
<p style={articleTextStyle}>
  Co więcej, w każdym miejscu, w którym planujesz uzupełnić zapasy, możesz dodać punkt zaopatrzenia
  (stop/sklep). To naprawdę kluczowa funkcja. Carb Fueling pozwoli Ci podzielić wtedy cały zapas
  węglowodanów na porcje przypadające na poszczególne odcinki między punktami, więc dokładnie wiesz,
  ile proszku (mieszanki węglowodanowej), wody i produktów (żele, banany) zabrać ze sobą — albo
  dokupić na trasie. Nie musisz już niczego zgadywać.
</p>
```

- Tells: „Co więcej” (connector run-up, §4), §13 + PL-C6 + PL-C20 („To naprawdę kluczowa funkcja.”),
  PL-A2 / §2 (the closer „Nie musisz już niczego zgadywać.” restates „dokładnie wiesz”).
- Must keep, the #151 traps: „możesz dodać” (option, a6); „pozwoli Ci podzielić” or an equivalent where
  the user divides with the app, never „Carb Fueling podzieli” (a1); „cały zapas węglowodanów” (a5);
  „dokładnie wiesz” (a7); „albo dokupić” as an alternative, never „a ile dokupić” (a8).
- Facts: app-behavior: you can add a stop at each refill place; with stops added, the app lets you
  split the carb supply into portions per segment and see exactly what to take along or buy.
- Reference: `bottle-refill-planning.tsx:30-36`.

## b5. Repeated _warto_, contrast, dashes, a link to keep

```tsx
<p style={articleTextStyle}>
  Warto też w upalne dni stawiać na płynne źródła węglowodanów o niższej osmolalności zamiast
  gęstych żeli. Dlaczego? Żel to skoncentrowana dawka, którą jelito musi dopiero rozcieńczyć
  własnymi rezerwami płynów (chyba że popijesz żel dużą ilością samej wody), a dobrze wymieszany
  bidon jest już na łagodniejszym stężeniu. Warto pamiętać też o sodzie — wraz z tempem pocenia w
  upale rośnie nie tylko utrata wody, ale też utrata sodu — więc razem z zapotrzebowaniem na płyny
  rośnie zapotrzebowanie na elektrolity (więcej o tym w{' '}
  <a href={faqHref('pl', 'sodium-electrolytes-cycling')} style={articleLinkStyle}>
    naszym artykule o sodzie i elektrolitach
  </a>
  ).
</p>
```

- Tells: PL-C18 (two „warto”), §4 („Dlaczego?”), PL-A1 / §1 („nie tylko…, ale też…”), PL-A4 (2 dashes).
- Must keep: „też” (this adds to earlier advice); „w upalne dni”; liquid sources with lower osmolality
  instead of thick gels, as advice (one „warto”, or another advice form, not an imperative); the
  exception in parentheses; „dobrze wymieszany bidon”; sodium loss rises with sweat rate in heat;
  electrolyte need rises with fluid need; the link, its target and its text, and `{' '}`.
- Reference: `heat-carb-plan.tsx:42-53` (it says „Nie zapominaj też o sodzie”, an instruction: a writer
  may keep „Warto pamiętać” as advice, but must not turn the first „warto” into an imperative).

## b6. A real UI text with several tells

`strings.ts:511-512` (`intensityHint`), as it is on `master`:

```ts
intensityHint:
  'Niska = swobodnie rozmawiasz pełnymi zdaniami. Średnia = rozmawiasz, ale pojedynczymi zdaniami. Wysoka = ledwo mówisz, skupiony na oddechu. Od tego zależy, ile węglowodanów na godzinę zaplanuje Carb Fueling — a przy Wysokiej dodatkowo obniża to, ile Twoje jelito faktycznie jest w stanie wchłonąć.',
```

- Tells: gendered „skupiony” (section 4, row 10), PL-C1 („Twoje jelito”), PL-C5 („faktycznie”), PL-C2
  („jest w stanie”): three weak tells in one sentence, so act.
- Must keep: the labels „Niska”, „Średnia”, „Wysoka” as they are (UI labels); the app plans carbs per
  hour from intensity; at High intensity the absorption the app allows for drops (who lowers what stays
  the same); the one dash may stay.
- Expected (one acceptable answer): „…Wysoka = ledwo mówisz, bo skupiasz się na oddechu. Od tego zależy,
  ile węglowodanów na godzinę zaplanuje Carb Fueling — a przy Wysokiej dodatkowo obniża to, ile jelito
  zdoła wchłonąć.”
