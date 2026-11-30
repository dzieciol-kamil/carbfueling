import { faqHref, appHref } from '../../../urls';
import { FaqLayout, articleH1Style, articleLinkStyle, articleTextStyle } from '../../FaqLayout';

export default function HoneySugarDiyMixPl() {
  return (
    <FaqLayout lang="pl" slug="honey-sugar-diy-mix">
      <h1 style={articleH1Style}>
        Miód albo cukier zamiast gotowego proszku: czy to działa tak samo dobrze?
      </h1>
      <p style={articleTextStyle}>
        W większości przypadków działa niemal identycznie. Zwykły cukier (sacharoza) i miód
        dostarczają jelitu mieszankę glukozy i fruktozy, czyli to samo, co gotowy napój izotoniczny.
        Działa tu mechanizm opisany w artykule{' '}
        <a href={faqHref('pl', 'carb-transporter-mix')} style={articleLinkStyle}>
          dlaczego nie wchłoniesz więcej niż ok. 90 g węglowodanów na godzinę
        </a>
        : jelito ma dwoje osobnych "drzwi" na cukier, a użycie obu naraz podnosi Twój sufit
        wchłaniania.
      </p>
      <p style={articleTextStyle}>
        Cząsteczka sacharozy składa się z jednej reszty glukozy i jednej reszty fruktozy. Enzym
        jelitowy sacharaza rozbija to wiązanie niemal natychmiast i uwalnia wolną glukozę i wolną
        fruktozę w proporcji zbliżonej do 1:1. Organizm zamienia więc zwykły cukier w tę samą
        kombinację glukozy i fruktozy, na której bazują napoje sportowe.
      </p>
      <p style={articleTextStyle}>
        Miód pod względem chemicznym jest trochę inny: zawiera głównie wolną glukozę i fruktozę,
        które nie są ze sobą połączone jak w sacharozie. Dokładna proporcja zależy od źródła
        nektaru, ale zwykle jest bliska 1:1, z lekką przewagą fruktozy. Przy wchłanianiu miód
        zachowuje się więc podobnie do zwykłego cukru.
      </p>
      <p style={articleTextStyle}>
        Inaczej jest z samą maltodekstryną albo dekstrozą (glukozą) w proszku, którą część
        rowerzystów wsypuje do bidonu jako proste i tanie paliwo. Taki miks korzysta tylko z drzwi
        dla glukozy. Bez względu na to, ile wypijesz, utkniesz przy ok. 60 g na godzinę, a nadmiar
        cukru zalega w żołądku. Cukier i miód korzystają z obu drzwi naraz, tak samo jak gotowa
        mieszanka dwuskładnikowa.
      </p>
      <p style={articleTextStyle}>
        Przy domowym miksie tracisz wygodę i powtarzalność dawki. Miarka gotowego produktu za każdym
        razem daje tę samą ilość, a przy ręcznym ważeniu cukru czy miodu łatwiej o błąd. Gotowe
        mieszanki są też zwykle testowane pod kątem osmolalności, czyli stężenia roztworu, żeby
        organizm nie musiał ściągać do jelita dodatkowej wody, by je wchłonąć. Zbyt stężony domowy
        miks może wywołać wzdęcia i skurcze, więc trzymaj umiarkowane stężenie i przetestuj je na
        treningu przed długim wyścigiem.
      </p>
      <p style={articleTextStyle}>
        Domowy miks jest dużo tańszy, a wchłania się podobnie, więc dla wielu rowerzystów to
        rozsądny wybór. W narzędziu do mieszania w Carb Fueling są gotowe presety "cukier" i "miód"
        obok standardowej proporcji glukoza-fruktoza, więc oba warianty zaplanujesz z tą samą
        matematyką wchłaniania.
      </p>
      <p>
        <a href={appHref('pl')} style={articleLinkStyle}>
          Wypróbuj presety cukru i miodu →
        </a>
      </p>
    </FaqLayout>
  );
}
