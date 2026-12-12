import { faqHref, appHref, assetHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleImgStyle,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function CarbTransporterMixIt() {
  return (
    <FaqLayout lang="it" slug="carb-transporter-mix">
      <h1 style={articleH1Style}>Perché non puoi assorbire più di ~90 g di carboidrati all'ora?</h1>
      <p style={articleTextStyle}>
        L'intestino assorbe lo zucchero attraverso due porte separate — due proteine di trasporto
        diverse incorporate nella parete intestinale. Il glucosio usa la prima, chiamata SGLT1; il
        fruttosio usa l'altra, chiamata GLUT5. Poiché sono sistemi fisicamente separati, ognuno ha
        il proprio limite di velocità indipendente.
      </p>
      <p style={articleTextStyle}>
        L'SGLT1 può trasportare al massimo circa 60 g di glucosio all'ora, qualunque sia la quantità
        che bevi. È un trasportatore attivo, legato al sodio, che si satura a quel ritmo. Se bevi
        solo gel a base di glucosio o maltodestrine pure, 60 g/h è la tua soglia invalicabile: lo
        zucchero in eccesso resta nello stomaco e causa gonfiore o crampi.
      </p>
      <p style={articleTextStyle}>
        Il GLUT5 gestisce il fruttosio su una via separata, buona per altri 30 g circa all'ora (vedi{' '}
        <a href={faqHref('it', 'gut-training-carb-tolerance')} style={articleLinkStyle}>
          come allenare l'intestino per alzare la tolleranza ai carboidrati
        </a>
        ). Aggiungendo fruttosio alla tua fonte di carboidrati, usi entrambe le porte
        contemporaneamente. Per questo le miscele glucosio-fruttosio spingono la soglia realistica a
        circa 90 g all'ora.
      </p>
      <p style={articleTextStyle}>
        Le misurazioni dirette confermano questa teoria. I fisiologi dell'esercizio lo studiano con
        prove di alimentazione a doppio tracciante, usando zuccheri marcati per vedere quanto
        rapidamente il carboidrato ingerito diventa davvero carburante bruciato (ossidazione dei
        carboidrati esogeni). Gli studi sull'alimentazione combinata glucosio-fruttosio (Jeukendrup,
        2010) hanno dimostrato che abbinare fonti di carboidrati che usano trasportatori diversi
        (quelli che lui chiamava «carboidrati multipli trasportabili») permette agli atleti di
        ossidare i carboidrati circa il 50% più velocemente rispetto al solo glucosio. Corrisponde
        esattamente al divario tra circa 60 e circa 90 g/h descritto sopra (in laboratorio si sono
        misurati anche fino a circa 105 g/h).
      </p>
      <img
        src={assetHref('/faq/carb-transporter-mix/absorption-cap.png')}
        alt="Pannello Mix che mostra i preset del rapporto glucosio:fruttosio e il limite di assorbimento risultante in Carb Fueling."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Il rapporto è importante: con troppo fruttosio sprechi la capacità della porta del glucosio,
        con troppo poco quella della porta del fruttosio. Un rapporto glucosio:fruttosio di 2:1 in
        peso è un buon punto di partenza per la maggior parte dei ciclisti — in Carb Fueling è il
        preset «Izo».
      </p>
      <p style={articleTextStyle}>
        Carb Fueling calcola il tuo limite personale dal rapporto della miscela che imposti, e lo
        mostra in tempo reale mentre cambi il mix.
      </p>
      <p style={articleSourcesStyle}>
        Fonti:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/20574242/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Jeukendrup, Curr Opin Clin Nutr Metab Care 2010
        </a>{' '}
        (carboidrati multipli trasportabili, ossidazione fino a ~105 g/h).
      </p>
      <p>
        <a href={appHref('it')} style={articleLinkStyle}>
          Scopri il tuo limite →
        </a>
      </p>
    </FaqLayout>
  );
}
