import { faqHref, appHref, assetHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleImgStyle,
  articleLinkStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function WhatTheChartShowsIt() {
  return (
    <FaqLayout lang="it" slug="what-the-chart-shows">
      <h1 style={articleH1Style}>
        Cosa mostra davvero il grafico: dalla borraccia al flusso sanguigno
      </h1>
      <p style={articleTextStyle}>
        Il grafico mostra ciò che prevedi di mangiare o bere in un dato luogo del percorso: un gel,
        un sorso d'acqua o di mix dalla borraccia, una banana a una sosta. Il grafico lo registra
        esattamente dove è previsto che avvenga sul percorso, non come un totale unico per tutto il
        giro.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/intake-vessels.jpg')}
        alt="Voci di borraccia e gel nella lista del piano di Carb Fueling, ciascuna etichettata con contenuto e quantità."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Cibo e bevande non diventano carburante utilizzabile nel momento in cui raggiungono la
        bocca. Arrivano prima nello stomaco e nell'intestino, dove vengono digeriti poco a poco. C'è
        un vero ritardo tra il momento in cui mangi qualcosa e quello in cui il corpo riesce a
        usarlo. Il grafico mostra tutto questo processo: i carboidrati aspettano per un po' nello
        stomaco invece di diventare disponibili nell'istante in cui li deglutisci.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/gut-strip.jpg')}
        alt="La fascia del contenuto dello stomaco in cima al grafico, che si riempie e si svuota man mano che i carboidrati vengono digeriti."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Per quanto tu mangi, l'intestino può far passare nel sangue solo una quantità limitata di
        carboidrati ogni ora. Questo è il limite di assorbimento, e appare sul grafico come una
        linea orizzontale fissa. Con una buona miscela glucosio-fruttosio, quel limite sta a circa
        90 g all'ora per la maggior parte degli atleti. Vedi{' '}
        <a href={faqHref('it', 'carb-transporter-mix')} style={articleLinkStyle}>
          perché esiste questo limite e come mescolare zuccheri lo alza
        </a>
        . Mangiare più del limite non aiuta: l'eccesso resta più a lungo nello stomaco.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/absorption-cap.jpg')}
        alt="La linea punteggiata piatta del limite di assorbimento sopra le linee crescenti di fabbisogno e assorbito."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        La linea tratteggiata rappresenta il «fabbisogno». Mostra quanti carboidrati richiede il tuo
        giro ogni ora, in base a quanto stai spingendo in quel punto. Con un file GPX caricato e il
        profilo GPX attivo, se affronti una salita ripida la linea sale; se scendi dall'altra parte,
        cala. Di fronte a questa linea c'è «assorbito»: quanti carboidrati il corpo ha davvero
        assunto e può usare. Lo limitano due cose insieme: quanto hai mangiato e il limite di
        assorbimento. Anche un atleta ben alimentato non può spingere la linea dell'assorbito oltre
        il limite. Leggere questo grafico vuol dire soprattutto osservare queste due linee fianco a
        fianco, ora per ora.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/need-absorbed.jpg')}
        alt="Le linee di fabbisogno e assorbito insieme, con il divario tra loro ombreggiato per mostrare il deficit."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Quando l'assorbito scende sotto il fabbisogno per un tratto del percorso, il divario tra le
        due linee viene segnato come deficit. È qui che il rischio di crisi di fame si accumula
        silenziosamente, minuto per minuto, ora per ora, e non in un momento drammatico. Vedi{' '}
        <a href={faqHref('it', 'bonk-crisis')} style={articleLinkStyle}>
          cosa succede quando quel divario dura troppo a lungo
        </a>
        , e come un piccolo deficit ignorato si trasforma in una vera crisi in bici.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/deficit.jpg')}
        alt="Un primo piano del divario di deficit ombreggiato tra le linee di fabbisogno e assorbito all'inizio del giro."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        I liquidi hanno una loro coppia di linee: liquido bevuto a confronto con la perdita di
        sudore. Si leggono come quelle dei carboidrati, ma nella vista idratazione non c'è la fascia
        del contenuto dello stomaco e il limite di assorbimento non fa da tetto. La linea dei
        liquidi può superarlo e allora passa dal giallo all'arancione al rosso.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/fluid-lines.png')}
        alt="Le linee di liquido bevuto e perdita di sudore nella vista idratazione del grafico."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Il grafico mostra tutto questo processo invece di un solo numero perché «ho mangiato
        abbastanza oggi» smetta di essere una domanda a cui rispondi dopo il giro e si trasformi in
        qualcosa che puoi vedere arrivare, ore prima, e correggere prima che diventi un problema.
      </p>
      <p>
        <a href={appHref('it')} style={articleLinkStyle}>
          Osserva la tua linea di alimentazione →
        </a>
      </p>
    </FaqLayout>
  );
}
