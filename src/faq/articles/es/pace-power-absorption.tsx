import { faqHref, appHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function PacePowerAbsorptionEs() {
  return (
    <FaqLayout lang="es" slug="pace-power-absorption">
      <h1 style={articleH1Style}>¿Influyen tu ritmo o tus vatios en cuánto puedes absorber?</h1>
      <p style={articleTextStyle}>
        Es fácil confundir cuántos carbohidratos quema tu esfuerzo con cuántos puede absorber el
        intestino. Son dos cosas distintas y no se mueven a la par. El ritmo de consumo (cuántos
        carbohidratos te pide el cuerpo por hora) sube en proporción directa a lo fuerte que
        pedaleas. El ritmo de absorción, es decir, cuántos carbohidratos puede asimilar el intestino
        por hora, lo fija sobre todo un sistema distinto, situado en el propio intestino, y no
        aumenta de la misma manera.
      </p>
      <p style={articleTextStyle}>
        El ajuste de intensidad de Carb Fueling (Baja, Media, Alta) cambia sobre todo la demanda:
        junto con el deporte y la duración, decide cuántos carbohidratos por hora planifica la app.
        Pero esa cifra es solo la mitad: la otra mitad es el límite de absorción de tu intestino, un
        límite independiente fijado por las proteínas transportadoras de la pared intestinal, que
        explicamos en{' '}
        <a href={faqHref('es', 'carb-transporter-mix')} style={articleLinkStyle}>
          por qué no puedes absorber más de unos 90 g de carbohidratos por hora
        </a>
        .
      </p>
      <p style={articleTextStyle}>
        Aunque sorprenda, en la mayor parte del rango de intensidades al que vas a rodar, ese límite
        de absorción se mantiene más o menos constante. Tanto si vas de paseo como si mantienes un
        buen ritmo, tu intestino puede seguir absorbiendo unos 60 g/h de una sola fuente de
        carbohidratos, o hasta unos 90 g/h de una buena mezcla de glucosa y fructosa. Ir más fuerte
        aumenta lo que necesitas, pero no aumenta automáticamente lo que puedes asimilar.
      </p>
      <p style={articleTextStyle}>
        Eso solo cambia en el extremo mismo de la escala de esfuerzo. Por encima de aproximadamente
        el 80-90 % de tu esfuerzo máximo (sprints duros, o competir en el umbral o más fuerte), el
        cuerpo desvía flujo sanguíneo del intestino hacia los músculos que trabajan y la piel. Con
        menos sangre en el intestino, el vaciado gástrico y la absorción se vuelven más lentos. En
        esfuerzos realmente máximos, tu límite de absorción puede bajar justo cuando la demanda está
        en lo más alto. Ese desajuste explica en buena parte por qué los esfuerzos muy duros acaban
        tan a menudo en problemas de estómago.
      </p>
      <p style={articleTextStyle}>
        En la mayor parte del ciclismo de resistencia (esfuerzos constantes, de moderados a duros,
        de varias horas) nunca llegas a esa zona extrema. Así que puedes suponer tranquilamente que
        tu límite de absorción entrenado se mantiene durante toda la salida. Las verdaderas
        dificultades para alimentarse aparecen al competir a una intensidad sostenida muy alta, y no
        solo porque necesites más carbohidratos. Tu capacidad para asimilarlos puede reducirse justo
        en el peor momento.
      </p>
      <p style={articleTextStyle}>
        Esta es una de las razones por las que el{' '}
        <a href={faqHref('es', 'gut-training-carb-tolerance')} style={articleLinkStyle}>
          entrenamiento intestinal
        </a>{' '}
        debería incluir algo de práctica con esfuerzos duros propios de competición, no solo salidas
        suaves. Lo bien que toleras los carbohidratos en un rodaje suave dice poco de cómo los
        tolerarás en plena carrera dura. Solo una prueba de tu alimentación a la intensidad a la que
        vas a competir te dice la verdad.
      </p>
      <p style={articleTextStyle}>
        Carb Fueling mantiene estas dos cosas a la vista, una junto a otra: el ajuste de intensidad
        determina cuántos carbohidratos exige tu salida, y la proporción de tu mezcla fija el límite
        de cuántos puedes absorber. Con intensidad alta, la app además rebaja ese límite. Verlas
        juntas deja claro cuándo un plan le pide a tu intestino más de lo que puede dar.
      </p>
      <p style={articleSourcesStyle}>
        Fuentes:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/28589631/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Costa et al., Aliment Pharmacol Ther 2017
        </a>{' '}
        (revisión sistemática: a alta intensidad de ejercicio, la sangre se desvía del intestino, lo
        que ralentiza el vaciado gástrico y la absorción).
      </p>
      <p>
        <a href={appHref('es')} style={articleLinkStyle}>
          Mira juntos tu demanda y tu límite de absorción →
        </a>
      </p>
    </FaqLayout>
  );
}
