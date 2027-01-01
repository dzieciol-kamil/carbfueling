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
        Quando per un giro non bastano un paio di borracce di mix, non puoi portare nelle borracce
        tutta la scorta di carboidrati fin dalla partenza. Ti servono punti di rifornimento e un
        piano su cosa mettere in ogni borraccia quando ci arrivi.
      </p>
      <p style={articleTextStyle}>
        Esempio per 100 km. Parti con due borracce da 720 ml, una con acqua e una con una bevanda a
        base di carboidrati. Al km 50 le riempi entrambe.{' '}
        <a href={appHref('it') + '100km/?example=ride'} style={articleLinkStyle}>
          Vedi i rifornimenti sul percorso di 100 km.
        </a>
      </p>
      <p style={articleTextStyle}>
        Parti dal tuo fabbisogno totale di carboidrati e liquidi per l'intera distanza (Carb Fueling
        calcola entrambi dal percorso e dalle condizioni). Confrontalo con quanto possono contenere
        davvero i tuoi contenitori. Quello che manca deve arrivare da qualche parte lungo la strada:
        un negozio, un punto di ristoro o una fontanella.
      </p>
      <img
        src={assetHref('/faq/bottle-refill-planning/shop-stops.png')}
        alt="Linea temporale del percorso in Carb Fueling con i segnalini delle soste posizionati tra una ricarica e l'altra delle borracce."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Puoi aggiungere una sosta in ogni punto di rifornimento sul tuo percorso. Poi puoi
        posizionare a mano le ricariche delle borracce su queste soste oppure usare il pulsante
        «Suggerisci un piano», che può pianificarle lì. Per ogni riempimento Carb Fueling mostra,
        anche nella versione stampata, quanti grammi di polvere (il tuo mix) misurare e quanta acqua
        aggiungere. I prodotti (gel, banane) che comprerai lungo il percorso puoi segnarli come
        «alla sosta».
      </p>
      <p style={articleTextStyle}>
        Aggiungi le soste prima che un divario diventi troppo grande, non dopo. Ricaricare quando
        resta il 15-20% di scorta rientra nel piano; farlo allo 0% è una crisi.
      </p>
      <p>
        <a href={appHref('it')} style={articleLinkStyle}>
          Aggiungi soste al tuo percorso →
        </a>
      </p>
    </FaqLayout>
  );
}
