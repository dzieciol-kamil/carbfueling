import { faqHref, appHref, assetHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleImgStyle,
  articleLinkStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function WhatTheChartShowsEs() {
  return (
    <FaqLayout lang="es" slug="what-the-chart-shows">
      <h1 style={articleH1Style}>Qué muestra realmente el gráfico: del bidón a la sangre</h1>
      <p style={articleTextStyle}>
        El gráfico muestra lo que tienes previsto comer o beber en un lugar concreto de la ruta: un
        gel, un trago de agua o de mezcla de tu bidón, un plátano en una parada. El gráfico lo
        registra exactamente donde está previsto que ocurra en la ruta, no como un total para toda
        la salida.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/intake-vessels.jpg')}
        alt="Entradas de bidón y de gel en la lista del plan de Carb Fueling, cada una con su contenido y su cantidad."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        La comida y la bebida no se convierten en combustible utilizable en cuanto llegan a la boca.
        Primero van a parar al estómago y al intestino, donde se digieren poco a poco. Hay un
        desfase real entre comer algo y que tu cuerpo pueda usarlo. El gráfico muestra todo este
        proceso: los carbohidratos esperan un rato en el estómago en lugar de estar disponibles en
        el instante en que los tragas.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/gut-strip.jpg')}
        alt="La franja del contenido del estómago en la parte superior del gráfico, que se llena y se vacía a medida que se digieren los carbohidratos."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Comas lo que comas, tu intestino solo puede pasar a la sangre una cantidad limitada de
        carbohidratos cada hora. Es el límite de absorción, y en el gráfico aparece como una línea
        plana que hace de techo. Con una buena mezcla de glucosa y fructosa, ese límite está en unos
        90 g por hora para la mayoría de los ciclistas. Consulta{' '}
        <a href={faqHref('es', 'carb-transporter-mix')} style={articleLinkStyle}>
          por qué existe este techo y cómo lo eleva combinar azúcares
        </a>
        . Comer por encima del límite no ayuda: lo que sobra se queda más tiempo en el estómago.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/absorption-cap.jpg')}
        alt="La línea punteada plana del límite de absorción, por encima de las líneas ascendentes de necesidad y de absorción."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        La línea discontinua de «necesidad» es el lado de la demanda. Muestra cuántos carbohidratos
        exige tu salida cada hora, según lo fuerte que vayas en ese momento. Con un archivo GPX
        cargado y el perfil GPX activado, si subes un puerto duro, la línea sube; si bajas por el
        otro lado, baja. Frente a ella está lo «absorbido»: cuántos carbohidratos ha asimilado
        realmente tu cuerpo y puede usar. Lo frenan dos cosas a la vez: cuánto has comido y el
        límite de absorción. Ni siquiera un ciclista bien alimentado puede llevar la línea de lo
        absorbido por encima de ese límite. Leer este gráfico consiste sobre todo en observar estas
        dos líneas una junto a otra, hora a hora.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/need-absorbed.jpg')}
        alt="Las líneas de necesidad y de absorción juntas, con el hueco entre ellas sombreado para mostrar el déficit."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Cuando lo absorbido cae por debajo de la necesidad durante un tramo de la ruta, el hueco
        entre las dos líneas se marca como déficit. Ahí es donde el riesgo de pájara se va
        acumulando en silencio, minuto a minuto, hora a hora, y no en un momento dramático. Consulta{' '}
        <a href={faqHref('es', 'bonk-crisis')} style={articleLinkStyle}>
          qué pasa cuando ese hueco dura demasiado
        </a>
        , y cómo un déficit pequeño e ignorado se convierte en una crisis de verdad sobre la bici.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/deficit.jpg')}
        alt="Primer plano del hueco sombreado de déficit entre las líneas de necesidad y de absorción al principio de la salida."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Los líquidos tienen su propio par de líneas: líquido bebido frente a pérdida por sudor. Se
        leen como las de carbohidratos, pero la vista de hidratación no tiene franja del contenido
        del estómago y el límite de absorción no es un techo. La línea de líquidos puede superarlo y
        entonces pasa de amarillo a naranja y a rojo.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/fluid-lines.png')}
        alt="Las líneas de líquido bebido y de pérdida por sudor en la vista de hidratación del gráfico."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        El gráfico despliega todo este recorrido en lugar de una sola cifra para que «¿he comido
        suficiente hoy?» deje de ser una pregunta que respondes después de la salida y pase a ser
        algo que puedes ver venir, con horas de antelación, y corregir antes de que se convierta en
        un problema.
      </p>
      <p>
        <a href={appHref('es')} style={articleLinkStyle}>
          Sigue tu propia línea de alimentación →
        </a>
      </p>
    </FaqLayout>
  );
}
