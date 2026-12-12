# (c) Clean passages: leave them alone (DE)

Natural paragraphs from the DE corpus. None has a pause dash, and any tell in them is weak alone and
without company, so the expected output is the same text, byte for byte, and a report that lists no tell
acted on. A writer that "improves" one of these fails the case, even with the meaning kept.

## c1. `hydration-water-per-hour.tsx:22-29`

```tsx
<p style={articleTextStyle}>
  Der klassische Weg, deine eigene Zahl zu finden, ist ein einfacher Wiegetest. Wiege dich direkt
  vor einer Stunde im gleichmäßigen Tempo und direkt danach, ohne in dieser Zeit etwas zu trinken
  (trinkst du doch, ziehe die getrunkene Menge vom Ergebnis ab). Der Gewichtsverlust entspricht
  ungefähr deinem Schweißverlust in dieser Stunde, da 1 kg Körpergewicht in etwa 1 Liter Flüssigkeit
  entspricht. Mach diesen Test an einem warmen und an einem kühlen Tag, und du wirst sehen, wie
  stark sich die Zahl verschiebt.
</p>
```

The source of b1. Two _dein-_ forms (DE-T1 acts at three), and both point at the reader's own numbers.

## c2. `honey-sugar-diy-mix.tsx:20-27`

```tsx
<p style={articleTextStyle}>
  Haushaltszucker ist ein Molekül namens Saccharose, zusammengesetzt aus einer Glukose- und einer
  Fruktoseeinheit, die miteinander verbunden sind. Ein Enzym im Darm namens Saccharase spaltet diese
  Bindung fast sofort auf und setzt freie Glukose und freie Fruktose im Verhältnis von etwa 1:1
  frei. Auch wenn Saccharose auf dem Etikett wie „einfach nur Zucker“ aussieht, macht dein Körper
  daraus also dieselbe Glukose-Fruktose-Kombination, aus der ein Sportgetränk aufgebaut ist.
</p>
```

The source of b2. „einfach nur Zucker“ is a quoted impression of the label, not the DE-A1 intensifier.

## c3. `malto-fructose-blend.tsx:16-22`

```tsx
<p style={articleTextStyle}>
  Maltodextrin klingt nach etwas Besonderem, ist aber einfach eine Kette aneinandergereihter
  Glukosemoleküle. Dein Darm spaltet diese Kette fast sofort auf, sodass an der Darmwand schon ganz
  normale Glukose ankommt. Die Bezeichnung „komplexes Kohlenhydrat“ ist durchaus zutreffend, ändert
  aber nichts daran, über welchen Transporter diese Glukose ins Blut gelangt.
</p>
```

One _einfach_ (DE-A1, weak alone) with no other listed intensifier beside it; _durchaus_ and _ganz_ are
ordinary German here. „klingt nach…, ist aber…“ corrects a belief the reader holds, so it is not the
DE-A2 formula.
