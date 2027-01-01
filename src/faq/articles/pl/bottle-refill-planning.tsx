import { appHref, assetHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleImgStyle,
  articleLinkStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function BottleRefillPlanningPl() {
  return (
    <FaqLayout lang="pl" slug="bottle-refill-planning">
      <h1 style={articleH1Style}>Jak zaplanować uzupełnianie bidonów na długiej trasie</h1>
      <p style={articleTextStyle}>
        Na dłuższej trasie to, co wieziesz w paru bidonach, już nie wystarczy: nie zmieścisz w nich
        na starcie całego zapasu węglowodanów. Potrzebujesz punktów, w których uzupełnisz zapasy, i
        pomysłu, co wtedy wlejesz do którego bidonu.
      </p>
      <p style={articleTextStyle}>
        Przykład na 100 km. Na starcie masz dwa bidony po 720 ml. W jednym jest woda, w drugim napój
        węglowodanowy. Na 50. km napełniasz oba ponownie.{' '}
        <a href={appHref('pl') + '100km/?example=ride'} style={articleLinkStyle}>
          Zobacz napełnienia na trasie 100 km.
        </a>
      </p>
      <p style={articleTextStyle}>
        Zacznij od całkowitego zapotrzebowania na węglowodany i płyny na całej trasie. Carb Fueling
        liczy je na podstawie trasy i warunków. Porównaj je z tym, ile realnie pomieszczą Twoje
        pojemniki. Brakującą część musisz uzupełnić po drodze: w sklepie, na pit stopie albo przy
        źródle wody.
      </p>
      <img
        src={assetHref('/faq/bottle-refill-planning/shop-stops.png')}
        alt="Oś czasu trasy w Carb Fueling z punktami zaopatrzenia ustawionymi między uzupełnieniami bidonów."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        W każdym miejscu, w którym planujesz uzupełnić zapasy, możesz dodać punkt zaopatrzenia
        (postój/sklep). Potem możesz ręcznie ustawić dolewki bidonów na tych postojach albo użyć
        przycisku „Zaproponuj plan”, który może je tam rozplanować. Dla każdego napełnienia Carb
        Fueling pokazuje, także na wydruku, ile gramów proszku (mieszanki węglowodanowej) odmierzyć
        i ile wody wlać, a produkty (żele, banany), które kupisz po drodze, możesz oznaczyć jako „na
        postoju”.
      </p>
      <p style={articleTextStyle}>
        Dodawaj punkty, zanim luka zrobi się zbyt duża. Uzupełnienie przy 15-20% zapasu mieści się w
        planie, a przy zerowym zapasie oznacza już kryzys.
      </p>
      <p>
        <a href={appHref('pl')} style={articleLinkStyle}>
          Dodaj punkty zaopatrzenia do swojej trasy →
        </a>
      </p>
    </FaqLayout>
  );
}
