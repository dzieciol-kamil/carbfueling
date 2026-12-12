import { faqHref, appHref } from '../../../urls';
import { FaqLayout, articleH1Style, articleLinkStyle, articleTextStyle } from '../../FaqLayout';

export default function Fueling100kmVs300kmPl() {
  return (
    <FaqLayout lang="pl" slug="fueling-100km-vs-300km">
      <h1 style={articleH1Style}>Fueling na 100 km vs. 300 km: co się zmienia w strategii</h1>
      <p style={articleTextStyle}>
        Trasa 300 km to nie jest po prostu „100 km razy trzy”. Wraz z liczbą godzin na siodełku
        zmienia się to, co faktycznie ogranicza Twoje tempo, a plan fuelingu dobry na jeden dystans
        może zupełnie zawieść na drugim.
      </p>
      <p style={articleTextStyle}>
        Na krótszym wyjeździe (2-4 godziny, czyli mniej więcej tyle, ile zajmuje 100 km w
        umiarkowanym tempie) głównym ograniczeniem jest{' '}
        <a href={faqHref('pl', 'carb-transporter-mix')} style={articleLinkStyle}>
          limit wchłaniania
        </a>{' '}
        jelita. Niezależnie od tego, ile zjesz, jelito przepuści tylko określoną liczbę gramów
        węglowodanów na godzinę. Na szczęście przy kilku godzinach zmęczenie układu pokarmowego
        jeszcze się nie kumuluje, więc większość rowerzystów może utrzymać podaż blisko górnej
        granicy swojego wytrenowanego zakresu przez cały wyjazd. Główne ryzyko polega na tym, że
        węglowodanów zabraknie za wcześnie i nogi odczują to na ostatnich kilometrach.
      </p>
      <p style={articleTextStyle}>
        Przy jeździe ultra, czyli 8 godzinach i więcej (tyle może trwać dzień z trasą 300 km),
        sytuacja wygląda już inaczej. Całkowity wydatek energetyczny w ciągu dnia jest ogromny, ale
        średnia intensywność naturalnie spada, im dłużej jesteś w trasie. Niższa intensywność
        oznacza, że organizm potrzebuje trochę mniej węglowodanów na godzinę niż wcześniej, a to
        nieco łagodzi problem samego limitu wchłaniania. Większym wyzwaniem stają się za to inne
        rzeczy: godziny ciągłego jedzenia i picia męczą żołądek, a ten sam żel czy napój, który
        smakował dobrze w drugiej godzinie, w ósmej potrafi być nie do przełknięcia (czasem mówi się
        o zmęczeniu smakowym). Zwykłe jedzenie i słone przekąski, takie jak{' '}
        <a href={faqHref('pl', 'rice-cake-bars')} style={articleLinkStyle}>
          ciastka ryżowe
        </a>
        , kanapki czy słone smakołyki, zaczynają mieć dużo większe znaczenie, po prostu dlatego, że
        dają podniebieniu odpocząć.
      </p>
      <p style={articleTextStyle}>
        Z dystansem inaczej rośnie też logistyka. Wyjazd na 100 km często da się zrobić w pełni z
        własnych zapasów — wszystko wozisz w bidonach i kieszeniach od startu i nigdzie nie musisz
        się zatrzymywać. Przy 300 km to zwykle się nie uda: nikt nie zabiera ze sobą jedzenia i
        picia na 8 i więcej godzin już od startu. Jazdy ultra opierają się na zaplanowanym
        zaopatrzeniu, więc warto{' '}
        <a href={faqHref('pl', 'bottle-refill-planning')} style={articleLinkStyle}>
          rozpisać sobie punkty uzupełniania
        </a>{' '}
        z wyprzedzeniem, zamiast liczyć na przypadkowy sklep po drodze.
      </p>
      <p style={articleTextStyle}>
        Tempo i zmęczenie działają na Ciebie razem, dlatego jedna stała liczba gramów węglowodanów
        na godzinę tego nie odda. Kiedy w końcówce długiej trasy zwalniasz, zapotrzebowanie na
        węglowodany spada wraz z intensywnością, ale zmęczenie potrafi w tym samym czasie odebrać
        apetyt i spowolnić trawienie.
      </p>
      <p style={articleTextStyle}>
        Przy naprawdę długich wyzwaniach (zawodach ultra, bikepackingach ciągnących się po nocach)
        dochodzą jeszcze sen i ciemność. Dyscyplina jedzenia i picia łatwo się rozjeżdża, gdy dopada
        Cię zmęczenie, a zaplanowaną przekąskę łatwo przegapić, gdy jedziesz w półśnie. Dawkowanie
        węglowodanów na nocne godziny dobrze jest rozpisać z wyprzedzeniem, zamiast polegać na
        własnej pamięci, kiedy myślisz tylko o łóżku i poduszce.
      </p>
      <p style={articleTextStyle}>
        W Carb Fueling możesz zaplanować wyjazd na podstawie czasu jazdy albo trasy z tempem, więc
        to samo narzędzie sprawdzi się i przy 3-godzinnej przejażdżce, i przy całodniowej jeździe
        ultra — wystarczy opisać planowany wysiłek i odpowiednio się do niego przygotować.
      </p>
      <p>
        <a href={appHref('pl')} style={articleLinkStyle}>
          Zaplanuj swoją trasę, krótką czy długą →
        </a>
      </p>
    </FaqLayout>
  );
}
