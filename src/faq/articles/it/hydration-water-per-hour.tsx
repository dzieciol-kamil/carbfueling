import { appHref, faqHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function HydrationWaterPerHourIt() {
  return (
    <FaqLayout lang="it" slug="hydration-water-per-hour">
      <h1 style={articleH1Style}>
        Quanta acqua all'ora? Idratazione, caldo e tasso di sudorazione
      </h1>
      <p style={articleTextStyle}>
        Non esiste un unico numero «bevi X ml all'ora» che vada bene per ogni ciclista. Il tasso di
        sudorazione varia enormemente da persona a persona — circa da 0,5 a 2,5 litri all'ora, a
        volte di più. Dipende dalla tua corporatura, dalla tua forma fisica e acclimatazione al
        caldo, dalla temperatura dell'aria e dall'umidità, e da quanto stai spingendo. Due persone
        sullo stesso percorso, allo stesso ritmo, possono perdere quantità di liquidi molto diverse.
      </p>
      <p style={articleTextStyle}>
        Pesati subito prima e dopo l’allenamento. Sottrai il peso finale da quello iniziale (kg).
        Aggiungi i liquidi bevuti (l) e sottrai il volume di urina prodotto (l). Dividi il risultato
        per la durata dell’allenamento in ore per stimare il tasso di sudorazione in l/h. Valuta
        separatamente quanto bere. (
        <a
          href="https://www.nata.org/sites/default/files/2025-08/fluid_replacement_for_the_physically_active.pdf#page=7"
          style={articleLinkStyle}
        >
          NATA, tabella 2
        </a>
        ){' '}
        <a href={appHref('it') + '100km/?example=ride'} style={articleLinkStyle}>
          Guarda il piano di idratazione per 100 km.
        </a>
      </p>
      <p style={articleTextStyle}>
        Temperatura e umidità spingono il tasso di sudorazione verso l'alto indipendentemente l'una
        dall'altra, e lo fanno in modi diversi. Con una temperatura più alta il corpo produce
        semplicemente più sudore per rinfrescarsi. L'umidità rende quel sudore meno utile: il
        raffreddamento dipende dall'evaporazione del sudore dalla pelle, e in aria umida evapora più
        lentamente. Per questo una giornata calda e umida può risultare più difficile da gestire di
        una calda e secca alla stessa temperatura sul termometro — il tuo corpo suda altrettanto
        intensamente ma si raffredda molto meno.
      </p>
      <p style={articleTextStyle}>
        Da qui nasce un vero compromesso con il mix di carboidrati. Se prepari la borraccia molto
        concentrata per raggiungere un obiettivo alto di carboidrati, quella borraccia può contenere
        meno liquido semplice. Con il caldo, quel mix concentrato potrebbe non darti abbastanza
        acqua per stare al passo con le perdite di sudore. Molti ciclisti risolvono il problema
        portando una borraccia separata di sola acqua accanto al mix di carboidrati nelle giornate
        calde, invece di aspettarsi che una sola borraccia copra sia idratazione sia carburante.
      </p>
      <p style={articleTextStyle}>
        Non devi rimpiazzare ogni grammo di sudore perso in tempo reale — accumulare un piccolo
        deficit di liquidi nell'arco di qualche ora è normale e ben tollerato. Ma lasciare che quel
        deficit cresca troppo ha dei costi. Una disidratazione significativa danneggia direttamente
        la prestazione, e rallenta anche lo svuotamento gastrico, il che significa che i carboidrati
        che stai bevendo o mangiando vengono assorbiti più lentamente proprio quando ti servono più
        in fretta.
      </p>
      <p style={articleTextStyle}>
        L'unità naturale per quel deficit è la percentuale della massa corporea, perché è l'unità in
        cui ogni studio riporta i propri risultati, e perché un litro significa qualcosa di molto
        diverso per un corridore di 55 kg rispetto a un ciclista di 95 kg. Per un ciclista di 75 kg,
        un litro in meno è circa l'1,3% della massa corporea. Fino a circa il 2%, le prove di un
        calo affidabile della prestazione sono deboli, e la stessa soglia del 2% è oggetto di un
        vero dibattito: diversi studi in cieco non trovano nulla al 2-3%, mentre altri trovano un
        calo chiaro allo stesso valore. Trattalo come una zona di allerta morbida, non come un
        limite netto.
      </p>
      <p style={articleTextStyle}>
        Conta più del numero il clima in cui accumuli il deficit. Sawka, Cheuvront e Kenefick (2015)
        hanno mostrato che il costo di un deficit è trascurabile finché la temperatura della pelle
        non supera circa 27 °C: nel loro riepilogo della letteratura, nessuno studio al freddo (2-10
        °C) mostrava un calo, mentre 8 su 9 sopra i 25 °C sì. Lo stesso deficit del 2% ti costa
        quasi nulla in una giornata fredda e diversi punti percentuali di prestazione con caldo
        vero. Ecco perché Carb Fueling valuta la stessa carenza in modo diverso a seconda della
        temperatura che imposti: a 20 °C e sotto la barra resta verde fino al 2,5% della massa
        corporea, e a 30 °C e sopra solo fino all'1,2%.
      </p>
      <p style={articleTextStyle}>
        L'altro estremo della scala è più raro ma più pericoloso. Bere oltre le proprie perdite di
        sudore diluisce{' '}
        <a href={faqHref('it', 'sodium-electrolytes-cycling')} style={articleLinkStyle}>
          il sodio nel sangue
        </a>{' '}
        e porta all'iponatriemia associata all'esercizio. È l'unico problema acuto di tutto questo
        tema che, come è documentato, può finire in ospedale, e tipicamente colpisce i partecipanti
        più lenti delle gare lunghe che bevono a ogni ristoro «per sicurezza». Per questo la barra
        di idratazione diventa rossa anche per un surplus marcato: non c'è nessun premio per chi
        beve più di quanto perde.
      </p>
      <p style={articleTextStyle}>
        Carb Fueling prende la temperatura che imposti per il tuo percorso e il tuo sforzo, e li usa
        per stimare il tuo fabbisogno di liquidi in ml all'ora insieme al tuo piano di carboidrati,
        così non devi né indovinare né fare il tuo test di pesata a metà giro. Il numero sopra la
        barra di idratazione è il tuo bilancio dei liquidi in % della massa corporea: un meno è una
        carenza, un più significa che il piano ti fa bere più di quanto sudi.
      </p>
      <p style={articleSourcesStyle}>
        Fonti:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/26553489/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sawka, Cheuvront, Kenefick, Sports Med 2015
        </a>{' '}
        (la soglia dei 27 °C di temperatura della pelle sopra la quale la disidratazione inizia a
        colpire la prestazione).
      </p>
      <p>
        <a href={appHref('it')} style={articleLinkStyle}>
          Pianifica insieme i tuoi obiettivi di liquidi e carboidrati →
        </a>
      </p>
    </FaqLayout>
  );
}
