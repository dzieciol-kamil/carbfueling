# (b) Passages with AI tells (EN)

Real corpus paragraphs with tells planted into them; every planted part is staging, filler or
punctuation and carries no fact of its own, so removing it is the expected edit. Each passage is given as
the writer would see it (JSX). **Reference** is the corpus original with its pause dashes replaced (EN
allows none): an acceptable answer, not the only one.

## b1. Run-up, intensifiers, dash, restating closer

```tsx
<p style={articleTextStyle}>
  Let's start with the most important part. For most riders, on most rides, this doesn't need much
  thought — and that's genuinely key. If your ride is under about two to three hours and the
  conditions are normal, the sodium already in your diet, plus whatever is already in your gels or
  carb mix, is usually enough. Extra electrolyte supplementation on top of that is most often
  unnecessary. Bottom line: on shorter rides, sodium simply isn't an issue.
</p>
```

- Tells: EN-A4 / §4 ("Let's start with…"), EN-A1 (the dash), EN-A5 _genuinely_ + _key_ (two in one
  sentence), EN-A3 / §2 (the "Bottom line:" closer, which also drops the hedges), EN-A5 _simply_.
- Must keep: "For most riders, on most rides"; "under about two to three hours" (range form unchanged);
  "the conditions are normal"; "usually"; diet plus gels or carb mix; "most often".
- Facts: sodium needs little thought for most riders on most rides; under about 2-3 h in normal
  conditions, diet plus gels/mix is usually enough; extra electrolytes are most often unnecessary.
- Reference: `sodium-electrolytes-cycling.tsx:28-33`.

## b2. Staged question, dashes, curly scare quotes

```tsx
<p style={articleTextStyle}>
  The classic way to find your own number is a simple weigh-in test. Sounds complicated? It isn't.
  Weigh yourself right before a steady-effort hour and again right after — without drinking anything
  during that hour (or, if you do drink, subtract what you drank from the result). The weight you
  lost is roughly your “sweat loss” for that hour, since 1 kg of body weight lost is close to 1
  liter of fluid. Do this on a warm day and a cool day — you'll see how much the number moves.
</p>
```

- Tells: §4/§5 ("Sounds complicated? It isn't."), EN-A1 (2 pause dashes), §21 + EN-P4 (curly quotes,
  and scare quotes around a plain term).
- Must keep: "right before" / "right after"; one hour; steady effort; no drinking, with the exception in
  parentheses; "roughly"; 1 kg close to 1 liter; a warm and a cool day; "Do this" stays an instruction.
- Facts: weigh before and after a steady hour without drinking (subtract what you drink); weight lost is
  roughly sweat lost, 1 kg close to 1 l; repeat on a warm and a cool day to see the number move.
- Reference: `hydration-water-per-hour.tsx:21-27` (no dash in the original).

## b3. Tells around the app's claims

```tsx
<p style={articleTextStyle}>
  What's more, you can place a "shop stop" at each refill point on your route — a genuinely key
  feature. Carb Fueling then lets you split your whole carb supply across the stretches between
  stops, so you know exactly how much powder (your carb mix), water, and products (gels, bananas) to
  carry — or buy — along the way. No more guessing.
</p>
```

- Tells: "What's more" (connector run-up, §4), EN-A5 + §13 ("a genuinely key feature"), EN-A1 (3 pause
  dashes, one of them a pair), EN-A3 / §2 (the closer "No more guessing." restates "you know exactly").
- Must keep, the PL #151 traps in their EN form: "you can place" (an option); "lets you split" or an
  equivalent where the user splits with the app, never "Carb Fueling splits"; "your whole carb supply";
  "you know exactly" (the app's output, EN-A5 keep list); "or buy" as an alternative to carrying, never
  "and what to buy"; "shop stop" in quotes (the UI's "Add shop stop").
- Facts: app-behavior: you can add a stop at each refill point; with stops added, the app lets you split
  the carb supply across the stretches between them and see exactly what to carry or buy.
- Reference: `bottle-refill-planning.tsx:30-35`, with the dash pair as parentheses: "…to carry (or buy)
  along the way."
