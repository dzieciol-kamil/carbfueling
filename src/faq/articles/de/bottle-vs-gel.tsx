import { faqHref, appHref } from '../../../urls';
import { FaqLayout, articleH1Style, articleLinkStyle, articleTextStyle } from '../../FaqLayout';

export default function BottleVsGelDe() {
  return (
    <FaqLayout lang="de" slug="bottle-vs-gel">
      <h1 style={articleH1Style}>Flasche oder Gel? Wann was wählen</h1>
      <p style={articleTextStyle}>
        Kohlenhydrate kannst du auf verschiedene Arten aufnehmen: gelöst in der Flasche,
        konzentriert im Gel oder als normale Nahrung gegessen. Jede Form hat ihre Vor- und
        Nachteile. Ein guter Verpflegungsplan besteht nicht darin, eine Form für das ganze Rennen zu
        wählen, sondern die Form an den jeweiligen Moment anzupassen.
      </p>
      <p style={articleTextStyle}>
        In diesem Beispiel liefert das Getränk auf der ganzen Strecke rund 121 g Kohlenhydrate. Bis
        zu den geplanten 165 g fehlen noch etwa 44 g. Bei Kilometer 33 und 67 ist jeweils ein Gel
        mit 22 g Kohlenhydraten eingeplant.{' '}
        <a href={appHref('de') + '100km/?example=ride'} style={articleLinkStyle}>
          Sieh dir die Gel-Zeitpunkte für 100 km an.
        </a>
      </p>
      <p style={articleTextStyle}>
        Die Flasche lässt sich am einfachsten fortlaufend trinken. Du nippst in deinem eigenen
        Tempo, und jeder Schluck liefert gleichzeitig Kohlenhydrate und Flüssigkeit, was bei Hitze
        sehr praktisch ist, wenn du ohnehin beides brauchst. Das Problem: Eine Flasche hat nur eine
        Konzentration. Einmal gemischt, kannst du sie unterwegs nicht mehr ändern, und ist sie leer,
        braucht das Nachfüllen einen Plan: einen Laden oder einen Versorgungspunkt. Die Logistik
        dazu beschreiben wir separat im Artikel über{' '}
        <a href={faqHref('de', 'bottle-refill-planning')} style={articleLinkStyle}>
          das Planen von Flaschen-Nachfüllungen
        </a>
        .
      </p>
      <p style={articleTextStyle}>
        Gels lösen das Platzproblem. Ein einzelnes Gel ist klein und energiedicht, sodass du mehrere
        Stunden Kohlenhydrate in der Trikottasche unterbringst, fast ohne Gewicht und Volumen. Die
        Dosierung ist präzise: Jedes Gel hat eine bekannte, feste Menge Kohlenhydrate, du musst also
        nicht raten, wie viel du gerade zu dir genommen hast. Der Nachteil: Ein Gel ist
        konzentriert. Pur gegessen, ohne Wasser hinterher, kann es schwer im Magen liegen oder
        schneller durch den Darm gehen, als dir lieb ist. Die meisten Gels funktionieren am besten
        mit Wasser danach. Und nach jedem Gel bleibt eine Verpackung übrig, die du irgendwo
        verstauen musst, bis du sie entsorgen kannst.
      </p>
      <p style={articleTextStyle}>
        Feste Nahrung wird bei der Planung oft vergessen, dabei funktioniert sie hervorragend auf
        längeren, ruhigeren Abschnitten. Kauen und langsamere Verdauung stören nicht, wenn die
        Intensität niedrig genug ist, und richtiges Essen bringt Geschmack und Textur, die süße Gels
        und ein Iso-Getränk allein nicht bieten können. Auf sehr langen Distanzen spielt diese
        Abwechslung eine große Rolle, weil sie den süßen Geschmack im Mund neutralisiert und du so
        weiter Kohlenhydrate aufnehmen kannst, selbst wenn du keine Lust mehr auf Süßes hast.
        Hinderlich können Intensität und Gelände sein: Es ist schwer zu kauen und zu schlucken, wenn
        du hart fährst, und auf technischem, holprigem Terrain, wo beide Hände am Lenker gebraucht
        werden, wird es unbequem, überhaupt etwas zu essen.
      </p>
      <p style={articleTextStyle}>
        In der Praxis kombinieren die meisten Radfahrer die Formen, statt eine für das ganze Rennen
        zu wählen. Die Flasche ist die stetige Basis: Aus ihr trinkst du die ganze Zeit über. Das
        Gel ist der schnelle Nachschub vor einem harten Moment wie einem langen Anstieg oder einem
        Antritt, wenn du schnell Kohlenhydrate zuführen willst, ohne den Rhythmus zu unterbrechen,
        um aus der Flasche zu trinken. Feste Nahrung füllt die ruhigen, gleichmäßigen Abschnitte, wo
        Kauen nichts kostet und ein Geschmackswechsel hilft, das nächste Gel wieder
        runterzubekommen.
      </p>
      <p style={articleTextStyle}>
        Mit Carb Fueling kannst du alle drei Formen gleichzeitig planen. Füge deinem Plan eine
        Kohlenhydrat-Flasche, ein Gel oder eine Banane hinzu, und die App zeigt dir, ob diese
        Kombination deinen Kohlenhydratbedarf tatsächlich Stunde für Stunde deckt, nicht nur als
        Summe für die ganze Strecke.
      </p>
      <p>
        <a href={appHref('de')} style={articleLinkStyle}>
          Baue einen Plan, der Flasche, Gel und Essen kombiniert →
        </a>
      </p>
    </FaqLayout>
  );
}
