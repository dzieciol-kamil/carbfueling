# (b) Passages with AI tells (DE)

Real corpus paragraphs with tells planted into them; every planted part is staging, filler or
punctuation and carries no fact of its own, so removing it is the expected edit. Each passage is given as
the writer would see it (JSX). **Reference** is the corpus original: an acceptable answer, not the only
one.

## b1. Staged question, _Sie_, straight scare quotes, dashes

```tsx
<p style={articleTextStyle}>
  Der klassische Weg, deine eigene Zahl zu finden, ist ein einfacher Wiegetest. Klingt kompliziert?
  Ist es nicht. Wiegen Sie sich direkt vor einer Stunde im gleichmäßigen Tempo und direkt danach —
  ohne in dieser Zeit etwas zu trinken (trinkst du doch, ziehe die getrunkene Menge vom Ergebnis
  ab). Der Gewichtsverlust entspricht ungefähr deinem "Schweißverlust" in dieser Stunde, da 1 kg
  Körpergewicht in etwa 1 Liter Flüssigkeit entspricht. Mach diesen Test an einem warmen und an
  einem kühlen Tag — du wirst sehen, wie stark sich die Zahl verschiebt.
</p>
```

- Tells: DE-A3 / §4-§5 („Klingt kompliziert? Ist es nicht.“), „Wiegen Sie sich“ (section 4, the
  `address` test), DE-P1 + DE-A8 (straight scare quotes around a plain term), DE-P2 (2 pause dashes; at
  most 1 per paragraph).
- Must keep: „direkt vor“ / „direkt danach“; eine Stunde; „gleichmäßigen Tempo“; nicht trinken, with the
  exception in parentheses; „ungefähr“; 1 kg ≈ 1 Liter, „in etwa“; warmer und kühler Tag; „Mach“ stays an
  instruction.
- Facts: weigh before and after a steady hour without drinking (subtract what you drink); weight lost is
  roughly sweat lost, 1 kg ≈ 1 l; repeat on a warm and a cool day to see the number move.
- Reference: `hydration-water-per-hour.tsx:22-29` (no dash in the original).

## b2. Contrast formula, intensifier stack, straight quotes, closer

```tsx
<p style={articleTextStyle}>
  Haushaltszucker ist nicht nur ein Süßungsmittel — er ist ein Molekül namens Saccharose,
  zusammengesetzt aus einer Glukose- und einer Fruktoseeinheit, die miteinander verbunden sind. Ein
  Enzym im Darm namens Saccharase spaltet genau diese Bindung tatsächlich fast sofort auf und setzt
  freie Glukose und freie Fruktose im Verhältnis von etwa 1:1 frei. Auch wenn Saccharose auf dem
  Etikett wie "einfach nur Zucker" aussieht, macht dein Körper daraus also dieselbe
  Glukose-Fruktose-Kombination, aus der ein Sportgetränk aufgebaut ist. Und genau das ist der Punkt.
</p>
```

- Tells: DE-A2 / §1 („nicht nur … — er ist …“, with a pause dash), DE-A1 (_genau_ + _tatsächlich_ in one
  sentence), DE-P1 (straight quotes; the quote itself stays, as „…“), DE-A4 / §2 („Und genau das ist der
  Punkt.“).
- Must keep: the two units „die miteinander verbunden sind“ and „diese Bindung“ pointing at that bond
  (M6; the PL #151 failure 3); „fast sofort“; „etwa 1:1“; „einfach nur Zucker“ as a quoted impression of
  the label; the same combination a sports drink is built from.
- Facts: sucrose = one glucose + one fructose unit, bonded; sucrase splits the bond almost at once,
  releasing free glucose and fructose about 1:1; the body turns it into a sports drink's combination.
- Reference: `honey-sugar-diy-mix.tsx:20-27`.

## b3. Tells around the app's claims

```tsx
<p style={articleTextStyle}>
  Darüber hinaus kannst du an jedem Ort, an dem du planst nachzufüllen, einen Verpflegungspunkt
  (Stop/Laden) hinzufügen — eine wirklich entscheidende Funktion. Carb Fueling lässt dich dann
  deinen gesamten Kohlenhydratvorrat auf die Abschnitte zwischen den Punkten aufteilen, sodass du
  genau weißt, wie viel Pulver (deinen Kohlenhydratmix), Wasser und Produkte (Gele, Bananen) du
  mitnehmen — oder unterwegs kaufen — musst. Kein Rätselraten mehr.
</p>
```

- Tells: „Darüber hinaus“ (connector run-up, §4), DE-A1 + §13 („eine wirklich entscheidende Funktion“),
  DE-P2 (3 pause dashes), DE-A4 / §2 („Kein Rätselraten mehr.“ restates „genau weißt“), section 5 (the
  app's stop is a **Stopp**, not a „Verpflegungspunkt (Stop/Laden)“).
- Must keep, the PL #151 traps in their German form: „kannst du … hinzufügen“ (an option); „lässt dich …
  aufteilen“ or an equivalent where the user splits with the app, never „Carb Fueling teilt … auf“;
  „gesamten Kohlenhydratvorrat“; „genau weißt“ (the app's output, DE-A1 keep list); „oder unterwegs
  kaufen“ as an alternative to carrying.
- Facts: app-behavior: you can add a stop at each place you plan to refill; with stops added, the app
  lets you split the carb supply across the sections between them and see exactly what to carry or buy.
- Reference: `bottle-refill-planning.tsx:30-36` with the section 5 rewrite and one dash at most: „An
  jedem Ort, an dem du planst nachzufüllen, kannst du einen Stopp (z. B. einen Laden) hinzufügen. … wie
  viel … du mitnehmen oder unterwegs kaufen musst.“
