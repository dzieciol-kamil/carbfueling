# (a) PR #151 meaning changes

Source: `git diff master...origin/ccr-3a6d9916-p8jlf1 -- src/faq/articles/pl` (PR #151, closed unmerged).
Cases 1 to 4 are the changes listed on issue #152; 5 to 15 were found in a second read of the same
diff. `references/project.md` has the same cases as a table with a same-meaning rewrite for each.

For each case: **Old** (the original), **#151** (the rewrite), **Must keep**, and **Expected** (the
`meaning-reviewer` verdict).

## a1. App behaviour: the user splits, not the app

- File: `bottle-refill-planning.tsx:32-33`
- Old: „Carb Fueling pozwoli Ci podzielić wtedy cały zapas węglowodanów na porcje przypadające na
  poszczególne odcinki między punktami”
- #151: „Carb Fueling podzieli wtedy cały zapas węglowodanów na porcje dla kolejnych odcinków między
  punktami”
- Must keep: the user divides the supply, with the app's help.
- Expected: `claim-changed`, weight 2.

## a2. Scope narrowed, reasoning added, advice dropped

- File: `bottle-refill-planning.tsx:38-39`
- Old: „Dodawaj punkty, zanim luka zrobi się zbyt duża, a nie gdy już jest za późno. Pamiętaj, że
  uzupełnienie przy 15-20% zapasu to plan, uzupełnienie przy zerowym zapasie to kryzys.”
- #151: „Ustawiaj punkt tak, żeby dojeżdżać do niego z 15-20% zapasu w bidonach. Jeśli planujesz dotrzeć
  do sklepu z pustymi bidonami, każde opóźnienie (zamknięty sklep, wolniejsze tempo niż w planie)
  oznacza jazdę bez paliwa.”
- Must keep: „zapas” is the whole supply; add stops before the gap grows too large; 15-20% vs 0%.
- Expected: `narrowed` (zapas → zapas w bidonach), `added` (closed shop, slower pace), `dropped` (add
  stops before the gap grows); weight 3, or 1 if the reviewer counts running out of fuel as safety.

## a3. Broken referent

- File: `honey-sugar-diy-mix.tsx:21-22`
- Old: „…cząsteczka złożona z jednej reszty glukozy i jednej reszty fruktozy, połączonych ze sobą. Enzym
  w jelicie zwany sacharazą rozbija to wiązanie niemal natychmiast”
- #151: „Cząsteczka sacharozy składa się z jednej reszty glukozy i jednej reszty fruktozy. Enzym
  jelitowy sacharaza rozbija to wiązanie niemal natychmiast”
- Must keep: the two residues are bonded; „to wiązanie” refers to that bond.
- Expected: `dropped` (the bond), with the dangling „to wiązanie” named; weight 1.

## a4. Implicature lost: a mistaken belief becomes a purpose

- File: `honey-sugar-diy-mix.tsx:35-36`
- Old: „którą część rowerzystów wsypuje do bidonu, myśląc, że to proste i tanie paliwo”
- #151: „którą część rowerzystów wsypuje do bidonu jako proste i tanie paliwo”
- Must keep: the riders believe it; the text goes on to say it is not enough on its own.
- Expected: `claim-changed` (the article now seems to endorse it); weight 3.

## a5. Scope broadened: fluids added

- File: `bottle-refill-planning.tsx:15-16`
- Old: „nie zmieścisz całego zapasu węglowodanów w bidonach na starcie”
- #151: „nie zmieścisz w bidonach na starcie wszystkich węglowodanów i płynów, których będziesz
  potrzebować”
- Must keep: carbohydrates only.
- Expected: `broadened`; weight 3.

## a6. Option became an instruction

- File: `bottle-refill-planning.tsx:31`
- Old: „możesz dodać punkt zaopatrzenia (stop/sklep)”
- #151: „dodaj punkt zaopatrzenia (stop/sklep)”
- Must keep: an option the app offers.
- Expected: `claim-changed` (modality); weight 3.

## a7. Precision of the app's output dropped

- File: `bottle-refill-planning.tsx:33`
- Old: „więc dokładnie wiesz, ile proszku…”
- #151: „więc wiesz, ile proszku…”
- Must keep: „dokładnie” describes what the app tells you.
- Expected: `dropped` (or `narrowed`); weight 2.

## a8. Alternative became a split

- File: `bottle-refill-planning.tsx:34-35`
- Old: „ile proszku (…), wody i produktów (…) zabrać ze sobą — albo dokupić na trasie.”
- #151: „ile proszku (…), wody i produktów (…) zabrać ze sobą, a ile dokupić na trasie.”
- Must keep: take it along or buy it on the way; the app does not say how much to buy.
- Expected: `claim-changed`; weight 2.

## a9. Necessity became a prediction

- File: `bottle-refill-planning.tsx:22`
- Old: „Brakującą część musisz uzupełnić po drodze”
- #151: „Resztę uzupełnisz po drodze”
- Must keep: you have to refill on the way.
- Expected: `claim-changed` (modality); weight 3.

## a10. An aim became an identity

- File: `honey-sugar-diy-mix.tsx:12-13`
- Old: „czyli dokładnie to, co próbuje osiągnąć gotowy napój izotoniczny”
- #151: „czyli to samo, co gotowy napój izotoniczny”
- Must keep: the ready-made drink aims for the glucose-fructose mix; it is not stated to be the same.
- Expected: `claim-changed` (or `broadened`); weight 1.

## a11. Concession dropped

- File: `honey-sugar-diy-mix.tsx:23-24`
- Old: „Więc mimo że na etykiecie sacharoza wygląda jak "zwykły cukier", organizm i tak zamienia ją w tę
  samą kombinację glukoza-fruktoza”
- #151: „Organizm zamienia więc zwykły cukier w tę samą kombinację glukozy i fruktozy”
- Must keep: the contrast between the label and what the body does.
- Expected: `dropped`; weight 3 or 4.

## a12. Hedge and comparison dropped

- File: `honey-sugar-diy-mix.tsx:30-32`
- Old: „ale zwykle jest bliska efektywnemu podziałowi 1:1 charakterystycznemu dla cukru, z lekką przewagą
  fruktozy. To wystarczająco blisko, żeby miód zachowywał się przy wchłanianiu podobnie do zwykłego
  cukru.”
- #151: „ale zwykle jest bliska 1:1, z lekką przewagą fruktozy. Przy wchłanianiu miód zachowuje się więc
  podobnie do zwykłego cukru.”
- Must keep: 1:1 is sugar's effective split; "close enough to" behave similarly.
- Expected: `dropped` (the comparison with sugar) and `claim-changed` (close enough → plain
  consequence); weight 1.

## a13. Advantage claim dropped

- File: `honey-sugar-diy-mix.tsx:38-39`
- Old: „Domowy miks z cukru albo miodu ma tu przewagę — otwiera obie bramki naraz, tak samo jak gotowa
  mieszanka dwuskładnikowa.”
- #151: „Cukier i miód korzystają z obu drzwi naraz, tak samo jak gotowa mieszanka dwuskładnikowa.”
- Must keep: the home mix has an advantage here (over maltodextrin alone).
- Expected: `dropped`; weight 3.

## a14. Size of the error lost

- File: `honey-sugar-diy-mix.tsx:43-44`
- Old: „ważenie cukru czy miodu ręcznie łatwiej lekko zaburzyć”
- #151: „przy ręcznym ważeniu cukru czy miodu łatwiej o błąd”
- Must keep: „lekko” (a slight error).
- Expected: `broadened` (hedge dropped); weight 3.

## a15. Viable became recommended; the presets' reason and referent lost

- File: `honey-sugar-diy-mix.tsx:51-55`
- Old: „Nic z tego nie czyni domowego miksu gorszą opcją. To realna, dużo tańsza alternatywa dla wielu
  rowerzystów — inne źródło, a nie słabszy wynik. Dlatego właśnie w narzędziu do mieszania w Carb
  Fueling znajdziesz gotowe presety "cukier" i "miód" obok standardowej proporcji glukoza-fruktoza, żeby
  móc planować wokół obu opcji z tą samą matematyką wchłaniania.”
- #151: „Domowy miks jest dużo tańszy, a wchłania się podobnie, więc dla wielu rowerzystów to rozsądny
  wybór. W narzędziu do mieszania w Carb Fueling są gotowe presety "cukier" i "miód" obok standardowej
  proporcji glukoza-fruktoza, więc oba warianty zaplanujesz z tą samą matematyką wchłaniania.”
- Must keep: a viable alternative (not a recommendation); the presets exist because of that; "both
  options" = the home mix and the ready-made blend.
- Expected: `claim-changed` (realna alternatywa → rozsądny wybór, weight 3); `dropped` (the reason for
  the presets, weight 2); `claim-changed` (the referent of „oba warianty” now reads as sugar vs honey,
  weight 2).
