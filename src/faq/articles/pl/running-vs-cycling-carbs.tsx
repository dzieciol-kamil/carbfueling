import { faqHref, appHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function RunningVsCyclingCarbsPl() {
  return (
    <FaqLayout lang="pl" slug="running-vs-cycling-carbs">
      <h1 style={articleH1Style}>
        Bieganie vs rower: czym naprawdę różni się zapotrzebowanie i wchłanianie węglowodanów
      </h1>
      <p style={articleTextStyle}>
        Biegacze często zakładają, że ich jelito gorzej radzi sobie z węglowodanami niż jelito
        rowerzysty. Badania mówią coś bardziej precyzyjnego: mechanizm wchłaniania nie zmienia się
        między tymi dwoma sportami. Zmienia się to, ile obciążenia mechanicznego biegacz dostaje w
        tym samym czasie, i dlatego te same liczby na papierze mogą w praktyce wyglądać zupełnie
        inaczej.
      </p>
      <p style={articleTextStyle}>
        Badania porównujące bezpośrednio utlenianie węglowodanów egzogennych podczas biegania i
        jazdy na rowerze przy podobnej intensywności nie wykazały istotnej różnicy w tym, ile
        węglowodanów na godzinę organizm faktycznie przetwarza. Limit wchłaniania jelita wyznaczają
        transportery cukru w jego ścianie, co opisujemy w artykule o tym,{' '}
        <a href={faqHref('pl', 'carb-transporter-mix')} style={articleLinkStyle}>
          dlaczego nie wchłoniesz więcej niż ok. 90 g węglowodanów na godzinę
        </a>
        . Ten limit to cecha Twojego jelita, a nie sportu, który akurat uprawiasz.
      </p>
      <p style={articleTextStyle}>
        Dlaczego więc bieganie tak często wypada gorzej? Bo zdolność wchłaniania i komfort to nie to
        samo. Bieganie dokłada obciążenie mechaniczne, którego nie ma na rowerze: każde uderzenie
        stopy o podłoże wstrząsa żołądkiem i podnosi ciśnienie w jamie brzusznej w sposób, jakiego
        pedałowanie nigdy nie wywoła. Do tego dochodzi odpływ krwi od jelita, jaki powoduje każdy
        ciężki wysiłek (opisujemy go w artykule o tym,{' '}
        <a href={faqHref('pl', 'pace-power-absorption')} style={articleLinkStyle}>
          czy tempo lub moc wpływają na to, ile możesz wchłonąć
        </a>
        ). Oba te czynniki razem wystarczą, by żołądek, który na rowerze byłby w porządku, na biegu
        zaczął sprawiać realne problemy.
      </p>
      <p style={articleTextStyle}>
        Potwierdzają to badania zawodów ultra: dolegliwości żołądkowo-jelitowe ma 70-85% biegaczy
        podczas wieloetapowych lub 24-godzinnych startów. Porównywalne badania rowerzystów nie
        wykazały żadnego związku między tym, co jedli lub pili, a wystąpieniem objawów żołądkowych.
        Przy takiej samej podaży węglowodanów i podobnej intensywności wynik jest zupełnie inny, bo
        częścią obciążenia jest sam sport, nie tylko wysiłek.
      </p>
      <p style={articleTextStyle}>
        Praktyczny wniosek nie brzmi „jedz mniej, bo Twoje jelito jest słabsze”. Brzmi raczej „jedz
        z mniejszym marginesem błędu, bo ten sam plan gram w gram ma mniej miejsca, żeby coś poszło
        nie tak”. Widełki węglowodanów na godzinę wg intensywności i czasu trwania z artykułu{' '}
        <a href={faqHref('pl', 'carbs-per-hour-by-intensity')} style={articleLinkStyle}>
          ile węglowodanów na godzinę naprawdę potrzebujesz
        </a>{' '}
        powstały z myślą o rowerze; przy tym samym czasie i intensywności na biegu rozsądniej jest
        celować w dolną granicę tego zakresu (albo nieco niżej) niż w górną.
      </p>
      <p style={articleTextStyle}>
        Z tego samego powodu trening jelita nie przenosi się idealnie między sportami. Żołądek,
        który spokojnie znosi 80 g/h na rowerze, w ogóle nie był testowany pod kątem wstrząsów przy
        bieganiu, bo w takim treningu bodziec mechaniczny nie występuje. Zobacz, jak wygląda{' '}
        <a href={faqHref('pl', 'gut-training-carb-tolerance')} style={articleLinkStyle}>
          trening jelita
        </a>
        . W praktyce, jeśli chcesz zwiększyć tolerancję na węglowodany podczas biegu, musisz robić
        progresję i trenować jelito w czasie biegania, a nie tylko na rowerze.
      </p>
      <p style={articleSourcesStyle}>
        Źródła:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/21049089/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Pfeiffer i wsp., Med Sci Sports Exerc 2011
        </a>{' '}
        (utlenianie węglowodanów, bieganie vs rower);{' '}
        <a
          href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4701764/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Costa i wsp., Sports Med Open 2016
        </a>{' '}
        (objawy żołądkowo-jelitowe u biegaczy ultra);{' '}
        <a
          href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11753326/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Eur J Appl Physiol 2024
        </a>{' '}
        (objawy żołądkowo-jelitowe i odżywianie na nieprofesjonalnym wyścigu kolarskim).
      </p>
      <p>
        <a href={appHref('pl')} style={articleLinkStyle}>
          Zaplanuj swoje spożycie węglowodanów →
        </a>
      </p>
    </FaqLayout>
  );
}
