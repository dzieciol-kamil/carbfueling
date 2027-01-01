import { appHref, assetHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleImgStyle,
  articleLinkStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function BottleRefillPlanningDe() {
  return (
    <FaqLayout lang="de" slug="bottle-refill-planning">
      <h1 style={articleH1Style}>Flaschen auf einer langen Fahrt nachfüllen: so planst du es</h1>
      <p style={articleTextStyle}>
        Auf einer längeren Fahrt reicht der Inhalt von ein paar Flaschen nicht mehr aus — du
        bekommst nicht den ganzen Kohlenhydratvorrat schon am Start in die Flaschen. Du brauchst
        Punkte, an denen du nachfüllst, und einen Plan, was du dann in welche Flasche füllst.
      </p>
      <p style={articleTextStyle}>
        Beispiel für 100 km. Du startest mit zwei Flaschen à 720 ml, einer mit Wasser und einer mit
        einem Kohlenhydratgetränk. Bei Kilometer 50 füllst du beide wieder auf.{' '}
        <a href={appHref('de') + '100km/?example=ride'} style={articleLinkStyle}>
          Sieh dir die Flaschenfüllungen auf 100 km an.
        </a>
      </p>
      <p style={articleTextStyle}>
        Starte mit deinem gesamten Kohlenhydrat- und Flüssigkeitsbedarf für die ganze Strecke — Carb
        Fueling berechnet beides aus deiner Route und den Bedingungen. Vergleiche das damit, was
        deine Flaschen und Behälter tatsächlich fassen. Die fehlende Menge musst du unterwegs
        auffüllen: im Laden, an einem Verpflegungspunkt oder an einer Wasserquelle.
      </p>
      <img
        src={assetHref('/faq/bottle-refill-planning/shop-stops.png')}
        alt="Zeitachse einer Route in Carb Fueling mit Stopps zwischen den Nachfüllungen der Flaschen."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Überall, wo du das Nachfüllen planst, kannst du einen Stopp (z. B. einen Laden) hinzufügen.
        Danach kannst du die Nachfüllungen deiner Flaschen selbst an diese Stopps legen oder den
        Knopf „Plan vorschlagen“ nutzen, der sie dort einplanen kann. Für jede Füllung zeigt Carb
        Fueling, auch auf dem Ausdruck, wie viel Gramm Pulver (deinen Kohlenhydratmix) du abmessen
        und wie viel Wasser du einfüllen musst. Produkte (Gele, Bananen), die du unterwegs kaufst,
        kannst du als „am Stopp“ markieren.
      </p>
      <p style={articleTextStyle}>
        Füge Stopps hinzu, bevor die Lücke zu groß wird, nicht wenn es schon zu spät ist. Nachfüllen
        bei 15-20 % Restvorrat gehört zum Plan, bei null Prozent bedeutet es eine Krise.
      </p>
      <p>
        <a href={appHref('de')} style={articleLinkStyle}>
          Füge Stopps zu deiner Route hinzu →
        </a>
      </p>
    </FaqLayout>
  );
}
