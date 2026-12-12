import { faqHref, appHref } from '../../../urls';
import { FaqLayout, articleH1Style, articleLinkStyle, articleTextStyle } from '../../FaqLayout';

export default function Fueling100kmVs300kmIt() {
  return (
    <FaqLayout lang="it" slug="fueling-100km-vs-300km">
      <h1 style={articleH1Style}>Fueling per 100 km vs. 300+ km: cosa cambia davvero</h1>
      <p style={articleTextStyle}>
        Un giro di 100 km e uno di 300 km non sono «la stessa cosa, tre volte più lunga». Ciò che
        limita davvero il tuo ritmo cambia man mano che le ore si accumulano, e un piano di fueling
        che funziona bene per una distanza può fallire clamorosamente sull'altra.
      </p>
      <p style={articleTextStyle}>
        Su un giro più breve (diciamo 2-4 ore, più o meno quanto richiede un giro di 100 km a ritmo
        moderato), il vincolo principale è il{' '}
        <a href={faqHref('it', 'carb-transporter-mix')} style={articleLinkStyle}>
          limite di assorbimento
        </a>{' '}
        dell'intestino. L'intestino riesce ad assorbire solo un certo numero di grammi di
        carboidrati all'ora, qualunque sia la quantità che mangi. Per fortuna, nell'arco di poche
        ore la stanchezza intestinale non si è ancora accumulata, quindi la maggior parte degli
        atleti riesce a mantenere l'apporto vicino alla parte alta del proprio intervallo allenato
        per tutto il giro. Il rischio principale è restare senza carboidrati troppo presto: le gambe
        se ne accorgeranno nel tratto finale.
      </p>
      <p style={articleTextStyle}>
        Un giro ultra-distanza (8 ore o più, il tipo di giornata in cui può trasformarsi un percorso
        di 300 km) cambia il quadro. L'energia totale bruciata nella giornata è enorme, ma
        l'intensità media cala naturalmente quanto più a lungo resti in sella. Un'intensità più
        bassa significa che il corpo ha bisogno di un po' meno carboidrati all'ora rispetto a prima,
        il che allevia leggermente il problema del limite di assorbimento in sé. Le sfide maggiori
        diventano altre: ore di alimentazione e idratazione continue affaticano lo stomaco, e lo
        stesso gel o mix da bere che alla seconda ora aveva un buon sapore può diventare impossibile
        da mandare giù all'ottava (a volte si parla di stanchezza di gusto). Il cibo vero e le
        opzioni salate, come{' '}
        <a href={faqHref('it', 'rice-cake-bars')} style={articleLinkStyle}>
          rice cake
        </a>
        , panini o spuntini salati, acquistano molta più importanza, semplicemente perché danno una
        pausa al palato.
      </p>
      <p style={articleTextStyle}>
        Con la distanza cambia anche la logistica. Un giro di 100 km può spesso essere completamente
        autosufficiente — porti tutto in borracce e tasche fin dalla partenza e non hai mai bisogno
        di fermarti. Su 300 km di solito non può funzionare così: nessuno porta cibo e bevande per 8
        ore o più fin dalla prima pedalata. I giri ultra-distanza dipendono da rifornimenti
        pianificati, quindi vale la pena{' '}
        <a href={faqHref('it', 'bottle-refill-planning')} style={articleLinkStyle}>
          pianificare in anticipo le soste per ricaricare
        </a>{' '}
        invece di sperare di improvvisare in un negozio a caso.
      </p>
      <p style={articleTextStyle}>
        Ritmo e affaticamento interagiscono anche in un modo che un obiettivo orario fisso non
        coglie. Mentre rallenti nelle ore finali di un giro lungo, il fabbisogno di carboidrati
        scende insieme all'intensità, ma allo stesso tempo la stanchezza può togliere l'appetito e
        rallentare la digestione.
      </p>
      <p style={articleTextStyle}>
        Per sforzi davvero lunghi (eventi di ultra-endurance, giornate di bikepacking che arrivano
        fino a notte) entrano in gioco anche sonno e buio. La disciplina nel mangiare e bere cede
        facilmente quando arriva la stanchezza, ed è facile dimenticare uno spuntino programmato
        quando in bici ti si chiudono gli occhi. Conviene pianificare con cura e in anticipo
        l'alimentazione notturna, invece di contare di ricordartene sul momento.
      </p>
      <p style={articleTextStyle}>
        Con Carb Fueling puoi pianificare un giro per durata o per distanza e ritmo, quindi lo
        stesso strumento va bene sia per un'uscita di 3 ore sia per un'ultra-distanza di un'intera
        giornata — tu descrivi lo sforzo e ti prepari di conseguenza.
      </p>
      <p>
        <a href={appHref('it')} style={articleLinkStyle}>
          Pianifica il tuo giro, breve o lungo →
        </a>
      </p>
    </FaqLayout>
  );
}
