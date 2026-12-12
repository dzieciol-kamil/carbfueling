import { faqHref, appHref } from '../../../urls';
import { FaqLayout, articleH1Style, articleLinkStyle, articleTextStyle } from '../../FaqLayout';

export default function HoneySugarDiyMixDe() {
  return (
    <FaqLayout lang="de" slug="honey-sugar-diy-mix">
      <h1 style={articleH1Style}>
        Honig oder Haushaltszucker statt fertigem Pulver: Funktioniert das genauso gut?
      </h1>
      <p style={articleTextStyle}>
        In den meisten Fällen funktioniert es fast identisch. Normaler Zucker (Saccharose) und Honig
        liefern dem Darm beide eine Mischung aus Glukose und Fruktose, also genau das, was ein
        fertiges Iso-Getränk erreichen will. Hier wirkt derselbe Mechanismus, den wir im Artikel{' '}
        <a href={faqHref('de', 'carb-transporter-mix')} style={articleLinkStyle}>
          warum du nicht mehr als ca. 90 g Kohlenhydrate pro Stunde aufnehmen kannst
        </a>{' '}
        erklären: Der Darm hat zwei getrennte „Türen“ für Zucker, und wenn du beide gleichzeitig
        nutzt, steigt deine Aufnahmeobergrenze.
      </p>
      <p style={articleTextStyle}>
        Haushaltszucker ist ein Molekül namens Saccharose, zusammengesetzt aus einer Glukose- und
        einer Fruktoseeinheit, die miteinander verbunden sind. Ein Enzym im Darm namens Saccharase
        spaltet diese Bindung fast sofort auf und setzt freie Glukose und freie Fruktose im
        Verhältnis von etwa 1:1 frei. Auch wenn Saccharose auf dem Etikett wie „einfach nur Zucker“
        aussieht, macht dein Körper daraus also dieselbe Glukose-Fruktose-Kombination, aus der ein
        Sportgetränk aufgebaut ist.
      </p>
      <p style={articleTextStyle}>
        Honig ist chemisch etwas anders. Er besteht größtenteils schon aus freier Glukose und
        Fruktose, nicht aneinandergebunden wie bei Saccharose. Das genaue Verhältnis variiert je
        nach Blütenquelle, liegt aber meist nahe am effektiven 1:1-Verhältnis von Zucker, nur leicht
        zur Fruktose hin verschoben. Das ist nah genug, dass sich Honig bei der Aufnahme ähnlich wie
        Haushaltszucker verhält.
      </p>
      <p style={articleTextStyle}>
        Vergleiche das mit Pulver aus reinem Maltodextrin oder reiner Dextrose (Glukose), das manche
        Radfahrer in Wasser rühren und für eine einfache, billige Energiequelle halten. Das öffnet
        nur die Glukose-Tür. Egal, wie viel du davon trinkst, du bleibst bei rund 60 g pro Stunde
        hängen, und der überschüssige Zucker liegt im Magen. Ein selbstgemachter Mix aus Zucker oder
        Honig hat hier sogar einen Vorteil: Er öffnet beide Türen gleichzeitig, genau wie ein
        fertiger Mix aus zwei Kohlenhydraten.
      </p>
      <p style={articleTextStyle}>
        Bei einem selbstgemachten Mix gibst du Bequemlichkeit und Dosiergenauigkeit auf. Ein
        Messlöffel aus einem Markenprodukt liefert jedes Mal die gleiche Menge; wenn du Zucker oder
        Honig von Hand abwiegst, liegst du leichter mal ein wenig daneben. Fertige Mixe sind
        außerdem meist auf Osmolalität getestet (also darauf, wie konzentriert die Lösung ist),
        sodass keine zusätzliche Wassermenge in den Darm gezogen werden muss, um sie aufzunehmen.
        Ein zu stark konzentrierter selbstgemachter Mix kann genau die Blähungen und Krämpfe
        auslösen, die du vermeiden willst. Halte die Konzentration deshalb moderat und teste sie im
        Training, bevor du dich bei einem langen Rennen darauf verlässt.
      </p>
      <p style={articleTextStyle}>
        Nichts davon macht einen selbstgemachten Mix zu einer schlechteren Wahl. Für viele Radfahrer
        ist er eine echte, deutlich günstigere Alternative: Die Kohlenhydrate stammen aus einer
        anderen Quelle, das Ergebnis ist nicht schwächer. Deshalb findest du im Mix-Tool von Carb
        Fueling neben dem Standardverhältnis von Glukose zu Fruktose auch fertige Presets für
        „Zucker“ und „Honig“, sodass du beide Optionen mit derselben Aufnahmerechnung planen kannst.
      </p>
      <p>
        <a href={appHref('de')} style={articleLinkStyle}>
          Probiere die Zucker- und Honig-Presets aus →
        </a>
      </p>
    </FaqLayout>
  );
}
