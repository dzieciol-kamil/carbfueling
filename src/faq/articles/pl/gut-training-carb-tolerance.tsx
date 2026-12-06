import { appHref, faqHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function GutTrainingCarbTolerancePl() {
  return (
    <FaqLayout lang="pl" slug="gut-training-carb-tolerance">
      <h1 style={articleH1Style}>
        Trening jelita: jak bezpiecznie zwiększać tolerancję na węglowodany
      </h1>
      <p style={articleTextStyle}>
        Zdolność jelita do wchłaniania węglowodanów podczas wysiłku nie jest stała: można ją
        wytrenować, podobnie jak mięsień. Regularne przyjmowanie węglowodanów na treningach uczy
        jelito szybciej transportować cukier przy jak najmniejszych wzdęciach i mniejszym ryzyku
        skurczów. Ta adaptacja wymaga jednak tygodni systematycznej pracy — nie da się jej „włączyć”
        rano przed startem, po prostu pijąc więcej.
      </p>
      <p style={articleTextStyle}>
        Tolerancję najbezpieczniej zwiększać stopniowo. Zacznij wyraźnie poniżej docelowej dawki
        godzinowej — dla większości rowerzystów rozsądnym punktem wyjścia jest ok. 30 g węglowodanów
        na godzinę. Potem powoli podnoś dawkę, o mniej więcej 5-10 g na godzinę co tydzień lub dwa,
        dając jelitu czas na adaptację przy każdym kroku, zanim pójdziesz wyżej. Rowerzyści, którzy
        od razu przechodzą na{' '}
        <a href={faqHref('pl', 'carb-transporter-mix')} style={articleLinkStyle}>
          ok. 90 g/h
        </a>{' '}
        bez takiego stopniowania, zamiast dodatkowej energii częściej dostają bóle brzucha, wzdęcia
        albo biegunkę.
      </p>
      <p style={articleTextStyle}>
        Ćwicz przy intensywności i na dystansie zbliżonym do tego, co czeka Cię na starcie, a nie
        tylko na spokojnych wyjazdach. Komfort jelita przy luźnym tempie nic nie mówi o tym, jak
        zniesie ono ciężki wysiłek. Wraz ze wzrostem intensywności organizm kieruje więcej krwi do
        pracujących mięśni, a mniej do układu trawiennego, więc ta sama dawka węglowodanów pod
        koniec ciężkiego wyścigu może być dużo trudniejsza do wchłonięcia niż podczas spokojnej
        jazdy treningowej.
      </p>
      <p style={articleTextStyle}>
        Trenuj też z dokładnie tymi produktami i tym miksem (stosunkiem maltodekstryny do fruktozy),
        których planujesz użyć na zawodach. Żel czy napój, który dobrze leży na treningu,
        niekoniecznie jest tym, którego faktycznie użyjesz na starcie — a zmiana produktu czy
        mieszanki w ostatniej chwili niweczy sens całego wcześniejszego przyzwyczajania jelita.
      </p>
      <p style={articleTextStyle}>
        Kłopot sprawia też zmęczenie smakowe: smak, który po godzinie jest świetny, po trzech czy
        czterech godzinach może być trudny do przełknięcia, więc warto to sprawdzić właśnie na
        długich treningach. Możesz pomyśleć o urozmaiceniu smaku, np.{' '}
        <a href={faqHref('pl', 'diy-flavor-additives')} style={articleLinkStyle}>
          przez zmianę dodatków smakowych
        </a>
        , albo zabrać coś neutralnego w smaku, np.{' '}
        <a href={faqHref('pl', 'rice-cake-bars')} style={articleLinkStyle}>
          rice cakes
        </a>
        .
      </p>
      <p style={articleTextStyle}>
        Zanim obwinisz same węglowodany, dobrze jest wykluczyć kilka częstych przyczyn problemów
        żołądkowo-jelitowych. Zbyt stężone bidony podnoszą osmolalność napoju, co ściąga wodę do
        jelita i może wywołać skurcze. Duża ilość tłuszczu, błonnika czy białka tuż przed
        intensywnym wysiłkiem lub w jego trakcie spowalnia trawienie i konkuruje o ten sam
        ograniczony przepływ krwi. Odwodnienie dodatkowo pogarsza wchłanianie węglowodanów. A samo
        przyjmowanie większej ilości węglowodanów na godzinę, niż wynosi aktualna, wytrenowana
        tolerancja jelita, spowoduje problemy nawet przy najlepiej skomponowanym produkcie.
      </p>
      <p style={articleTextStyle}>
        Kiedy znasz już swój aktualny, wytrenowany limit, planuj wokół niego zamiast zgadywać. Carb
        Fueling pokazuje Twój limit wchłaniania na bieżąco, gdy ustawiasz proporcję miksu w bidonie
        i żelu. Dopasuj ją do tego, co jelito faktycznie przećwiczyło, a potem ułóż harmonogram,
        który mieści się w tym limicie, zamiast przesadzać w dniu startu. Jakąkolwiek proporcję
        ustawisz, limit wchłaniania w Carb Fueling nie przekroczy jednak ok. 92 g/h. To świadomy,
        bezpieczny, stały próg wbudowany w aplikację, a nie twardy fizjologiczny sufit — nieliczne,
        bardzo dobrze wytrenowane jelita mogą go przekroczyć, ale dla zdecydowanej większości
        rowerzystów jest to rozsądna granica.
      </p>
      <p style={articleSourcesStyle}>
        Źródła:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/20466803/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cox i wsp., J Appl Physiol 2010
        </a>{' '}
        (28 dni treningu z wysoką dostępnością węglowodanów podniosło utlenianie węglowodanów
        egzogennych i wynik na czas o ok. 6%).
      </p>
      <p>
        <a href={appHref('pl')} style={articleLinkStyle}>
          Sprawdź swój limit wchłaniania →
        </a>
      </p>
    </FaqLayout>
  );
}
