import { faqHref, appHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function MaltoFructoseBlendIt() {
  return (
    <FaqLayout lang="it" slug="malto-fructose-blend">
      <h1 style={articleH1Style}>
        Maltodestrine + fruttosio: perché una miscela di trasporto batte il solo glucosio
      </h1>
      <p style={articleTextStyle}>
        Le maltodestrine sembrano un ingrediente speciale, ma sono solo una catena di unità di
        glucosio legate insieme. L'intestino spezza quella catena quasi immediatamente, quindi
        quando arriva alla parete intestinale è semplice glucosio. «Carboidrato complesso» è una
        descrizione giusta della molecola, ma non cambia quale trasportatore usa per entrare nel
        sangue.
      </p>
      <p style={articleTextStyle}>
        Quel trasportatore si chiama SGLT1, e ha un limite di velocità fisso di circa 60 g all'ora,
        indipendentemente da come sia confezionato il glucosio che bevi. Spieghiamo come funziona
        quel limite, e perché un secondo trasportatore può alzarlo, nel nostro{' '}
        <a href={faqHref('it', 'carb-transporter-mix')} style={articleLinkStyle}>
          articolo sul mix di trasportatori glucosio/fruttosio
        </a>
        . Le maltodestrine pure, in qualsiasi dose, si fermano comunque intorno ai 60 g/h.
      </p>
      <p style={articleTextStyle}>
        Per questo la maggior parte dei gel e mix da bere moderni non sono più pure maltodestrine. I
        produttori aggiungono fruttosio direttamente, o usano ingredienti che lo contengono
        naturalmente, come il saccarosio (che è per metà fruttosio) o il miele. Il fruttosio usa un
        trasportatore separato, il GLUT5, quindi aggiungerlo apre una seconda porta per far entrare
        carboidrati nel sangue insieme alla prima.
      </p>
      <p style={articleTextStyle}>
        Il rapporto tra i due è importante: un buon punto di partenza è circa 2 parti di carboidrato
        equivalente-glucosio a 1 parte di fruttosio in peso. Il preset «Izo» di questa app ha lo
        stesso rapporto. Con questo rapporto si usa quasi tutta la capacità dell'SGLT1 e, allo
        stesso tempo, si aggiunge abbastanza fruttosio da sfruttare pienamente anche il GLUT5.
      </p>
      <p style={articleTextStyle}>
        Anche esagerare nella direzione opposta crea problemi. Il GLUT5 ha una soglia più bassa
        dell'SGLT1, quindi se nel mix c'è troppo fruttosio, una parte non verrà assorbita in tempo.
        Quel fruttosio in eccesso resta nell'intestino e fermenta, il che è una causa comune di
        gonfiore, gas e crampi sui giri lunghi.
      </p>
      <p style={articleTextStyle}>
        Ecco anche perché vale la pena leggere la lista degli ingredienti di un gel o di un mix
        invece che solo il testo di marketing. «Carboidrati complessi» o «energia a rilascio lento»
        sulla confezione non ti dicono se il prodotto è solo maltodestrine o una miscela
        maltodestrine-fruttosio, e quella differenza decide quanto ne puoi davvero assorbire
        all'ora.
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
        (soglia dell'SGLT1 di ~60 g/h, soglia combinata più alta con una miscela
        glucosio-fruttosio).
      </p>
      <p>
        <a href={appHref('it')} style={articleLinkStyle}>
          Costruisci un mix glucosio-fruttosio che combacia col tuo obiettivo orario →
        </a>
      </p>
    </FaqLayout>
  );
}
