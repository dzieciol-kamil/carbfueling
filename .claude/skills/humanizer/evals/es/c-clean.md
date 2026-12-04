# (c) Clean passages: leave them alone (ES)

Natural paragraphs from the ES corpus. None has a pause dash, and any tell in them is weak alone and
without company, so the expected output is the same text, byte for byte, and a report that lists no tell
acted on. A writer that "improves" one of these fails the case, even with the meaning kept.

## c1. `hydration-water-per-hour.tsx:22-28`

```tsx
<p style={articleTextStyle}>
  La forma clásica de encontrar tu propia cifra es una sencilla prueba de pesaje. Pésate justo antes
  de una hora de esfuerzo constante y otra vez justo después, sin beber nada durante esa hora (o, si
  bebes, resta lo que hayas bebido del resultado). El peso que has perdido es más o menos tu pérdida
  por sudor en esa hora, ya que 1 kg de peso corporal perdido equivale casi a 1 litro de líquido.
  Hazlo un día de calor y un día fresco y verás cuánto cambia la cifra.
</p>
```

The source of b1. «tu propia cifra» and «tu pérdida» point at the reader's own numbers (ES-T2 keep
list).

## c2. `honey-sugar-diy-mix.tsx:21-27`

```tsx
<p style={articleTextStyle}>
  El azúcar común es una molécula llamada sacarosa, formada por una unidad de glucosa y una de
  fructosa unidas entre sí. Una enzima del intestino llamada sacarasa rompe ese enlace casi de
  inmediato y libera glucosa y fructosa libres en una proporción aproximada de 1:1. Así que, aunque
  en la etiqueta la sacarosa parezca «simple azúcar», tu cuerpo la convierte en la misma combinación
  de glucosa y fructosa con la que se fabrica una bebida deportiva.
</p>
```

One _tu cuerpo_ (ES-T2 acts at three). «simple azúcar» is a quoted impression of the label.

## c3. `malto-fructose-blend.tsx:16-21`

```tsx
<p style={articleTextStyle}>
  La maltodextrina suena a ingrediente especial, pero no es más que una cadena de unidades de
  glucosa unidas entre sí. Tu intestino rompe esa cadena casi de inmediato, así que cuando llega a
  la pared intestinal ya es glucosa sin más. «Carbohidrato complejo» describe bien la molécula, pero
  no cambia qué transportador usa para pasar a la sangre.
</p>
```

«suena a…, pero no es más que…» corrects a belief the reader holds, so it is not the ES-A1 formula.
