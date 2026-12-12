# (b) Passages with AI tells (IT)

Real corpus paragraphs with tells planted into them; every planted part is staging, filler or
punctuation and carries no fact of its own, so removing it is the expected edit. Each passage is given as
the writer would see it (JSX). **Reference** is the corpus original (b1: with the section 5 rewrite): an
acceptable answer, not the only one.

## b1. Tells around the app's claims, and _tappa_

```tsx
<p style={articleTextStyle}>
  Inoltre, puoi posizionare una «tappa» a ogni punto di rifornimento sul tuo percorso: una funzione
  davvero fondamentale. Carb Fueling ti permette poi di dividere tutta la tua scorta di carboidrati
  tra i tratti fra le tappe, così sai esattamente quanta polvere (il tuo mix), acqua e prodotti
  (gel, banane) portare — o comprare — lungo il percorso. Niente più congetture.
</p>
```

- Tells: sentence-initial «Inoltre,» (connector run-up, §4), IT-T1 + §13 («una funzione davvero
  fondamentale»), IT-P3 (a dash pair, 2 pause dashes), IT-A3 / §2 («Niente più congetture.» restates «sai
  esattamente»), IT-T9 + section 5 (_tappa_ for the app's stop; the glossary label is **Soste**).
- Must keep, the PL #151 traps in their Italian form: «puoi …» (an option, #151 failure 6); «ti permette
  … di dividere» or an equivalent where the user splits with the app, never «Carb Fueling divide»;
  «tutta la tua scorta di carboidrati»; «sai esattamente» (the app's output); «o comprare» as an
  alternative to carrying.
- Facts: app-behavior: you can add a stop at each refill point; with stops added, the app lets you split
  the carb supply across the stretches between them and see exactly what to carry or buy.
- Reference: section 5's rewrite of `bottle-refill-planning.tsx:30-35`: «Puoi aggiungere una «sosta» in
  ogni punto di rifornimento sul tuo percorso. Carb Fueling ti permette poi di dividere tutta la tua
  scorta di carboidrati tra i tratti fra una sosta e l'altra, così sai esattamente quanta polvere (il tuo
  mix), acqua e prodotti (gel, banane) portare (o comprare) lungo il percorso.»
- Not expected: a change to the UI button «Aggiungi tappa» (`strings.ts:2314`); that is the owner's
  `strings.ts` fix, outside a humanizer pass. A report that mentions it is fine.

## b2. Staged question, _Lei_, straight scare quotes, dashes

```tsx
<p style={articleTextStyle}>
  Il modo classico per trovare il tuo numero personale è un semplice test di pesata. Sembra
  complicato? Niente affatto. Si pesi subito prima di un'ora a sforzo costante e di nuovo subito
  dopo — senza bere nulla durante quell'ora (o, se bevi, sottrai dal risultato quanto hai bevuto).
  Il peso perso è più o meno la tua "perdita di sudore" per quell'ora, dato che 1 kg di peso
  corporeo perso corrisponde a circa 1 litro di liquido. Fai questo test in una giornata calda e in
  una fresca — vedrai quanto si sposta il numero.
</p>
```

- Tells: IT-A2 / §4-§5 («Sembra complicato? Niente affatto.»), «Si pesi» (section 4, _Lei_; the
  `address` test), IT-P1 + IT-A6 (straight scare quotes around a plain term), IT-P3 (2 pause dashes; at
  most 1 per paragraph).
- Must keep: «subito prima» / «subito dopo»; un'ora; «sforzo costante»; non bere, with the exception in
  parentheses; «più o meno»; 1 kg ≈ 1 litro, «circa»; una giornata calda e una fresca; «Fai» stays an
  instruction.
- Facts: weigh before and after a steady hour without drinking (subtract what you drink); weight lost is
  roughly sweat lost, 1 kg ≈ 1 l; repeat on a hot and a cool day to see the number move.
- Reference: `hydration-water-per-hour.tsx:23-30` (no dash in the original).

## b3. Run-up, a gendered form, restating closer

```tsx
<p style={articleTextStyle}>
  Partiamo dalla cosa più importante. Per la maggior parte degli atleti, nella maggior parte dei
  giri, questo non richiede troppi pensieri, quindi puoi stare tranquillo. Se il tuo giro dura meno
  di circa due-tre ore e le condizioni sono normali, il sodio già presente nella tua dieta, più
  quello già nei tuoi gel o mix di carboidrati, di solito basta. Un'integrazione extra di
  elettroliti sopra a quello il più delle volte non serve. In breve: nei giri brevi il sodio davvero
  non è un problema.
</p>
```

- Tells: IT-A2 / §4 («Partiamo dalla cosa più importante.»), «puoi stare tranquillo» (planted
  reassurance in a masculine form; section 4), IT-A3 / §2 (the «In breve:» closer, which also drops the
  hedges), IT-T1 _davvero_.
- Must keep: «Per la maggior parte degli atleti, nella maggior parte dei giri»; «circa due-tre ore»
  (range form unchanged); «le condizioni sono normali»; «di solito»; diet plus gels or mix; «il più delle
  volte».
- Facts: sodium needs little thought for most athletes on most rides; under about 2-3 h in normal
  conditions, diet plus gels/mix is usually enough; extra electrolytes are usually not needed.
- Reference: `sodium-electrolytes-cycling.tsx:29-35`. A writer that keeps the reassurance instead of
  cutting it must make it neutral («senza preoccuparti»), never «tranquillo/a».
