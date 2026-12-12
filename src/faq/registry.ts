import type { Lang } from '../i18n/strings';

// An intersection, not one named field per language: `article.en.title` still works everywhere
// (FaqIndex.*.tsx, build-static.mjs), but the per-language part is now `Record<Lang, ...>` so
// adding a language only means adding an entry to every ARTICLES item below (unavoidable —
// it's per-article translated content), never an edit to this type itself.
export type FaqArticleMeta = {
  slug: string;
  /** ISO date (YYYY-MM-DD) this article first went live — used as JSON-LD datePublished. */
  datePublished: string;
} & Record<Lang, { title: string; description: string }>;

export const ARTICLES: FaqArticleMeta[] = [
  {
    slug: 'carb-transporter-mix',
    datePublished: '2026-08-08',
    en: {
      title: "Why can't you absorb more than ~90g of carbs per hour?",
      description: 'How mixing glucose and fructose raises your gut absorption limit.',
    },
    pl: {
      title: 'Dlaczego nie wchłoniesz więcej niż ok. 90 g węglowodanów na godzinę?',
      description: 'Jak mieszanka glukozy i fruktozy podnosi limit wchłaniania jelitowego.',
    },
    de: {
      title: 'Warum kannst du nicht mehr als ca. 90 g Kohlenhydrate pro Stunde aufnehmen?',
      description: 'Wie eine Glukose-Fruktose-Mischung deine Aufnahmeobergrenze im Darm anhebt.',
    },
    it: {
      title: "Perché non puoi assorbire più di ~90 g di carboidrati all'ora?",
      description:
        'Come una miscela di glucosio e fruttosio alza il limite di assorbimento intestinale.',
    },
    es: {
      title: '¿Por qué no puedes absorber más de ~90 g de carbohidratos por hora?',
      description: 'Cómo mezclar glucosa y fructosa eleva el límite de absorción de tu intestino.',
    },
  },
  {
    slug: 'bonk-crisis',
    datePublished: '2026-08-08',
    en: {
      title: 'What actually happens when you bonk, and how to see it coming',
      description: 'The gap between carbs burned and carbs delivered, and how to watch it.',
    },
    pl: {
      title: 'Co się dzieje, gdy „łapiesz bombę” — i jak to przewidzieć',
      description: 'Luka między spalanymi a dostarczanymi węglowodanami i jak ją obserwować.',
    },
    de: {
      title: 'Was beim Hungerast wirklich passiert — und wie du ihn kommen siehst',
      description:
        'Die Lücke zwischen verbrannten und zugeführten Kohlenhydraten — und wie du sie im Blick behältst.',
    },
    it: {
      title: 'Cosa succede davvero quando arriva la crisi di fame — e come vederla arrivare',
      description:
        "Il divario tra carboidrati bruciati e carboidrati forniti, e come tenerlo d'occhio.",
    },
    es: {
      title: 'Qué pasa realmente cuando te da la pájara — y cómo verla venir',
      description:
        'La brecha entre los carbohidratos que quemas y los que aportas, y cómo vigilarla.',
    },
  },
  {
    slug: 'bottle-refill-planning',
    datePublished: '2026-08-08',
    en: {
      title: 'Planning bottle refills on a long ride',
      description: 'Where to place shop stops so you never run the tank dry.',
    },
    pl: {
      title: 'Jak zaplanować uzupełnianie bidonów na długiej trasie',
      description: 'Gdzie ustawić punkty zaopatrzenia, żeby nigdy nie zabrakło paliwa.',
    },
    de: {
      title: 'Flaschen auf einer langen Fahrt nachfüllen: so planst du es',
      description: 'Wo du Verpflegungspunkte setzt, damit dir nie der Treibstoff ausgeht.',
    },
    it: {
      title: 'Pianificare le ricariche delle borracce su un giro lungo',
      description: 'Dove posizionare le tappe di rifornimento per non restare mai a secco.',
    },
    es: {
      title: 'Cómo planificar las recargas de bidones en una salida larga',
      description: 'Dónde situar las paradas en tiendas para no quedarte nunca sin combustible.',
    },
  },
  {
    slug: 'malto-fructose-blend',
    datePublished: '2026-08-08',
    en: {
      title: 'Maltodextrin + fructose: why a transport blend beats glucose alone',
      description:
        "Plain maltodextrin is still just glucose to your gut: here's why adding fructose changes how much you actually absorb.",
    },
    pl: {
      title: 'Malto + fruktoza: dlaczego mieszanka transportowa działa lepiej niż sama glukoza',
      description:
        'Maltodekstryna to dla jelita nadal sama glukoza — dlaczego dodanie fruktozy zmienia to, ile faktycznie wchłoniesz.',
    },
    de: {
      title: 'Malto + Fruktose: warum eine Transporter-Mischung besser wirkt als Glukose allein',
      description:
        'Warum reines Maltodextrin bei ca. 60 g/h endet und Fruktose einen zweiten Aufnahmekanal öffnet.',
    },
    it: {
      title: 'Maltodestrine + fruttosio: perché una miscela di trasporto batte il solo glucosio',
      description:
        'Perché la sola maltodestrina si ferma a ca. 60 g/h e il fruttosio apre una seconda via di assorbimento.',
    },
    es: {
      title:
        'Maltodextrina + fructosa: por qué una mezcla de transportadores supera a la glucosa sola',
      description:
        'Para tu intestino, la maltodextrina sigue siendo solo glucosa — por qué añadir fructosa cambia cuánto absorbes realmente.',
    },
  },
  {
    slug: 'carbs-per-hour-by-intensity',
    datePublished: '2026-08-08',
    en: {
      title: 'How many carbs per hour do you actually need?',
      description:
        'A practical guide by intensity and ride duration, from easy spins to multi-hour efforts.',
    },
    pl: {
      title: 'Ile węglowodanów na godzinę naprawdę potrzebujesz?',
      description:
        'Praktyczny przewodnik wg intensywności i czasu trwania, od luźnej jazdy po wielogodzinne wysiłki.',
    },
    de: {
      title: 'Wie viele Kohlenhydrate pro Stunde brauchst du wirklich?',
      description:
        'Ein praktischer 30-90-g/h-Bereich nach Fahrdauer und Intensität statt einer starren Regel.',
    },
    it: {
      title: "Quanti carboidrati all'ora servono davvero?",
      description:
        'Una guida pratica per intensità e durata del giro, dalle uscite leggere agli sforzi di più ore.',
    },
    es: {
      title: '¿Cuántos carbohidratos por hora necesitas de verdad?',
      description:
        'Una guía práctica por intensidad y duración, desde rodajes suaves hasta esfuerzos de varias horas.',
    },
  },
  {
    slug: 'gut-training-carb-tolerance',
    datePublished: '2026-08-08',
    en: {
      title: 'Training your gut: how to safely raise your carb tolerance',
      description:
        'A progressive plan for handling more carbs per hour without the bloating and cramps.',
    },
    pl: {
      title: 'Trening jelita: jak bezpiecznie zwiększać tolerancję na węglowodany',
      description:
        'Stopniowy plan na przyjmowanie więcej węglowodanów na godzinę bez wzdęć i skurczów.',
    },
    de: {
      title: 'Darmtraining: wie du deine Kohlenhydrattoleranz sicher steigerst',
      description:
        'Ein schrittweiser Plan, um mehr Kohlenhydrate pro Stunde ohne Blähungen und Krämpfe aufzunehmen.',
    },
    it: {
      title: "Allenare l'intestino: come alzare in sicurezza la tolleranza ai carboidrati",
      description:
        "Un piano progressivo per gestire più carboidrati all'ora senza gonfiore e crampi.",
    },
    es: {
      title: 'Entrenar el intestino: cómo aumentar con seguridad tu tolerancia a los carbohidratos',
      description:
        'Un plan progresivo para tolerar más carbohidratos por hora sin hinchazón ni retortijones.',
    },
  },
  {
    slug: 'bottle-vs-gel',
    datePublished: '2026-08-08',
    en: {
      title: 'Bottle or gel? When and what to choose',
      description: 'Comparing bottles, gels, and solid food for getting carbs in during a ride.',
    },
    pl: {
      title: 'Bidon czy żel? Kiedy i co wybrać',
      description: 'Porównanie bidonu, żelu i jedzenia stałego jako źródeł węglowodanów na trasie.',
    },
    de: {
      title: 'Flasche oder Gel? Wann was wählen',
      description: 'Flasche, Gel und feste Nahrung als Kohlenhydratquellen unterwegs im Vergleich.',
    },
    it: {
      title: 'Borraccia o gel? Quando e cosa scegliere',
      description:
        'Confronto tra borracce, gel e cibo solido per assumere carboidrati durante un giro.',
    },
    es: {
      title: '¿Bidón o gel? Cuándo y qué elegir',
      description:
        'Comparativa de bidones, geles y comida sólida para tomar carbohidratos durante una salida.',
    },
  },
  {
    slug: 'hydration-water-per-hour',
    datePublished: '2026-08-08',
    en: {
      title: 'How much water per hour? Hydration, heat, and sweat rate',
      description: 'Why fluid needs swing so much between riders, and how to estimate yours.',
    },
    pl: {
      title: 'Ile wody na godzinę? Nawodnienie, temperatura i tempo pocenia',
      description:
        'Dlaczego zapotrzebowanie na płyny tak bardzo różni się między rowerzystami — i jak oszacować swoje.',
    },
    de: {
      title: 'Wie viel Wasser pro Stunde? Flüssigkeit, Hitze und Schweißrate',
      description:
        'Warum der Flüssigkeitsbedarf zwischen Radfahrern so stark schwankt und wie du deinen eigenen abschätzt.',
    },
    it: {
      title: "Quanta acqua all'ora? Idratazione, caldo e tasso di sudorazione",
      description:
        'Perché il fabbisogno di liquidi varia tanto da persona a persona — e come stimare il tuo.',
    },
    es: {
      title: '¿Cuánta agua por hora? Hidratación, calor y tasa de sudoración',
      description:
        'Por qué las necesidades de líquido varían tanto entre ciclistas — y cómo estimar las tuyas.',
    },
  },
  {
    slug: 'sodium-electrolytes-cycling',
    datePublished: '2026-08-08',
    en: {
      title: 'Sodium on the bike: when extra electrolytes actually make a difference',
      description:
        "Sweat sodium losses vary a lot between riders: here's when supplementing is worth it.",
    },
    pl: {
      title: 'Sód na rowerze: kiedy dodatkowa suplementacja elektrolitowa ma sens',
      description:
        'Straty sodu z potem mocno różnią się między osobami — kiedy warto je uzupełniać.',
    },
    de: {
      title: 'Natrium auf dem Rad: wann zusätzliche Elektrolyte wirklich einen Unterschied machen',
      description:
        'Natriumverluste über den Schweiß unterscheiden sich stark von Person zu Person: wann es sich lohnt, sie auszugleichen.',
    },
    it: {
      title: 'Sodio in bici: quando gli elettroliti extra fanno davvero la differenza',
      description:
        'Le perdite di sodio col sudore variano molto da persona a persona — ecco quando conviene integrarlo.',
    },
    es: {
      title: 'Sodio en la bici: cuándo los electrolitos extra marcan la diferencia',
      description:
        'Las pérdidas de sodio por el sudor varían mucho entre personas — cuándo merece la pena reponerlo.',
    },
  },
  {
    slug: 'honey-sugar-diy-mix',
    datePublished: '2026-08-08',
    en: {
      title: 'Honey or table sugar instead of a store-bought mix: does it work as well?',
      description:
        'The science behind DIY carb mixes, and how they compare to commercial isotonic powders.',
    },
    pl: {
      title: 'Miód albo cukier zamiast gotowego proszku: czy to działa tak samo dobrze?',
      description:
        'Na czym naukowo opierają się domowe miksy węglowodanowe i jak wypadają w porównaniu z gotowymi proszkami izotonicznymi.',
    },
    de: {
      title: 'Honig oder Haushaltszucker statt fertigem Pulver: Funktioniert das genauso gut?',
      description:
        'Worauf selbstgemachte Kohlenhydratmischungen wissenschaftlich beruhen und wie sie im Vergleich zu fertigen isotonischen Pulvern abschneiden.',
    },
    it: {
      title:
        'Miele o zucchero da tavola al posto di una miscela pronta: funziona altrettanto bene?',
      description:
        'La scienza dietro le miscele di carboidrati fatte in casa, a confronto con le polveri isotoniche commerciali.',
    },
    es: {
      title: 'Miel o azúcar común en lugar de un preparado comercial: ¿funciona igual de bien?',
      description:
        'La ciencia detrás de las mezclas caseras de carbohidratos, comparadas con los polvos isotónicos comerciales.',
    },
  },
  {
    slug: 'heat-carb-plan',
    datePublished: '2026-08-08',
    en: {
      title: 'How heat changes your carb plan (it\'s not just "drink more")',
      description:
        'Why hot-weather riding shifts what and how much you should take in, not just how much you drink.',
    },
    pl: {
      title: 'Jak upał zmienia Twój plan węglowodanowy (to nie tylko „pij więcej”)',
      description:
        'Dlaczego jazda w upale zmienia to, co i ile powinieneś przyjmować — nie tylko ile pijesz.',
    },
    de: {
      title: 'Wie Hitze deinen Kohlenhydratplan verändert (es ist nicht nur „mehr trinken“)',
      description:
        'Warum das Fahren in der Hitze verändert, was und wie viel du zu dir nehmen solltest, nicht nur, wie viel du trinkst.',
    },
    it: {
      title: 'Come il caldo cambia il tuo piano di carboidrati (non basta «bevi di più»)',
      description: 'Perché il caldo cambia cosa e quanto dovresti assumere, non solo quanto bevi.',
    },
    es: {
      title: 'Cómo cambia el calor tu plan de carbohidratos (no basta con «bebe más»)',
      description: 'Por qué rodar con calor cambia qué y cuánto debes tomar, no solo cuánto bebes.',
    },
  },
  {
    slug: 'fueling-100km-vs-300km',
    datePublished: '2026-08-08',
    en: {
      title: 'Fueling a 100 km ride vs. a 300+ km ride: what actually changes',
      description: 'Why strategy shifts as rides stretch from a few hours to all day and beyond.',
    },
    pl: {
      title: 'Fueling na 100 km vs. 300 km: co się zmienia w strategii',
      description:
        'Dlaczego strategia zmienia się wraz z wydłużaniem trasy z kilku godzin na cały dzień i dłużej.',
    },
    de: {
      title: 'Fueling bei 100 km vs. 300 km: was sich an der Strategie ändert',
      description:
        'Warum sich die Strategie ändert, wenn eine Fahrt nicht mehr ein paar Stunden, sondern einen ganzen Tag oder länger dauert.',
    },
    it: {
      title: 'Fueling per 100 km vs. 300+ km: cosa cambia davvero',
      description:
        "Perché la strategia cambia man mano che il giro passa da poche ore a un'intera giornata e oltre.",
    },
    es: {
      title: 'Alimentarse en 100 km frente a 300+ km: qué cambia realmente',
      description:
        'Por qué la estrategia cambia a medida que la salida pasa de unas horas a todo el día o más.',
    },
  },
  {
    slug: 'pace-power-absorption',
    datePublished: '2026-08-08',
    en: {
      title: 'Does your pace or power affect how much you can absorb?',
      description:
        "Demand and absorption capacity aren't the same thing, until intensity gets extreme.",
    },
    pl: {
      title: 'Czy tempo lub moc wpływają na to, ile możesz wchłonąć?',
      description:
        'Zapotrzebowanie i zdolność wchłaniania to nie to samo, dopóki intensywność nie zrobi się ekstremalna.',
    },
    de: {
      title: 'Beeinflussen Tempo oder Leistung, wie viel du aufnehmen kannst?',
      description:
        'Warum eine härtere Fahrt zwar deinen Kohlenhydratbedarf erhöht, deine Aufnahmeobergrenze aber nicht verändert — solange die Intensität nicht extrem wird.',
    },
    it: {
      title: 'Ritmo o potenza influenzano quanto puoi assorbire?',
      description:
        "Fabbisogno e capacità di assorbimento non sono la stessa cosa — finché l'intensità non diventa estrema.",
    },
    es: {
      title: '¿Influyen tu ritmo o tus vatios en cuánto puedes absorber?',
      description:
        'La demanda y la capacidad de absorción no son lo mismo, hasta que la intensidad se vuelve extrema.',
    },
  },
  {
    slug: 'diy-flavor-additives',
    datePublished: '2026-08-08',
    en: {
      title:
        'DIY flavor additives: simple ways to make the contents of your bottle or gel taste better',
      description:
        'Flavor drops, freeze-dried fruit, hibiscus, and other easy ways to fix a boring bottle.',
    },
    pl: {
      title: 'Domowe dodatki smakowe: proste sposoby na lepszy smak zawartości bidonu czy żelu',
      description:
        'Aromaty w kroplach, liofilizowane owoce, hibiskus i inne łatwe sposoby na nudny bidon.',
    },
    de: {
      title:
        'Selbstgemachte Geschmackszusätze: einfache Wege, um Flasche oder Gel besser schmecken zu lassen',
      description:
        'Aromatropfen, gefriergetrocknete Früchte, Hibiskus und andere einfache Wege gegen eine langweilige Flasche.',
    },
    it: {
      title:
        'Aggiunte di gusto fatte in casa: modi semplici per migliorare il sapore di borraccia o gel',
      description:
        'Aromi in gocce, frutta liofilizzata, ibisco e altri modi facili per risolvere una borraccia noiosa.',
    },
    es: {
      title: 'Aditivos de sabor caseros: formas sencillas de mejorar el sabor de tu bidón o gel',
      description:
        'Aromas en gotas, fruta liofilizada, hibisco y otras formas fáciles de arreglar un bidón aburrido.',
    },
  },
  {
    slug: 'what-the-chart-shows',
    datePublished: '2026-08-08',
    en: {
      title: 'What the chart actually shows: from bottle to bloodstream',
      description:
        'A line-by-line walkthrough of the chart: intake, stomach, absorption limit, and deficit.',
    },
    pl: {
      title: 'Co właściwie pokazuje wykres: od bidonu do krwiobiegu',
      description: 'Wykres linia po linii: spożycie, żołądek, limit wchłaniania i niedobór.',
    },
    de: {
      title: 'Was das Diagramm eigentlich zeigt: von der Flasche in den Blutkreislauf',
      description: 'Das Diagramm Linie für Linie: Zufuhr, Magen, Aufnahmeobergrenze und Defizit.',
    },
    it: {
      title: 'Cosa mostra davvero il grafico: dalla borraccia al flusso sanguigno',
      description:
        'Il grafico spiegato riga per riga — apporto, stomaco, limite di assorbimento e deficit.',
    },
    es: {
      title: 'Qué muestra realmente el gráfico: del bidón a la sangre',
      description: 'El gráfico línea a línea — ingesta, estómago, límite de absorción y déficit.',
    },
  },
  {
    slug: 'running-vs-cycling-carbs',
    datePublished: '2026-08-22',
    en: {
      title: 'Running vs. cycling: how carb needs and absorption really differ',
      description:
        "Your gut's absorption limit doesn't change between running and cycling, but your practical target should. Here's why.",
    },
    pl: {
      title:
        'Bieganie vs rower: czym naprawdę różni się zapotrzebowanie i wchłanianie węglowodanów',
      description:
        'Limit wchłaniania jelita nie zmienia się między bieganiem a rowerem, ale Twój praktyczny cel powinien. Oto dlaczego.',
    },
    de: {
      title: 'Laufen vs. Rad: wie sich Kohlenhydratbedarf und -aufnahme wirklich unterscheiden',
      description:
        'Die Aufnahmeobergrenze des Darms ändert sich zwischen Laufen und Radfahren nicht, dein praktisches Ziel sollte sich aber ändern. Hier erfährst du, warum.',
    },
    it: {
      title: "Corsa vs bici: come cambiano davvero il fabbisogno e l'assorbimento dei carboidrati",
      description:
        'Il limite di assorbimento intestinale non cambia tra corsa e bici, ma il tuo obiettivo pratico sì. Ecco perché.',
    },
    es: {
      title:
        'Correr frente a pedalear: en qué se diferencian realmente la necesidad y la absorción de carbohidratos',
      description:
        'El límite de absorción de tu intestino no cambia entre correr y pedalear, pero tu objetivo práctico sí debería. Te explicamos por qué.',
    },
  },
  {
    slug: 'rice-cake-bars',
    datePublished: '2026-09-07',
    en: {
      title: 'Homemade rice cakes: a real-food recipe for when gels get old',
      description:
        'A simple rice, coconut, and date bar: the carb count per piece, and why real food beats another gel late in a long ride.',
    },
    pl: {
      title: 'Domowy rice cake: przepis na paliwo, gdy żele już nie wchodzą',
      description:
        'Prosty batonik z ryżu, mleczka kokosowego i daktyli — ile ma węglowodanów na porcję i dlaczego realne jedzenie wygrywa z kolejnym żelem pod koniec długiej trasy.',
    },
    de: {
      title: 'Rice Cake selbst gemacht: Verpflegung für den Moment, wenn Gele nicht mehr gehen',
      description:
        'Ein einfacher Riegel aus Reis, Kokosmilch und Datteln: wie viele Kohlenhydrate eine Portion hat und warum echtes Essen am Ende einer langen Strecke besser ist als noch ein Gel.',
    },
    it: {
      title: 'Rice cake fatti in casa: una ricetta di cibo vero per quando i gel stancano',
      description:
        "Una barretta semplice di riso, cocco e datteri — i carboidrati per pezzo, e perché il cibo vero batte l'ennesimo gel a fine giornata su un giro lungo.",
    },
    es: {
      title: 'Rice cakes caseros: una receta de comida real para cuando ya no entran más geles',
      description:
        'Una barrita sencilla de arroz, coco y dátiles — los carbohidratos por porción, y por qué la comida real gana a otro gel al final de una salida larga.',
    },
  },
];
