import { faqHref, appHref } from '../../../urls';
import { FaqLayout, articleH1Style, articleLinkStyle, articleTextStyle } from '../../FaqLayout';

export default function BottleVsGelPl() {
  return (
    <FaqLayout lang="pl" slug="bottle-vs-gel">
      <h1 style={articleH1Style}>Bidon czy żel? Kiedy i co wybrać</h1>
      <p style={articleTextStyle}>
        Węglowodany możesz dostarczyć organizmowi na kilka sposobów: rozpuszczone w bidonie,
        skoncentrowane w żelu albo zjedzone jako zwykłe jedzenie. Każda forma ma swoje plusy i
        minusy. W dobrym planie żywieniowym nie wybierasz jednej z nich na cały wyścig, tylko
        dobierasz formę do momentu, w którym jej używasz.
      </p>
      <p style={articleTextStyle}>
        W tym przykładzie napój dostarcza przez całą trasę ok. 121 g węglowodanów. Do zaplanowanych
        165 g brakuje ok. 44 g. To dwa żele po 22 g węglowodanów, na 33. i 67. km.{' '}
        <a href={appHref('pl') + '100km/?example=ride'} style={articleLinkStyle}>
          Sprawdź, kiedy sięgnąć po żel na 100 km.
        </a>
      </p>
      <p style={articleTextStyle}>
        Bidon najłatwiej pije się na bieżąco. Popijasz w swoim tempie, a każdy łyk dostarcza od razu
        węglowodany i płyny, co jest bardzo wygodne w upale, kiedy i tak potrzebujesz jednego i
        drugiego. Problem w tym, że jeden bidon to jedno stężenie. Raz zmieszany, nie zmienisz go w
        trakcie jazdy, a gdy się skończy, uzupełnienie wymaga planu — sklepu albo pit stopu. Tę
        logistykę opisujemy osobno w artykule o{' '}
        <a href={faqHref('pl', 'bottle-refill-planning')} style={articleLinkStyle}>
          planowaniu uzupełniania bidonów
        </a>
        .
      </p>
      <p style={articleTextStyle}>
        Żele rozwiązują problem miejsca. Jedna saszetka jest mała i gęsta energetycznie, więc w
        kieszeni koszulki zmieścisz zapas na kilka godzin jazdy, praktycznie bez wagi i objętości.
        Dawkowanie jest precyzyjne: każda saszetka ma znaną, stałą ilość węglowodanów, więc nie
        zgadujesz, ile ich właśnie trafiło do organizmu. Minusem jest to, że żel jest
        skoncentrowany. Zjedzony sam, bez popicia wodą, może ciążyć w żołądku albo przejść przez
        jelita szybciej, niżby się chciało. Większość żeli najlepiej działa popita wodą. Do tego po
        każdej saszetce zostaje opakowanie, które musisz gdzieś schować, dopóki nie wyrzucisz go do
        kosza.
      </p>
      <p style={articleTextStyle}>
        O jedzeniu stałym często zapomina się przy planowaniu, a przecież sprawdza się świetnie na
        dłuższych, spokojniejszych odcinkach. Żucie i wolniejsze trawienie nie przeszkadzają, gdy
        intensywność jest odpowiednio niska, a zwykłe jedzenie daje smak i teksturę, których nie
        zapewnią same słodkie żele i napój izotoniczny. Na bardzo długich dystansach ta różnorodność
        ma duże znaczenie, bo przełamuje słodki posmak w ustach i pozwala dostarczać kolejne porcje
        węglowodanów, nawet gdy nie masz już ochoty na słodycze. Kłopot mogą sprawić intensywność i
        teren: trudno żuć i przełykać, jadąc mocno, a na technicznym, wyboistym terenie, gdzie obie
        ręce potrzebne są na kierownicy, jedzenie czegokolwiek robi się niewygodne.
      </p>
      <p style={articleTextStyle}>
        W praktyce większość rowerzystów łączy różne formy, zamiast wybierać jedną na cały wyścig.
        Stałą bazą jest bidon, popijany przez cały czas. Żel to szybkie doładowanie przed trudnym
        momentem, takim jak długi podjazd czy atak, kiedy chcesz szybko dostarczyć węglowodany bez
        odrywania się od jazdy na picie z bidonu. Jedzenie stałe wypełnia spokojne, równe odcinki,
        gdzie żucie nic nie kosztuje, a zmiana smaku pomaga przywrócić możliwość zjedzenia kolejnego
        żelu.
      </p>
      <p style={articleTextStyle}>
        W Carb Fueling możesz zaplanować wszystkie trzy formy naraz. Dodaj do planu bidon z
        węglowodanami, żel czy banana, a aplikacja pokaże Ci, czy taka kombinacja rzeczywiście
        pokrywa Twoje zapotrzebowanie na węglowodany w każdej godzinie, a nie tylko w sumie na całą
        trasę.
      </p>
      <p>
        <a href={appHref('pl')} style={articleLinkStyle}>
          Zbuduj plan łączący bidon, żel i jedzenie →
        </a>
      </p>
    </FaqLayout>
  );
}
