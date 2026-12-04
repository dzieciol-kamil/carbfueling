import { appHref, assetHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleImgStyle,
  articleLinkStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function BottleRefillPlanningIt() {
  return (
    <FaqLayout lang="it" slug="bottle-refill-planning">
      <h1 style={articleH1Style}>Pianificare le ricariche delle borracce su un giro lungo</h1>
      <p style={articleTextStyle}>
        Quando un giro supera il contenuto di un paio di borracce di mix, non puoi portare nelle
        borracce tutta la scorta di carboidrati dalla partenza. Ti servono punti di rifornimento — e
        un piano su cosa mettere in ogni borraccia quando ci arrivi.
      </p>
      <p style={articleTextStyle}>
        Parti dal tuo fabbisogno totale di carboidrati e liquidi per l'intera distanza (Carb Fueling
        calcola entrambi dal percorso e dalle condizioni). Confrontalo con quanto possono contenere
        davvero le tue borracce e flask. Qualsiasi differenza deve arrivare da qualche parte lungo
        la strada — un negozio, una tappa di supporto, una fontanella.
      </p>
      <img
        src={assetHref('/faq/bottle-refill-planning/shop-stops.png')}
        alt="Linea temporale del percorso in Carb Fueling con i segnalini delle tappe posizionati tra una ricarica e l'altra delle borracce."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Puoi posizionare una «tappa» a ogni punto di rifornimento sul tuo percorso. Poi puoi
        posizionare a mano le ricariche delle borracce su queste tappe oppure usare il pulsante
        «Suggerisci un piano», che può pianificarle lì. Per ogni riempimento Carb Fueling mostra,
        anche nella versione stampata, quanti grammi di polvere (il tuo mix) misurare e quanta acqua
        aggiungere, e i prodotti (gel, banane) che comprerai lungo il percorso puoi segnarli come
        «alla sosta».
      </p>
      <p style={articleTextStyle}>
        Metti le tappe prima che un divario diventi troppo grande, non dopo: ricaricare quando resta
        il 15-20% di scorta è un piano, ricaricare allo 0% è una crisi.
      </p>
      <p>
        <a href={appHref('it')} style={articleLinkStyle}>
          Aggiungi tappe al tuo percorso →
        </a>
      </p>
    </FaqLayout>
  );
}
