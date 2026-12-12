import { faqHref, appHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function PacePowerAbsorptionPl() {
  return (
    <FaqLayout lang="pl" slug="pace-power-absorption">
      <h1 style={articleH1Style}>Czy tempo lub moc wpływają na to, ile możesz wchłonąć?</h1>
      <p style={articleTextStyle}>
        Łatwo pomylić dwie różne rzeczy: ile węglowodanów spalasz podczas wysiłku, a ile zdoła
        wchłonąć jelito. Te dwie wartości nie rosną razem. Zapotrzebowanie, czyli to, ile
        węglowodanów na godzinę potrzebuje organizm, rośnie wprost proporcjonalnie do intensywności
        jazdy. Wchłanianie, czyli to, ile węglowodanów na godzinę rzeczywiście przyjmie jelito,
        zależy głównie od zupełnie innego mechanizmu i nie zmienia się w ten sam sposób.
      </p>
      <p style={articleTextStyle}>
        Ustawienie intensywności w Carb Fueling (niska, średnia, wysoka) zmienia przede wszystkim
        zapotrzebowanie: razem z dyscypliną i czasem jazdy decyduje, ile węglowodanów na godzinę
        zaplanuje aplikacja. To jednak tylko połowa sprawy. Druga połowa to osobny limit
        wchłaniania, wyznaczany przez transportery cukru w ścianie jelita i opisany w artykule o
        tym,{' '}
        <a href={faqHref('pl', 'carb-transporter-mix')} style={articleLinkStyle}>
          dlaczego nie wchłoniesz więcej niż ok. 90 g węglowodanów na godzinę
        </a>
        .
      </p>
      <p style={articleTextStyle}>
        Może to zaskakiwać, ale w praktyce limit wchłaniania pozostaje mniej więcej stały w
        większości zakresu intensywności, w jakim jeździsz. Czy jedziesz spokojnie, czy solidnym
        tempem, jelito nadal przepuszcza ok. 60 g/h z jednego źródła węglowodanów albo do ok. 90 g/h
        przy dobrej mieszance glukozowo-fruktozowej. Mocniejsza jazda podnosi zapotrzebowanie, ale
        nie zwiększa automatycznie tego, ile zdołasz przyjąć.
      </p>
      <p style={articleTextStyle}>
        To się zmienia dopiero na samym skraju skali wysiłku. Powyżej mniej więcej 80-90% wysiłku
        maksymalnego (ostre sprinty albo wyścig na progu lub mocniej) organizm kieruje krew z dala
        od jelita, w stronę pracujących mięśni i skóry. Mniej krwi docierającej do jelita oznacza
        wolniejsze opróżnianie żołądka i wolniejsze wchłanianie. Przy naprawdę maksymalnym wysiłku
        limit wchłaniania może się obniżyć dokładnie wtedy, gdy zapotrzebowanie jest najwyższe. Ten
        rozjazd w sporej mierze tłumaczy, dlaczego bardzo ciężkie wysiłki tak często kończą się
        problemami żołądkowymi.
      </p>
      <p style={articleTextStyle}>
        Większość jazd wytrzymałościowych (spokojnych, o umiarkowanej lub dużej intensywności,
        wielogodzinnych) nigdy nie sięga tej skrajnej strefy. Dlatego przy nich możesz spokojnie
        zakładać, że Twój wytrenowany limit wchłaniania utrzyma się przez całą trasę. Prawdziwe
        trudności zaczynają się przy wyścigu na bardzo wysokiej, długo utrzymywanej intensywności.
        Nie chodzi przy tym tylko o wyższe zapotrzebowanie: zdolność do wchłaniania węglowodanów
        może się wtedy skurczyć w najgorszym możliwym momencie.
      </p>
      <p style={articleTextStyle}>
        To jeden z powodów, dla których{' '}
        <a href={faqHref('pl', 'gut-training-carb-tolerance')} style={articleLinkStyle}>
          trening jelita
        </a>{' '}
        powinien obejmować też sesje przy intensywności zbliżonej do wyścigowej, a nie tylko
        spokojne wyjazdy. To, jak dobrze tolerujesz węglowodany przy luźnym tempie, niewiele mówi o
        tym, jak zniesiesz je podczas ciężkiego wyścigu. Jak je zniesiesz na wyścigu, pokazuje
        dopiero test przy intensywności, z jaką faktycznie wystartujesz.
      </p>
      <p style={articleTextStyle}>
        Carb Fueling pokazuje obie te wielkości obok siebie: ustawienie intensywności decyduje o
        zapotrzebowaniu na węglowodany, a proporcja miksu wyznacza limit tego, ile możesz wchłonąć.
        Przy wysokiej intensywności aplikacja dodatkowo obniża ten limit. Na takim zestawieniu od
        razu widać, kiedy plan wymaga od jelita więcej, niż ono zdoła dostarczyć.
      </p>
      <p style={articleSourcesStyle}>
        Źródła:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/28589631/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Costa i wsp., Aliment Pharmacol Ther 2017
        </a>{' '}
        (przegląd systematyczny: przy wysokiej intensywności wysiłku krew jest kierowana z dala od
        jelita, co spowalnia opróżnianie żołądka i wchłanianie).
      </p>
      <p>
        <a href={appHref('pl')} style={articleLinkStyle}>
          Zobacz swoje zapotrzebowanie i limit wchłaniania razem →
        </a>
      </p>
    </FaqLayout>
  );
}
