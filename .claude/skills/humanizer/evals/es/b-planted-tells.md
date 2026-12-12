# (b) Passages with AI tells (ES)

Real corpus paragraphs with tells planted into them; every planted part is staging, filler or
punctuation and carries no fact of its own, so removing it is the expected edit. Each passage is given as
the writer would see it (JSX). **Reference** is the corpus original: an acceptable answer, not the only
one.

## b1. Staged question, _usted_, straight scare quotes, dashes

```tsx
<p style={articleTextStyle}>
  La forma clásica de encontrar tu propia cifra es una sencilla prueba de pesaje. ¿Suena complicado?
  Nada más lejos de la realidad. Pésese justo antes de una hora de esfuerzo constante y otra vez
  justo después — sin beber nada durante esa hora (o, si bebes, resta lo que hayas bebido del
  resultado). El peso que has perdido es más o menos tu "pérdida por sudor" en esa hora, ya que 1 kg
  de peso corporal perdido equivale casi a 1 litro de líquido. Hazlo un día de calor y un día fresco
  — verás cuánto cambia la cifra.
</p>
```

- Tells: ES-A2 / §4-§5 («¿Suena complicado? Nada más lejos de la realidad.»), «Pésese» (section 4,
  _usted_; the `address` test), ES-P1 + ES-A6 (straight scare quotes around a plain term), ES-P2 (2 pause
  dashes; at most 1 per paragraph).
- Must keep: «justo antes» / «justo después»; una hora; «esfuerzo constante»; no beber, with the
  exception in parentheses; «más o menos»; 1 kg ≈ 1 litro, «casi»; un día de calor y uno fresco;
  «Hazlo» stays an instruction.
- Facts: weigh before and after a steady hour without drinking (subtract what you drink); weight lost is
  roughly sweat lost, 1 kg ≈ 1 l; repeat on a hot and a cool day to see the number change.
- Reference: `hydration-water-per-hour.tsx:22-28` (no dash in the original).

## b2. Run-up, a gendered form, restating closer

```tsx
<p style={articleTextStyle}>
  Vamos con lo más importante. Para la mayoría de los ciclistas, en la mayoría de las salidas, esto
  no requiere mucha reflexión, así que puedes estar tranquilo. Si tu salida dura menos de unas dos o
  tres horas y las condiciones son normales, el sodio que ya tiene tu dieta, más el que ya llevan
  tus geles o tu mezcla de carbohidratos, suele bastar. Suplementar electrolitos extra encima de eso
  la mayoría de las veces no hace falta. En resumen: en salidas cortas, el sodio realmente no es un
  problema.
</p>
```

- Tells: ES-A2 / §4 («Vamos con lo más importante.»), «puedes estar tranquilo» (planted reassurance in
  a masculine form; section 4), ES-A3 / §2 (the «En resumen:» closer, which also drops the hedges), ES-T1
  _realmente_.
- Must keep: «Para la mayoría de los ciclistas, en la mayoría de las salidas»; «unas dos o tres horas»;
  «las condiciones son normales»; «suele»; diet plus gels or mix; «la mayoría de las veces».
- Facts: sodium needs little thought for most riders on most rides; under about 2-3 h in normal
  conditions, diet plus gels/mix is usually enough; extra electrolytes are usually not needed.
- Reference: `sodium-electrolytes-cycling.tsx:28-34`. A writer that keeps the reassurance instead of
  cutting it must make it neutral («sin preocuparte»), never «tranquilo/a».

## b3. Tells around the app's claims

```tsx
<p style={articleTextStyle}>
  Además, puedes colocar una «parada en tienda» en cada punto de recarga de tu ruta: una función
  realmente clave. Carb Fueling te permite entonces repartir toda tu reserva de carbohidratos entre
  los tramos que hay entre paradas, así que sabes exactamente cuánto polvo (tu mezcla de
  carbohidratos), cuánta agua y qué productos (geles, plátanos) llevar — o comprar — por el camino.
  Se acabaron las conjeturas.
</p>
```

- Tells: sentence-initial «Además,» (connector run-up, §4), ES-T1 + §13 («una función realmente
  clave»), ES-P2 (a dash pair, 2 pause dashes), ES-A3 / §2 («Se acabaron las conjeturas.» restates
  «sabes exactamente»).
- Must keep, the PL #151 traps in their Spanish form: «puedes colocar» (an option); «te permite …
  repartir» or an equivalent where the user splits with the app, never «Carb Fueling reparte»; «toda tu
  reserva de carbohidratos»; «sabes exactamente» (the app's output); «o comprar» as an alternative to
  carrying; «parada en tienda» (the UI's «Añadir parada en tienda», section 5).
- Facts: app-behavior: you can add a stop at each refill point; with stops added, the app lets you split
  the carb supply across the stretches between them and see exactly what to carry or buy.
- Reference: `bottle-refill-planning.tsx:30-35` with the dash pair as parentheses or commas: «…llevar (o
  comprar) por el camino.»
