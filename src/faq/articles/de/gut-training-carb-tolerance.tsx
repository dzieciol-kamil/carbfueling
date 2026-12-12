import { appHref, faqHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function GutTrainingCarbToleranceDe() {
  return (
    <FaqLayout lang="de" slug="gut-training-carb-tolerance">
      <h1 style={articleH1Style}>
        Darmtraining: wie du deine Kohlenhydrattoleranz sicher steigerst
      </h1>
      <p style={articleTextStyle}>
        Die Fähigkeit deines Darms, während der Belastung Kohlenhydrate aufzunehmen, ist nicht
        festgelegt: Du kannst sie trainieren, ähnlich wie einen Muskel. Regelmäßige
        Kohlenhydratzufuhr im Training bringt dem Darm bei, Zucker schneller zu transportieren, bei
        weniger Blähungen und geringerem Krampfrisiko. Diese Anpassung braucht allerdings Wochen
        systematischer Arbeit — du kannst sie nicht am Morgen vor dem Start einfach „einschalten“,
        indem du mehr trinkst.
      </p>
      <p style={articleTextStyle}>
        Am sichersten baust du die Toleranz schrittweise auf. Starte deutlich unter deiner
        angepeilten Stundenmenge — für die meisten Radfahrer ist ca. 30 g Kohlenhydrate pro Stunde
        ein vernünftiger Ausgangspunkt. Steigere die Dosis dann langsam, um etwa 5-10 g pro Stunde
        alle ein bis zwei Wochen, und gib deinem Darm bei jedem Schritt Zeit zur Anpassung, bevor du
        weiter hochgehst. Radfahrer, die ohne diese schrittweise Steigerung direkt auf{' '}
        <a href={faqHref('de', 'carb-transporter-mix')} style={articleLinkStyle}>
          ca. 90 g/h
        </a>{' '}
        umsteigen, bekommen statt zusätzlicher Energie häufiger Bauchschmerzen, Blähungen oder
        Durchfall.
      </p>
      <p style={articleTextStyle}>
        Übe bei der Intensität und über die Distanz, die dich am Start erwarten, nicht nur bei
        lockeren Ausfahrten. Darmkomfort bei entspanntem Tempo sagt nichts darüber aus, wie der Darm
        harte Belastung verkraftet. Mit steigender Intensität lenkt der Körper mehr Blut zu den
        arbeitenden Muskeln und weniger zum Verdauungssystem, sodass dieselbe Kohlenhydratmenge
        gegen Ende eines harten Rennens viel schwerer aufzunehmen sein kann als bei einer ruhigen
        Trainingsfahrt.
      </p>
      <p style={articleTextStyle}>
        Trainiere auch mit genau den Produkten und dem Mix (dem Maltodextrin-Fruktose-Verhältnis),
        die du beim Wettkampf verwenden willst. Ein Gel oder Getränk, das im Training gut vertragen
        wird, muss nicht das sein, das du tatsächlich am Start benutzt — und ein Wechsel von Produkt
        oder Mischung in letzter Minute macht die gesamte vorherige Darmgewöhnung sinnlos.
      </p>
      <p style={articleTextStyle}>
        Auch Geschmacksermüdung macht Probleme: Ein Geschmack, den du nach einer Stunde großartig
        findest, kann nach drei oder vier Stunden schwer zu schlucken sein. Deshalb lohnt es sich,
        das gerade bei langen Trainingsfahrten zu testen. Du kannst überlegen, den Geschmack
        abzuwechseln, z. B.{' '}
        <a href={faqHref('de', 'diy-flavor-additives')} style={articleLinkStyle}>
          durch den Wechsel der Geschmackszusätze
        </a>
        , oder etwas Neutrales mitnehmen, z. B.{' '}
        <a href={faqHref('de', 'rice-cake-bars')} style={articleLinkStyle}>
          Rice Cakes
        </a>
        .
      </p>
      <p style={articleTextStyle}>
        Bevor du die Kohlenhydrate selbst dafür verantwortlich machst, lohnt es sich, ein paar
        häufige Ursachen für Magen-Darm-Probleme auszuschließen. Zu stark konzentrierte Flaschen
        erhöhen die Osmolalität des Getränks, was Wasser in den Darm zieht und Krämpfe auslösen
        kann. Viel Fett, Ballaststoffe oder Eiweiß kurz vor oder während intensiver Belastung
        verlangsamen die Verdauung und konkurrieren um denselben begrenzten Blutfluss. Dehydrierung
        verschlechtert die Kohlenhydrataufnahme zusätzlich. Und einfach mehr Kohlenhydrate pro
        Stunde aufzunehmen, als du deinem Darm bisher antrainiert hast, verursacht Probleme, egal
        wie gut das Produkt zusammengesetzt ist.
      </p>
      <p style={articleTextStyle}>
        Kennst du bereits deine aktuelle, trainierte Obergrenze, plane mit ihr, statt zu raten. Carb
        Fueling zeigt deine Aufnahmeobergrenze live an, während du das Mischungsverhältnis in
        Flasche und Gel einstellst. Stimme es auf das ab, was du mit deinem Darm tatsächlich geübt
        hast, und baue dann einen Zeitplan, der innerhalb dieser Obergrenze bleibt, statt am Renntag
        zu übertreiben. Unabhängig vom eingestellten Verhältnis liegt die Aufnahmeobergrenze in Carb
        Fueling allerdings nie über ca. 92 g/h. Das ist ein bewusst gewählter, sicherer, fest in die
        App eingebauter Höchstwert, keine harte physiologische Grenze — wenige, sehr gut trainierte
        Därme können ihn überschreiten, aber für die überwiegende Mehrheit der Radfahrer ist er eine
        vernünftige Obergrenze.
      </p>
      <p style={articleSourcesStyle}>
        Quellen:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/20466803/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cox et al., J Appl Physiol 2010
        </a>{' '}
        (28 Tage Training mit hoher Kohlenhydratverfügbarkeit steigerten die exogene
        Kohlenhydratoxidation und die Zeitfahrleistung um ca. 6 %).
      </p>
      <p>
        <a href={appHref('de')} style={articleLinkStyle}>
          Prüfe deine Aufnahmeobergrenze →
        </a>
      </p>
    </FaqLayout>
  );
}
