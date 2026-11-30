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
        Na długiej trasie nie zmieścisz w bidonach na starcie wszystkich węglowodanów i płynów,
        których będziesz potrzebować. Musisz zaplanować, gdzie uzupełnisz zapasy i co wtedy wlejesz
        do którego bidonu.
      </p>
      <p style={articleTextStyle}>
        Zacznij od całkowitego zapotrzebowania na węglowodany i płyny na całej trasie. Carb Fueling
        liczy je na podstawie trasy i warunków. Porównaj ten wynik z tym, ile realnie mieszczą Twoje
        bidony i inne pojemniki. Resztę uzupełnisz po drodze: w sklepie, na pit stopie albo przy
        źródle wody.
      </p>
      <img
        src={assetHref('/faq/bottle-refill-planning/shop-stops.png')}
        alt="Oś czasu trasy w Carb Fueling z punktami zaopatrzenia ustawionymi między uzupełnieniami bidonów."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        W każdym miejscu, w którym planujesz uzupełnić zapasy, dodaj punkt zaopatrzenia
        (stop/sklep). Carb Fueling podzieli wtedy cały zapas węglowodanów na porcje dla kolejnych
        odcinków między punktami, więc wiesz, ile proszku (mieszanki węglowodanowej), wody i
        produktów (żele, banany) zabrać ze sobą, a ile dokupić na trasie.
      </p>
      <p style={articleTextStyle}>
        Ustawiaj punkt tak, żeby dojeżdżać do niego z 15-20% zapasu w bidonach. Jeśli planujesz
        dotrzeć do sklepu z pustymi bidonami, każde opóźnienie (zamknięty sklep, wolniejsze tempo
        niż w planie) oznacza jazdę bez paliwa.
      </p>
      <p>
        <a href={appHref('pl')} style={articleLinkStyle}>
          Dodaj punkty zaopatrzenia do swojej trasy →
        </a>
      </p>
    </FaqLayout>
  );
}
