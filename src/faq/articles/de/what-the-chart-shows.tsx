import { faqHref, appHref, assetHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleImgStyle,
  articleLinkStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function WhatTheChartShowsDe() {
  return (
    <FaqLayout lang="de" slug="what-the-chart-shows">
      <h1 style={articleH1Style}>
        Was das Diagramm eigentlich zeigt: von der Flasche in den Blutkreislauf
      </h1>
      <p style={articleTextStyle}>
        Das Diagramm zeigt, was du an einer bestimmten Stelle der Strecke essen oder trinken willst:
        ein Gel, ein Schluck Wasser oder Iso-Getränk aus der Flasche, eine Banane an einem Stopp.
        Das Diagramm erfasst das genau dort, wo es auf der Strecke passieren soll, nicht als eine
        einzige Summe für die gesamte Fahrt.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/intake-vessels.jpg')}
        alt="Flaschen- und Gel-Einträge in der Planliste von Carb Fueling, jeweils mit Inhalt und Menge beschriftet."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Essen und Trinken werden nicht in dem Moment zu nutzbarem Treibstoff, in dem sie deinen Mund
        erreichen. Sie landen zuerst in Magen und Darm, wo sie allmählich verdaut werden. Zwischen
        dem Essen und dem Zeitpunkt, an dem dein Körper es nutzen kann, liegt eine echte
        Verzögerung. Das Diagramm zeigt diesen gesamten Prozess: Kohlenhydrate warten eine Weile im
        Magen, statt sofort nach dem Schlucken verfügbar zu werden.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/gut-strip.jpg')}
        alt="Der Magenfüllstand-Streifen oben im Diagramm, der sich beim Verdauen füllt und leert."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Egal wie viel du isst, dein Darm lässt pro Stunde nur eine begrenzte Menge Kohlenhydrate in
        den Blutkreislauf. Das ist die Aufnahmeobergrenze, und im Diagramm erscheint sie als
        waagerechte Begrenzungslinie. Bei einer guten Glukose-Fruktose-Mischung liegt diese
        Obergrenze für die meisten Fahrer bei ca. 90 g pro Stunde. Sieh dir an,{' '}
        <a href={faqHref('de', 'carb-transporter-mix')} style={articleLinkStyle}>
          warum diese Obergrenze existiert und wie das Mischen von Zuckerarten sie anhebt
        </a>
        . Mehr zu essen, als die Obergrenze erlaubt, bringt nichts: Der Überschuss bleibt länger im
        Magen liegen.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/absorption-cap.jpg')}
        alt="Die flache, gepunktete Linie der Aufnahmeobergrenze über den ansteigenden Linien für Bedarf und Aufgenommenes."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Die gestrichelte Linie „Bedarf“ ist die Nachfrageseite. Sie zeigt, wie viele Kohlenhydrate
        die Strecke in einer bestimmten Stunde von dir verlangt, abhängig von der
        Belastungsintensität. Ist eine GPX-Datei geladen und das GPX-Profil eingeschaltet, steigt
        die Linie, wenn du einen steilen Anstieg hochfährst, und fällt, wenn du auf der anderen
        Seite hinunterrollst.
      </p>
      <p style={articleTextStyle}>
        Ihr gegenüber steht „aufgenommen“: wie viele Kohlenhydrate der Körper tatsächlich
        aufgenommen hat und nutzen kann. Diese Menge begrenzen zwei Dinge gleichzeitig: wie viel du
        gegessen hast und die Aufnahmeobergrenze. Selbst ein gut versorgter Fahrer bringt die Linie
        der aufgenommenen Kohlenhydrate nicht über die Aufnahmeobergrenze hinaus. Beim Lesen dieses
        Diagramms geht es vor allem darum, beide Linien (Bedarf und Aufgenommenes) Stunde für Stunde
        nebeneinander zu beobachten.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/need-absorbed.jpg')}
        alt="Bedarfs- und Aufnahmelinien zusammen, mit der schattierten Lücke dazwischen, die das Defizit zeigt."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Wenn das Aufgenommene auf einem Streckenabschnitt unter den Bedarf fällt, wird die Lücke
        zwischen beiden Linien als Defizit markiert. Hier baut sich das Risiko eines Hungerasts
        still auf, Minute für Minute, Kilometer für Kilometer statt in einem dramatischen Moment.
        Sieh dir an,{' '}
        <a href={faqHref('de', 'bonk-crisis')} style={articleLinkStyle}>
          was passiert, wenn diese Lücke zu lange anhält
        </a>{' '}
        — wie so ein kleines, ignoriertes Defizit zu einer echten Krise auf dem Rad wird.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/deficit.jpg')}
        alt="Nahaufnahme der schattierten Defizitlücke zwischen den Bedarfs- und Aufnahmelinien am Anfang der Strecke."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Flüssigkeit hat ein eigenes Linienpaar: getrunkene Flüssigkeit gegen Schweißverlust. Du
        liest es wie die Kohlenhydratlinien, aber in der Flüssigkeitsansicht gibt es keinen
        Magenfüllstand-Streifen, und die Aufnahmeobergrenze ist kein harter Grenzwert. Die
        Flüssigkeitslinie kann darüber steigen und wird dann gelb, danach orange und rot.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/fluid-lines.png')}
        alt="Linien für getrunkene Flüssigkeit und Schweißverlust in der Flüssigkeitsansicht des Diagramms."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Das Diagramm macht den gesamten Prozess direkt sichtbar statt einer einzigen Zahl, damit du
        die Frage, ob du heute genug gegessen hast, nicht erst nach der Fahrt beantwortest: Du
        siehst es Stunden im Voraus und kannst es noch korrigieren.
      </p>
      <p>
        <a href={appHref('de')} style={articleLinkStyle}>
          Sieh dir deine eigene Versorgungslinie an →
        </a>
      </p>
    </FaqLayout>
  );
}
