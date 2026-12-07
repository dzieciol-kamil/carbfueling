import { faqHref, appHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function PacePowerAbsorptionIt() {
  return (
    <FaqLayout lang="it" slug="pace-power-absorption">
      <h1 style={articleH1Style}>Ritmo o potenza influenzano quanto puoi assorbire?</h1>
      <p style={articleTextStyle}>
        È facile confondere quanti carboidrati brucia il tuo sforzo e quanti l'intestino può
        assorbire, ma sono due cose diverse e non vanno di pari passo. Il consumo, cioè quanti
        carboidrati il corpo richiede all'ora, aumenta in proporzione diretta a quanto spingi.
        L'assorbimento (quanti carboidrati l'intestino riesce effettivamente ad assorbire in un'ora)
        dipende soprattutto da un sistema separato nell'intestino e non aumenta allo stesso modo.
      </p>
      <p style={articleTextStyle}>
        L'impostazione di intensità di Carb Fueling (Bassa, Media, Alta) cambia soprattutto il
        fabbisogno: insieme allo sport e alla durata, decide quanti carboidrati all'ora pianifica
        l'app. Ma quel numero racconta solo metà della storia. L'altra metà è il limite di
        assorbimento del tuo intestino: un limite separato, fissato dalle proteine di trasporto
        nella parete intestinale, spiegato in{' '}
        <a href={faqHref('it', 'carb-transporter-mix')} style={articleLinkStyle}>
          perché non puoi assorbire più di circa 90 g di carboidrati all'ora
        </a>
        .
      </p>
      <p style={articleTextStyle}>
        Sorprendentemente, per la maggior parte dell'intervallo di intensità a cui pedali davvero,
        quel limite di assorbimento resta più o meno costante. Che tu vada piano o tenga un ritmo
        deciso, l'intestino lascia comunque passare circa 60 g/h da una singola fonte di
        carboidrati, o fino a circa 90 g/h con una buona miscela glucosio-fruttosio. Andare più
        forte aumenta quanto ti serve, ma non aumenta automaticamente quanto puoi assumere.
      </p>
      <p style={articleTextStyle}>
        Questo cambia solo al limite estremo della scala di sforzo. Sopra circa l'80-90% dello
        sforzo massimo (scatti duri, o gara a soglia o oltre), il corpo devia il flusso sanguigno
        dall'intestino verso i muscoli che lavorano e la pelle. Se all'intestino arriva meno sangue,
        lo svuotamento gastrico e l'assorbimento rallentano. Con sforzi davvero massimali, il tuo
        limite può calare proprio quando il fabbisogno è più alto. Questo disallineamento spiega in
        buona parte perché gli sforzi molto duri finiscono così spesso con problemi di stomaco.
      </p>
      <p style={articleTextStyle}>
        Nella maggior parte del ciclismo di endurance (sforzi costanti, da moderati a duri, di più
        ore) quella zona estrema non si raggiunge mai. Quindi puoi tranquillamente presumere che il
        tuo limite di assorbimento allenato regga per tutto il giro. Alimentarsi diventa davvero più
        difficile quando gareggi a un'intensità molto alta e sostenuta, e non solo perché ti servono
        più carboidrati: la tua capacità di assumerli può ridursi proprio nel momento sbagliato.
      </p>
      <p style={articleTextStyle}>
        Questo è uno dei motivi per cui{' '}
        <a href={faqHref('it', 'gut-training-carb-tolerance')} style={articleLinkStyle}>
          l'allenamento intestinale
        </a>{' '}
        dovrebbe includere anche un po' di pratica con sforzi duri simili a quelli di gara, non solo
        giri facili. Quanto bene tolleri i carboidrati in un'uscita leggera dice poco su come li
        tollererai nel pieno di una gara dura. Solo un test dell'alimentazione all'intensità a cui
        gareggerai davvero ti dice la verità.
      </p>
      <p style={articleTextStyle}>
        Carb Fueling mostra queste due grandezze fianco a fianco: l'impostazione di intensità
        determina quanti carboidrati richiede il giro, e il rapporto del tuo mix fissa il limite di
        quanti ne puoi assorbire. Ad alta intensità l'app abbassa anche questo limite. Se le vedi
        insieme, è evidente quando un piano chiede all'intestino più di quanto può fornire.
      </p>
      <p style={articleSourcesStyle}>
        Fonti:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/28589631/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Costa et al., Aliment Pharmacol Ther 2017
        </a>{' '}
        (revisione sistematica: ad alta intensità di esercizio, il sangue viene deviato
        dall'intestino, rallentando svuotamento gastrico e assorbimento).
      </p>
      <p>
        <a href={appHref('it')} style={articleLinkStyle}>
          Guarda insieme il tuo fabbisogno e il tuo limite di assorbimento →
        </a>
      </p>
    </FaqLayout>
  );
}
