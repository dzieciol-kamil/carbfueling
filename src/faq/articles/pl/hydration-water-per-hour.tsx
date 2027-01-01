import { appHref, faqHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function HydrationWaterPerHourPl() {
  return (
    <FaqLayout lang="pl" slug="hydration-water-per-hour">
      <h1 style={articleH1Style}>Ile wody na godzinę? Nawodnienie, temperatura i tempo pocenia</h1>
      <p style={articleTextStyle}>
        Nie ma jednej uniwersalnej liczby „pij X ml na godzinę”, która pasuje do każdego rowerzysty.
        Tempo pocenia różni się między ludźmi ogromnie — od ok. 0,5 do ponad 2,5 litra na godzinę.
        Zależy od budowy ciała, poziomu wytrenowania i aklimatyzacji do upałów, temperatury i
        wilgotności powietrza oraz intensywności jazdy. Dwie osoby na tej samej trasie, w tym samym
        tempie, mogą tracić zupełnie inne ilości płynów.
      </p>
      <p style={articleTextStyle}>
        Zważ się tuż przed treningiem i zaraz po nim. Od masy przed treningiem odejmij masę po nim
        (kg). Dodaj ilość wypitego płynu (l) i odejmij objętość oddanego moczu (l). Podziel wynik
        przez czas treningu w godzinach. Tak oszacujesz tempo pocenia w l/h. Ilość płynu do wypicia
        dobierz osobno. (
        <a
          href="https://www.nata.org/sites/default/files/2025-08/fluid_replacement_for_the_physically_active.pdf#page=7"
          style={articleLinkStyle}
        >
          NATA, tabela 2
        </a>
        ){' '}
        <a href={appHref('pl') + '100km/?example=ride'} style={articleLinkStyle}>
          Zobacz, jak rozłożyć picie na 100 km.
        </a>
      </p>
      <p style={articleTextStyle}>
        Temperatura i wilgotność podnoszą tempo pocenia niezależnie od siebie i robią to na różne
        sposoby. Wyższa temperatura po prostu zmusza organizm do produkcji większej ilości potu,
        żeby się chłodzić. Wilgotność sprawia, że ten pot mniej pomaga: chłodzenie zależy od
        odparowywania potu ze skóry, a w wilgotnym powietrzu odparowuje ono wolniej. Dlatego upalny
        i wilgotny dzień bywa cięższy od upalnego i suchego przy tej samej temperaturze na
        termometrze: pocisz się tak samo intensywnie, ale ten pot chłodzi Cię dużo słabiej.
      </p>
      <p style={articleTextStyle}>
        Stąd bierze się kompromis między nawodnieniem a stężeniem węglowodanów w bidonie. Jeśli
        mieszasz napój mocno, żeby trafić w wysoki cel węglowodanowy, ten sam bidon może pomieścić
        mniej czystego płynu. W upalny dzień taki skoncentrowany miks może nie dostarczyć
        wystarczającej ilości wody, by nadążyć za stratami potu. Wielu rowerzystów rozwiązuje to,
        wożąc w upalne dni dodatkowy bidon z samą wodą obok bidonu z węglowodanami, zamiast liczyć,
        że jeden bidon załatwi i nawodnienie, i paliwo.
      </p>
      <p style={articleTextStyle}>
        Nie trzeba na bieżąco uzupełniać każdego grama utraconego potu — niewielki deficyt płynów
        rozłożony na kilka godzin jest normalny i dobrze tolerowany. Problem zaczyna się, gdy ten
        deficyt zbytnio urośnie. Znaczne odwodnienie bezpośrednio pogarsza wyniki, a dodatkowo
        spowalnia opróżnianie żołądka, przez co węglowodany, które właśnie pijesz albo jesz,
        wchłaniają się wolniej dokładnie wtedy, gdy najbardziej ich potrzebujesz.
      </p>
      <p style={articleTextStyle}>
        Naturalną jednostką tego deficytu jest procent masy ciała, bo w takiej jednostce podają
        wyniki wszystkie badania, a do tego ten sam litr znaczy zupełnie co innego dla
        55-kilogramowej biegaczki niż dla 95-kilogramowego kolarza. Dla kolarza o masie 75 kg litr
        niedoboru to około 1,3% masy ciała. Mniej więcej do 2% dowody na wiarygodne pogorszenie
        wyników są słabe, a o sam próg 2% toczy się rzeczywisty spór: część zaślepionych badań nie
        znajduje przy 2–3% żadnego efektu, inne znajdują przy tej samej liczbie wyraźny spadek.
        Traktuj to jako strefę ostrzegawczą, a nie ostrą granicę.
      </p>
      <p style={articleTextStyle}>
        Ważniejsze od samej liczby są warunki, w jakich zbierasz ten deficyt. Sawka, Cheuvront i
        Kenefick (2015) pokazali, że koszt odwodnienia jest zaniedbywalny, dopóki temperatura skóry
        nie przekroczy około 27 °C — w ich zestawieniu literatury żadne badanie w chłodzie (2–10 °C)
        nie wykazało pogorszenia, a powyżej 25 °C wykazało je 8 z 9. Ten sam deficyt 2% kosztuje Cię
        prawie nic w chłodny dzień i kilka procent wyniku w prawdziwym upale. Dlatego Carb Fueling
        ocenia ten sam niedobór inaczej w zależności od ustawionej temperatury: przy 20 °C i mniej
        pasek zostaje zielony aż do 2,5% masy ciała, a przy 30 °C i więcej już tylko do 1,2%.
      </p>
      <p style={articleTextStyle}>
        Drugi koniec skali jest rzadszy, ale groźniejszy. Picie ponad straty potu rozcieńcza{' '}
        <a href={faqHref('pl', 'sodium-electrolytes-cycling')} style={articleLinkStyle}>
          sód we krwi
        </a>{' '}
        i prowadzi do hiponatremii wysiłkowej. W całej tej dziedzinie to jedyne ostre zagrożenie z
        udokumentowaną drogą do szpitala, a dopada ono zwykle wolniejszych uczestników długich
        imprez, pijących na każdym punkcie „na zapas”. Z tego powodu pasek nawodnienia robi się
        czerwony również przy wyraźnym nadmiarze: za wypicie więcej, niż tracisz, nie ma nagrody.
      </p>
      <p style={articleTextStyle}>
        Carb Fueling bierze temperaturę ustawioną dla Twojej trasy oraz intensywność jazdy i na tej
        podstawie szacuje zapotrzebowanie na płyny w ml na godzinę razem z planem węglowodanowym,
        więc nie musisz zgadywać ani robić własnego testu z wagą w trakcie jazdy. Liczba nad paskiem
        nawodnienia to bilans płynów w % masy ciała: minus oznacza niedobór, plus — picie ponad to,
        co wypocisz.
      </p>
      <p style={articleSourcesStyle}>
        Źródła:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/26553489/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sawka, Cheuvront, Kenefick, Sports Med 2015
        </a>{' '}
        (próg 27°C temperatury skóry, powyżej którego odwodnienie zaczyna wpływać na wynik).
      </p>
      <p>
        <a href={appHref('pl')} style={articleLinkStyle}>
          Zaplanuj płyny i węglowodany razem →
        </a>
      </p>
    </FaqLayout>
  );
}
