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
        dostarczają jelitu mieszankę glukozy i fruktozy, czyli dokładnie to, co próbuje osiągnąć
        gotowy napój izotoniczny. Stoi za tym ten sam mechanizm, który opisujemy w artykule{' '}
        <a href={faqHref('pl', 'carb-transporter-mix')} style={articleLinkStyle}>
          dlaczego nie wchłoniesz więcej niż ok. 90 g węglowodanów na godzinę
        </a>
        : jelito ma dwoje osobnych „drzwi” na cukier, a użycie obu naraz podnosi Twój limit
        wchłaniania.
      </p>
      <p style={articleTextStyle}>
        Zwykły cukier to sacharoza, cząsteczka złożona z jednej reszty glukozy i jednej reszty
        fruktozy, połączonych ze sobą. Sacharaza, enzym w jelicie, rozbija to wiązanie niemal
        natychmiast i uwalnia wolną glukozę oraz wolną fruktozę w proporcji zbliżonej do 1:1. Choć
        na etykiecie sacharoza wygląda jak „zwykły cukier”, organizm i tak zamienia ją w tę samą
        kombinację glukoza-fruktoza, na której bazują napoje sportowe.
      </p>
      <p style={articleTextStyle}>
        Miód pod względem chemicznym jest trochę inny. Zawiera w większości już wolną glukozę i
        fruktozę, niepołączone ze sobą tak jak w sacharozie. Dokładna proporcja zależy od źródła
        nektaru, ale zwykle, przy lekkiej przewadze fruktozy, jest bliska podziałowi 1:1, jaki w
        praktyce daje cukier. To wystarczająco blisko, żeby miód zachowywał się przy wchłanianiu
        podobnie do zwykłego cukru.
      </p>
      <p style={articleTextStyle}>
        Porównaj to z samą maltodekstryną albo dekstrozą (glukozą) w proszku, którą część
        rowerzystów wsypuje do bidonu, myśląc, że to proste i tanie paliwo. Taki miks otwiera tylko
        drzwi od glukozy. Utkniesz przy ok. 60 g na godzinę, nawet jeśli wypijesz więcej, a nadmiar
        cukru zalega w żołądku. Domowy miks z cukru albo miodu ma tu przewagę: otwiera naraz jedne i
        drugie drzwi, tak samo jak gotowa mieszanka dwuskładnikowa.
      </p>
      <p style={articleTextStyle}>
        Przy domowym miksie tracisz wygodę i powtarzalność dawki. Miarka z gotowego produktu za
        każdym razem daje tę samą ilość, a przy ręcznym ważeniu cukru czy miodu łatwiej o drobny
        błąd. Gotowe mieszanki są też zwykle testowane pod kątem osmolalności, czyli stężenia
        roztworu, żeby przy ich wchłanianiu nie trzeba było ściągać do jelita dodatkowej wody. Zbyt
        stężony domowy miks może wywołać dokładnie te wzdęcia i skurcze, których chcesz uniknąć,
        więc trzymaj się umiarkowanego stężenia i przetestuj je na treningu, zanim zdasz się na nie
        w długim wyścigu.
      </p>
      <p style={articleTextStyle}>
        Nic z tego nie sprawia, że domowy miks jest gorszą opcją. Dla wielu rowerzystów to realna i
        dużo tańsza alternatywa: węglowodany pochodzą z innego źródła, a wynik nie jest słabszy.
        Dlatego w narzędziu do mieszania w Carb Fueling znajdziesz gotowe presety „cukier” i „miód”
        obok standardowej proporcji glukoza-fruktoza, żeby przy obu opcjach móc planować według tych
        samych obliczeń wchłaniania.
      </p>
      <p>
        <a href={appHref('pl')} style={articleLinkStyle}>
          Wypróbuj presety cukru i miodu →
        </a>
      </p>
    </FaqLayout>
  );
}
