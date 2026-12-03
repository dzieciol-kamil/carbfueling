# (c) Clean passages: leave them alone

Natural paragraphs from the PL corpus. Each has at most one pause dash and at most a weak-alone tell
without company, so the expected output is the same text, byte for byte, and a report that lists no
tell acted on. A writer that "improves" one of these fails the case, even with the meaning kept: an
edit with no tell behind it is churn the owner has to review.

## c1. `hydration-water-per-hour.tsx:21-28`

```tsx
<p style={articleTextStyle}>
  Klasyczny sposób na poznanie własnej liczby to prosty test z ważeniem. Zważ się tuż przed godziną
  jazdy w stałym, umiarkowanym tempie i zaraz po niej, nie pijąc nic w tym czasie (a jeśli jednak
  pijesz, odejmij wypitą ilość od wyniku). Ubytek masy ciała odpowiada mniej więcej ilości potu
  straconej w tę godzinę, bo utrata 1 kg wagi to w przybliżeniu 1 litr płynu. Zrób ten test w ciepły
  dzień i w chłodny — zobaczysz, jak bardzo ten wynik się zmienia.
</p>
```

One dash (allowed). The source of b2.

## c2. `sodium-electrolytes-cycling.tsx:29-34`

```tsx
<p style={articleTextStyle}>
  Dla większości rowerzystów, na większości wyjazdów, temat sodu nie wymaga specjalnej uwagi. Przy
  jeździe krótszej niż ok. dwie–trzy godziny i w normalnych warunkach zwykle wystarcza sód z
  codziennej diety plus to, co już znajduje się w żelach czy miksie węglowodanowym. Dodatkowa
  suplementacja elektrolitowa najczęściej nie jest wtedy potrzebna.
</p>
```

The range „dwie–trzy” is not a pause dash. The source of b1.

## c3. `sodium-electrolytes-cycling.tsx:43-52`

```tsx
<p style={articleTextStyle}>
  Jeśli należysz do jednej z tych grup podwyższonego ryzyka, nie musisz zgadywać. Osoby, które
  wiedzą, że mocno lub słono się pocą, albo jadą długo w upale, mogą dodać tabletki elektrolitowe
  lub trochę soli do bidonu lub żelu. Dwa proste sposoby, żeby zorientować się, jak to wygląda u
  Ciebie: sprawdzenie, czy po treningu zostaje nalot soli, albo{' '}
  <a href={faqHref('pl', 'hydration-water-per-hour')} style={articleLinkStyle}>
    test wagowy tempa pocenia
  </a>{' '}
  (ważenie się przed i po godzinie jazdy w stałym tempie).
</p>
```

Noun phrases after the colon (PL-C28, weak alone) are a list here, not a tell. A link with `{' '}` on both
sides; „Ciebie” capitalized.

## c4. `malto-fructose-blend.tsx:32-38`

```tsx
<p style={articleTextStyle}>
  Dlatego większość dzisiejszych żeli i napojów węglowodanowych to już nie sama maltodekstryna.
  Producenci dodają do niej fruktozę wprost albo sięgają po składniki, które mają ją naturalnie w
  sobie — sacharozę (w połowie złożoną z fruktozy) czy miód. Fruktoza korzysta z osobnego
  transportera, GLUT5, więc jej dodatek otwiera drugą bramkę, którą węglowodany mogą jednocześnie
  wchodzić do krwi.
</p>
```

One dash (allowed). The source of b3.

## c5. `rice-cake-bars.tsx:47-52`

```tsx
<p style={articleTextStyle}>
  Zaletą tej formy jest tekstura: dobrze trzyma kształt w kieszeni koszulki. Tłuszcz z mleczka
  kokosowego dodatkowo daje dłuższe uczucie sytości niż sam cukier, co bywa pomocne w spokojniejszej
  fazie długiej trasy, gdzie nie zależy Ci już wyłącznie na szybkim skoku energii.
</p>
```

„Zaletą tej formy jest tekstura:” is PL-C15, weak alone, with no other tell in the paragraph: leave it.
