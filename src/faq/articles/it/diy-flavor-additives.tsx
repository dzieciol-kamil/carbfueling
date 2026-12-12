import { faqHref, appHref } from '../../../urls';
import { FaqLayout, articleH1Style, articleLinkStyle, articleTextStyle } from '../../FaqLayout';

export default function DiyFlavorAdditivesIt() {
  return (
    <FaqLayout lang="it" slug="diy-flavor-additives">
      <h1 style={articleH1Style}>
        Aggiunte di gusto fatte in casa: modi semplici per migliorare il sapore di borraccia o gel
      </h1>
      <p style={articleTextStyle}>
        Su un giro lungo, il gusto è più di un extra piacevole. Dopo qualche ora, lo stesso sapore
        dolce diventa più difficile da mandare giù (gli atleti parlano di «stanchezza di gusto» o di
        affaticamento del palato). Il tuo mix non è cambiato, ma la tua tolleranza sì. Se hai un
        modo per variare o migliorare il gusto, è più probabile che continui a bere e mangiare
        secondo programma, e questo conta molto più di quanto sembri: un piano di carboidrati
        funziona solo se lo segui.
      </p>
      <p style={articleTextStyle}>
        Le essenze o gli estratti aromatici sono la soluzione più semplice. Poche gocce di succo di
        limone, lime o arancia bastano e avanzano. Non aggiungono calorie significative e non
        cambiano l'osmolalità della bevanda, quindi non ti daranno fastidio allo stomaco né
        cambieranno come viene assorbito il mix.
      </p>
      <p style={articleTextStyle}>
        La frutta liofilizzata in polvere è un'altra opzione. Dà un vero sapore di frutta, più una
        piccola quantità di carboidrati extra, che è un bonus e non un problema. L'unico
        inconveniente è che può fare grumi se la versi direttamente in una borraccia piena. È facile
        evitarlo: mescola prima la polvere in una piccola quantità d'acqua, fino a ottenere una
        pasta liscia, poi aggiungi il resto del liquido. Funziona meglio per una borraccia o per un
        gel fatto in casa.
      </p>
      <p style={articleTextStyle}>
        Se vuoi una nota acidula naturale, vale la pena provare l'ibisco o una leggera infusione di
        tè. L'ibisco è naturalmente aspro, quindi aggiungerlo ti permette di ridurre l'acido citrico
        o il limone aggiunti pur mantenendo una piacevole nota pungente nel mix. È un buon modo per
        variare la componente acida della tua ricetta oltre il semplice acido citrico — e in Carb
        Fueling puoi già scegliere limone o lime al posto dell'acido citrico puro per quella parte
        del mix, quindi l'ibisco è semplicemente un'opzione in più da alternare.
      </p>
      <p style={articleTextStyle}>
        Non trascurare il sale in sé. Un pizzico apporta sodio, ma funziona anche da esaltatore di
        sapore, allo stesso modo in cui un pizzico di sale arrotonda un piatto insipido. Se il tuo
        mix sa di poco o ha un gusto monotono, un po' di sale in più è spesso la soluzione,
        indipendentemente dal tuo obiettivo complessivo di sodio (vedi{' '}
        <a href={faqHref('it', 'sodium-electrolytes-cycling')} style={articleLinkStyle}>
          quanto sodio ti serve davvero in bici
        </a>
        ).
      </p>
      <p style={articleTextStyle}>
        Per la parte dolce del tuo mix (zucchero, miele o una miscela maltodestrina-fruttosio
        formulata), vedi{' '}
        <a href={faqHref('it', 'honey-sugar-diy-mix')} style={articleLinkStyle}>
          miele o zucchero da tavola al posto di una miscela pronta
        </a>
        . Le aggiunte di gusto come quelle viste sopra funzionano insieme a una qualsiasi di quelle
        scelte; cambiano il sapore, non la matematica di base dei carboidrati.
      </p>
      <p>
        <a href={appHref('it')} style={articleLinkStyle}>
          Imposta il tuo dolcificante e l'ingrediente acido →
        </a>
      </p>
    </FaqLayout>
  );
}
