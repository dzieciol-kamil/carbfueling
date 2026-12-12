import { appHref, faqHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function SodiumElectrolytesCyclingEs() {
  return (
    <FaqLayout lang="es" slug="sodium-electrolytes-cycling">
      <h1 style={articleH1Style}>
        Sodio en la bici: cuándo los electrolitos extra marcan la diferencia
      </h1>
      <p style={articleTextStyle}>
        Además de agua, el sudor arrastra sodio, y la cantidad de sodio que lleva varía muchísimo de
        un ciclista a otro. Algunas personas pierden unos 200 mg de sodio por litro de sudor. Otras
        pierden más de 2000 mg por litro — diez veces más con el mismo volumen de sudor. Esta
        diferencia la fija sobre todo el organismo de cada uno, no la forma física ni el
        entrenamiento.
      </p>
      <p style={articleTextStyle}>
        A los ciclistas del extremo alto se les suele llamar «sudadores salados». Normalmente puedes
        detectarlo sin ayuda: si después de una salida tu piel o tu ropa muestran un residuo o una
        costra blanca visible, es la sal seca que quedó al evaporarse el sudor. Es una señal
        sencilla y fiable de que pierdes más sodio que la mayoría.
      </p>
      <p style={articleTextStyle}>
        Para la mayoría de los ciclistas, en la mayoría de las salidas, no hace falta darle muchas
        vueltas. Si la salida dura menos de unas dos o tres horas y las condiciones son normales,
        suele bastar con el sodio de la dieta más el que ya llevan los geles o tu mezcla de
        carbohidratos. La mayoría de las veces no es necesario añadir electrolitos extra.
      </p>
      <p style={articleTextStyle}>
        Empieza a tener más importancia en algunas situaciones concretas: esfuerzos largos con
        calor, ciclistas que ya saben que sudan mucho o que su sudor es muy salado, y pruebas de
        varias horas o de varios días. En esas situaciones, las pérdidas de sodio se van sumando con
        el tiempo y, en casos extremos, pueden provocar una afección grave llamada hiponatremia
        asociada al ejercicio, en la que el sodio en sangre baja a un nivel peligroso porque
        demasiado líquido sin sales lo ha diluido durante muchas horas.
      </p>
      <p style={articleTextStyle}>
        Si estás en uno de esos grupos de mayor riesgo, no tienes que adivinar. Los ciclistas que
        saben que sudan mucho o que su sudor es salado, o que van a hacer una salida larga con
        calor, pueden añadir pastillas de electrolitos o un poco de sal a su bidón o a su gel. Hay
        dos formas sencillas de saber en qué punto estás: busca restos de sal después de una salida
        o haz una{' '}
        <a href={faqHref('es', 'hydration-water-per-hour')} style={articleLinkStyle}>
          prueba de pesaje para medir tu tasa de sudoración
        </a>{' '}
        (pesándote antes y después de una hora de esfuerzo constante).
      </p>
      <p style={articleTextStyle}>
        La conclusión: conoce tu propio perfil de sudoración y ajústalo a las condiciones, en lugar
        de añadir siempre sodio extra. La mayoría de los ciclistas aficionados en salidas moderadas
        pueden olvidarse de esto. Los que hacen esfuerzos largos, con calor o de varios días son los
        que más ganan prestándole atención, sobre todo si ya sospechan que son sudadores salados.
      </p>
      <p style={articleTextStyle}>
        Si conoces la concentración de sodio de tu sudor (por una prueba de laboratorio, o estimada
        a partir de las señales de sudador salado de arriba), puedes trasladarla al panel Mezcla de
        Carb Fueling. El campo «sal» de ese panel son gramos de sal de mesa normal (NaCl) por 100
        ml, no de sodio puro. Usamos sal porque es lo que realmente añadirías a un bidón; el sodio
        puro es un metal muy reactivo que no puedes comprar ni añadir a una bebida. A grandes
        rasgos, cada 0,1 g de sal por 100 ml de bebida aporta unos 390 mg de sodio por litro. Así
        que si buscas, por ejemplo, 700 mg de sodio por litro, son unos 0,18 g de sal por 100 ml.
      </p>
      <p style={articleSourcesStyle}>
        Fuentes:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/27478425/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Lara et al., J Int Soc Sports Nutr 2016
        </a>{' '}
        (rango de sodio en el sudor de 157 maratonianos: aproximadamente 160-2200 mg/l, divididos en
        sudadores bajos, típicos y salados).
      </p>
      <p>
        <a href={appHref('es')} style={articleLinkStyle}>
          Planifica juntos tus carbohidratos y tus líquidos →
        </a>
      </p>
    </FaqLayout>
  );
}
