import { faqHref, appHref, assetHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleImgStyle,
  articleLinkStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function BonkCrisisPl() {
  return (
    <FaqLayout lang="pl" slug="bonk-crisis">
      <h1 style={articleH1Style}>Co się dzieje, gdy „łapiesz bombę” — i jak to przewidzieć</h1>
      <p style={articleTextStyle}>
        Bomba nie przychodzi nagle. To efekt luki, która przez całą trasę rośnie między
        węglowodanami, które spalasz, a tymi, które faktycznie dostarczasz.
      </p>
      <p style={articleTextStyle}>
        Mięśnie spalają węglowodany w tempie zależnym od wysiłku: im mocniej jedziesz, tym szybciej
        je spalają. Jelito dostarcza węglowodany we własnym tempie, ograniczonym limitem wchłaniania
        (zobacz{' '}
        <a href={faqHref('pl', 'carb-transporter-mix')} style={articleLinkStyle}>
          dlaczego nie wchłoniesz więcej niż ok. 90 g/h
        </a>
        ). Jeśli spalanie przez dłuższy czas przewyższa dostawy, kończą się zapasy glikogenu, czyli
        rezerwa węglowodanowa w mięśniach i wątrobie. Gdy rezerwa jest bliska zera, dochodzi do
        bomby: organizm nie utrzymuje mocy, tempo gwałtownie spada, a razem z nim koncentracja i
        koordynacja.
      </p>
      <img
        src={assetHref('/faq/bonk-crisis/supply-demand-gap.png')}
        alt="Wykres Carb Fueling pokazujący spadek podaży węglowodanów poniżej zapotrzebowania, z widoczną luką między liniami."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Sygnał ostrzegawczy widać, zanim to nastąpi: rosnąca luka między liniami „Zapotrzebowanie” a
        „Wchłonięte” na osi czasu. Carb Fueling rysuje obie linie podczas planowania trasy, więc
        widzisz otwierającą się lukę i możesz zareagować wcześniejszym posiłkiem, bardziej
        skoncentrowaną mieszanką węglowodanów albo trochę wolniejszym tempem, zanim zrobi się z tego
        kryzys.
      </p>
      <p>
        <a href={appHref('pl')} style={articleLinkStyle}>
          Zobacz swój wykres podaży i popytu →
        </a>
      </p>
    </FaqLayout>
  );
}
