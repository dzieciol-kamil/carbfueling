import { faqHref, appHref, assetHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleImgStyle,
  articleLinkStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function WhatTheChartShowsPl() {
  return (
    <FaqLayout lang="pl" slug="what-the-chart-shows">
      <h1 style={articleH1Style}>Co właściwie pokazuje wykres: od bidonu do krwiobiegu</h1>
      <p style={articleTextStyle}>
        Wykres pokazuje to, co planujesz zjeść albo wypić w danym miejscu trasy: żel, łyk wody czy
        izo z bidonu, banan na przystanku. Wykres zapisuje to dokładnie tam, gdzie ma się wydarzyć
        na trasie, a nie jako jedną sumę dla całej jazdy.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/intake-vessels.jpg')}
        alt="Wpisy bidonu i żelu na liście planu w Carb Fueling, każdy z opisaną zawartością i ilością."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Jedzenie i picie nie zamieniają się w paliwo w chwili, gdy trafiają do ust. Najpierw lądują
        w żołądku i jelicie, gdzie trawią się stopniowo. Od zjedzenia czegoś do momentu, w którym
        organizm może to wykorzystać, mija realny czas. Wykres pokazuje cały ten proces: węglowodany
        chwilę czekają w żołądku, zamiast stawać się dostępne od razu po przełknięciu.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/gut-strip.jpg')}
        alt="Pasek zawartości żołądka na górze wykresu, który wypełnia się i opróżnia w miarę trawienia."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Bez względu na to, ile zjesz, jelito wpuści do krwiobiegu tylko ograniczoną ilość
        węglowodanów na godzinę. Ta granica to limit wchłaniania i na wykresie widać go jako poziomą
        linię ograniczenia. Przy dobrej mieszance glukozowo-fruktozowej ten sufit dla większości
        rowerzystów wynosi ok. 90 g na godzinę. Zobacz,{' '}
        <a href={faqHref('pl', 'carb-transporter-mix')} style={articleLinkStyle}>
          dlaczego ten sufit istnieje i jak mieszanie cukrów go podnosi
        </a>
        . Zjedzenie więcej, niż wynosi limit, nic nie daje: nadmiar dłużej zalega w żołądku.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/absorption-cap.jpg')}
        alt="Płaska, kropkowana linia limitu wchłaniania nad rosnącymi liniami zapotrzebowania i wchłoniętych."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Przerywana linia to „zapotrzebowanie”. Pokazuje, ile węglowodanów wymaga od Ciebie trasa w
        danej godzinie, zależnie od intensywności wysiłku. Przy wczytanym pliku GPX i włączonym
        profilu GPX wjedź na stromy podjazd, a linia rośnie; zjedź z drugiej strony, a spada.
      </p>
      <p style={articleTextStyle}>
        Naprzeciw niej stoi „wchłonięte”, czyli ile węglowodanów organizm faktycznie przyjął i może
        wykorzystać. Tę ilość ograniczają jednocześnie dwie rzeczy: to, ile zjesz, i limit
        wchłaniania. Nawet dobrze odżywiony rowerzysta nie przesunie linii wchłoniętych węglowodanów
        ponad limit. Przy czytaniu tego wykresu najważniejsze jest, żeby śledzić obie linie
        (zapotrzebowania i wchłoniętych) obok siebie, godzina po godzinie.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/need-absorbed.jpg')}
        alt="Linie zapotrzebowania i wchłoniętych razem, z zacieniowaną luką między nimi pokazującą niedobór."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Gdy wchłonięte spadają poniżej zapotrzebowania na jakimś odcinku trasy, luka między liniami
        jest zaznaczana jako niedobór. Właśnie tu ryzyko złapania bomby narasta po cichu: nie w
        jednym dramatycznym momencie, tylko minuta po minucie, kilometr po kilometrze. Zobacz,{' '}
        <a href={faqHref('pl', 'bonk-crisis')} style={articleLinkStyle}>
          co się dzieje, gdy taka luka trwa zbyt długo
        </a>{' '}
        — w ten sposób mały, zignorowany niedobór zamienia się w realny kryzys na rowerze.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/deficit.jpg')}
        alt="Zbliżenie na zacieniowaną lukę niedoboru między liniami zapotrzebowania i wchłoniętych na początku trasy."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Płyny mają własną parę linii: wypite płyny kontra utrata z potem. Czytasz je jak linie
        węglowodanów, ale w widoku nawodnienia nie ma paska żołądka, a limit wchłaniania nie jest
        sufitem. Linia wypitych płynów może go przekroczyć i wtedy robi się żółta, potem
        pomarańczowa i czerwona.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/fluid-lines.png')}
        alt="Linie wypitych płynów i utraty z potem w widoku nawodnienia na wykresie."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Wykres pokazuje cały ten proces wprost, zamiast jednej liczby, żeby zamienić pytanie „Czy
        dziś zjadłem wystarczająco?”, na które odpowiadasz dopiero po jeździe, w coś, co widzisz z
        wyprzedzeniem, godziny naprzód, i możesz jeszcze naprawić.
      </p>
      <p>
        <a href={appHref('pl')} style={articleLinkStyle}>
          Zobacz swoją linię odżywiania →
        </a>
      </p>
    </FaqLayout>
  );
}
