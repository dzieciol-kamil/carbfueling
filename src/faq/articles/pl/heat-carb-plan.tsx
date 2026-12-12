import { faqHref, appHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function HeatCarbPlanPl() {
  return (
    <FaqLayout lang="pl" slug="heat-carb-plan">
      <h1 style={articleH1Style}>
        Jak upał zmienia Twój plan węglowodanowy (to nie tylko „pij więcej”)
      </h1>
      <p style={articleTextStyle}>
        Upał zwiększa tempo pocenia i dodatkowo obciąża organizm, który próbuje utrzymać temperaturę
        ciała. Żeby się schłodzić, organizm kieruje więcej krwi do skóry. Ta krew musi skądś
        pochodzić, a jednym z miejsc, z których jest „pożyczana”, jest jelito. To normalna, zdrowa
        reakcja, która ma znaczenie przy planowaniu odżywiania.
      </p>
      <p style={articleTextStyle}>
        Przy mniejszym przepływie krwi przez jelito trawienie zwalnia. Badania nad wysiłkiem w upale
        pokazują, że opróżnianie żołądka i wchłanianie węglowodanów mogą wyraźnie spadać, gdy
        temperatura ciała rośnie, a organizm stawia chłodzenie na pierwszym miejscu. W upale pocisz
        się więc bardziej, a jelito bywa nieco mniej wydajne w przetwarzaniu tego, co do niego
        trafia.
      </p>
      <p style={articleTextStyle}>
        Dlatego rada „po prostu pij więcej” jest niepełna. Jeśli zdolność jelita do wchłaniania jest
        już nieco ograniczona przez stres cieplny, dodatkowy płyn to dobry kierunek, ale
        utrzymywanie tego samego mocnego stężenia węglowodanów przy większej ilości płynu może się
        odbić czkawką. Efektem bywają wzdęcia, mdłości albo skurcze żołądka.
      </p>
      <p style={articleTextStyle}>
        Na upalne wyjazdy lepiej lekko rozcieńczyć bidony. Zapotrzebowanie na płyny mocno rośnie w
        upale, więc jeśli zostawisz w bidonie to samo stężenie węglowodanów, w praktyce wciskasz
        więcej cukru do jelita, które ma akurat mniej krwi do pracy. Rozcieńczenie utrzymuje
        stężenie bliżej tego, co jelito spokojnie obsłuży, a jednocześnie pokrywa wyższe
        zapotrzebowanie na płyny.
      </p>
      <p style={articleTextStyle}>
        Warto też w upalne dni stawiać na płynne źródła węglowodanów o niższej osmolalności zamiast
        gęstych żeli. Żel to skoncentrowana dawka, którą jelito musi dopiero rozcieńczyć własnymi
        rezerwami płynów (chyba że popijesz go dużą ilością samej wody), a dobrze wymieszany bidon
        ma już łagodniejsze stężenie. Nie zapominaj też o sodzie: wraz z tempem pocenia w upale
        rośnie utrata sodu, więc razem z zapotrzebowaniem na płyny rośnie zapotrzebowanie na
        elektrolity (więcej o tym w{' '}
        <a href={faqHref('pl', 'sodium-electrolytes-cycling')} style={articleLinkStyle}>
          naszym artykule o sodzie i elektrolitach
        </a>
        ).
      </p>
      <p style={articleTextStyle}>
        Liczy się też aklimatyzacja do upału. Rowerzyści, którzy trenują w gorących warunkach przez
        jeden do dwóch tygodni, adaptują się: pocą się wydajniej, a ich jelito zwykle lepiej znosi
        stres cieplny podczas wysiłku. Ktoś, kto jeździ w upale od początku lata, poradzi sobie z
        gorącym dniem zupełnie inaczej niż ktoś, kto trafia na pierwszą falę upałów w sezonie —
        dlatego plan powinien uwzględniać Twoją realną aklimatyzację, a nie tylko temperaturę z
        prognozy.
      </p>
      <p style={articleTextStyle}>
        To nie oznacza, że przy zwykłym ciepłym dniu trzeba przebudowywać cały plan odżywiania. Ma
        to znaczenie głównie przy naprawdę upalnych, długich wyjazdach, gdzie kompromis między
        płynami a tolerancją jelita zaczyna dawać się we znaki. Carb Fueling przyjmuje temperaturę
        na trasie jako dane wejściowe i odpowiednio koryguje szacowane zapotrzebowanie na płyny,
        więc planując trening w upalny dzień, widzisz zapotrzebowanie i na płyny, i na węglowodany,
        a podaż możesz dostosować, zamiast zgadywać.
      </p>
      <p style={articleSourcesStyle}>
        Źródła:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/41138215/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Mougin i wsp., J Appl Physiol 2025
        </a>{' '}
        (upał obniża utlenianie węglowodanów egzogennych o ok. 20% nawet przy pełnym nawodnieniu,
        głównie przez słabsze wchłanianie jelitowe).
      </p>
      <p>
        <a href={appHref('pl')} style={articleLinkStyle}>
          Zaplanuj swój następny upalny wyjazd →
        </a>
      </p>
    </FaqLayout>
  );
}
