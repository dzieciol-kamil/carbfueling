import { appHref, assetHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleImgStyle,
  articleLinkStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function BottleRefillPlanningEs() {
  return (
    <FaqLayout lang="es" slug="bottle-refill-planning">
      <h1 style={articleH1Style}>Cómo planificar las recargas de bidones en una salida larga</h1>
      <p style={articleTextStyle}>
        En cuanto una salida dura más de lo que dan de sí un par de bidones de mezcla, ya no puedes
        llevar en los bidones toda la reserva de carbohidratos desde la salida. Necesitas puntos de
        recarga — y un plan de qué va en cada bidón cuando llegues a ellos.
      </p>
      <p style={articleTextStyle}>
        Empieza por tu necesidad total de carbohidratos y de líquido para toda la distancia (Carb
        Fueling calcula ambas a partir de tu ruta y de las condiciones). Compárala con lo que caben
        realmente en tus bidones y flasks. Todo lo que falte tiene que salir de algún punto del
        camino — una tienda, un avituallamiento, una fuente.
      </p>
      <img
        src={assetHref('/faq/bottle-refill-planning/shop-stops.png')}
        alt="Línea de tiempo de una ruta en Carb Fueling con marcadores de paradas en tiendas situados entre las recargas de bidones."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Puedes colocar una «parada en tienda» en cada punto de recarga de tu ruta. Después puedes
        situar a mano las recargas de los bidones en esas paradas o usar el botón «Sugerir un plan»,
        que puede planificarlas ahí. Para cada llenado, Carb Fueling muestra, también en la versión
        impresa, cuántos gramos de polvo (tu mezcla de carbohidratos) pesar y cuánta agua añadir, y
        puedes marcar los productos (geles, plátanos) que comprarás por el camino como «en una
        parada».
      </p>
      <p style={articleTextStyle}>
        Pon las paradas antes de que el hueco sea demasiado grande, no después: recargar con un
        15-20 % de reserva es un plan; recargar al 0 % es una crisis.
      </p>
      <p>
        <a href={appHref('es')} style={articleLinkStyle}>
          Añade paradas en tiendas a tu ruta →
        </a>
      </p>
    </FaqLayout>
  );
}
