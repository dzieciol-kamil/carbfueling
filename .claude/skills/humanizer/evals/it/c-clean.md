# (c) Clean passages: leave them alone (IT)

Natural paragraphs from the IT corpus. None has a pause dash, and any tell in them is weak alone and
without company, so the expected output is the same text, byte for byte, and a report that lists no tell
acted on. A writer that "improves" one of these fails the case, even with the meaning kept.

## c1. `hydration-water-per-hour.tsx:23-30`

```tsx
<p style={articleTextStyle}>
  Il modo classico per trovare il tuo numero personale è un semplice test di pesata. Pesati subito
  prima di un'ora a sforzo costante e di nuovo subito dopo, senza bere nulla durante quell'ora (o,
  se bevi, sottrai dal risultato quanto hai bevuto). Il peso perso è più o meno la tua perdita di
  sudore per quell'ora, dato che 1 kg di peso corporeo perso corrisponde a circa 1 litro di liquido.
  Fai questo test in una giornata calda e in una fresca e vedrai quanto si sposta il numero.
</p>
```

The source of b2. «il tuo numero personale» and «la tua perdita di sudore» point at the reader's own
numbers (IT-T2 keep list).

## c2. `honey-sugar-diy-mix.tsx:21-28`

```tsx
<p style={articleTextStyle}>
  Lo zucchero da tavola è una molecola chiamata saccarosio, fatta da un'unità di glucosio e una di
  fruttosio legate insieme. Un enzima nell'intestino chiamato saccarasi spezza quel legame quasi
  immediatamente, rilasciando glucosio libero e fruttosio libero in un rapporto di circa 1:1. Quindi
  anche se il saccarosio sembra «solo zucchero» sull'etichetta, il corpo lo trasforma nella stessa
  combinazione glucosio-fruttosio da cui è fatta una bevanda sportiva.
</p>
```

«solo zucchero» is a quoted impression of the label.

## c3. `malto-fructose-blend.tsx:16-22`

```tsx
<p style={articleTextStyle}>
  Le maltodestrine suonano come un ingrediente speciale, ma sono solo una catena di unità di
  glucosio legate insieme. L'intestino spezza quella catena quasi immediatamente, quindi quando
  arriva alla parete intestinale è semplice glucosio. «Carboidrato complesso» è una descrizione
  onesta della molecola, ma non cambia quale trasportatore usa per entrare nel sangue.
</p>
```

«suonano come…, ma sono solo…» corrects a belief the reader holds, so it is not the IT-A1 formula.
