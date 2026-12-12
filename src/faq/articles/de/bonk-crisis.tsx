import { faqHref, appHref, assetHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleImgStyle,
  articleLinkStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function BonkCrisisDe() {
  return (
    <FaqLayout lang="de" slug="bonk-crisis">
      <h1 style={articleH1Style}>
        Was beim Hungerast wirklich passiert — und wie du ihn kommen siehst
      </h1>
      <p style={articleTextStyle}>
        Ein Hungerast kommt nicht plötzlich. Er ist der Endpunkt einer Lücke, die sich über die
        ganze Fahrt vergrößert — zwischen den Kohlenhydraten, die dein Körper verbrennt, und denen,
        die du tatsächlich zuführst.
      </p>
      <p style={articleTextStyle}>
        Die Muskeln verbrennen Kohlenhydrate umso schneller, je härter du fährst. Der Darm kann sie
        nur in seinem eigenen Tempo liefern, begrenzt durch die Aufnahmeobergrenze (siehe{' '}
        <a href={faqHref('de', 'carb-transporter-mix')} style={articleLinkStyle}>
          warum du nicht mehr als ca. 90 g/h aufnehmen kannst
        </a>
        ). Bleibt der Verbrauch lange genug über der Zufuhr, gehen die Glykogenspeicher (die
        Kohlenhydratreserve in Muskeln und Leber) zur Neige. Sind diese Reserven fast leer, kommt
        der Hungerast: Der Körper kann die Leistung nicht mehr halten, das Tempo bricht schnell ein,
        zusammen mit Konzentration und Koordination.
      </p>
      <img
        src={assetHref('/faq/bonk-crisis/supply-demand-gap.png')}
        alt="Carb-Fueling-Diagramm, das zeigt, wie die Kohlenhydratzufuhr unter den Bedarf fällt, mit einer sichtbaren Lücke zwischen den beiden Linien."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Das Warnsignal ist sichtbar, bevor es passiert: eine wachsende Lücke zwischen den Linien
        „Bedarf“ und „Aufgenommen“ auf der Zeitachse. Carb Fueling zeichnet beide Linien, während du
        deine Route planst. So siehst du die sich öffnende Lücke und kannst reagieren, bevor daraus
        eine Krise wird: mit früheren Mahlzeiten, einem konzentrierteren Kohlenhydratmix oder einem
        etwas leichteren Tempo.
      </p>
      <p>
        <a href={appHref('de')} style={articleLinkStyle}>
          Sieh dir dein eigenes Diagramm für Zufuhr und Bedarf an →
        </a>
      </p>
    </FaqLayout>
  );
}
