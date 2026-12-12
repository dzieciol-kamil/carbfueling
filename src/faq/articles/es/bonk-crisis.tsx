import { faqHref, appHref, assetHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleImgStyle,
  articleLinkStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function BonkCrisisEs() {
  return (
    <FaqLayout lang="es" slug="bonk-crisis">
      <h1 style={articleH1Style}>Qué pasa realmente cuando te da la pájara — y cómo verla venir</h1>
      <p style={articleTextStyle}>
        La pájara no llega de repente. Es el punto final de una brecha que ha ido creciendo durante
        toda la salida — entre los carbohidratos que quema tu cuerpo y los que realmente le estás
        aportando.
      </p>
      <p style={articleTextStyle}>
        Los músculos queman carbohidratos a un ritmo que marca el esfuerzo: cuanto más fuerte vas,
        más rápido los gastas. El intestino solo puede aportarlos a su propio ritmo, sujeto al
        límite de absorción (consulta{' '}
        <a href={faqHref('es', 'carb-transporter-mix')} style={articleLinkStyle}>
          por qué no puedes absorber más de ~90 g/h
        </a>
        ). Si el ritmo de consumo se mantiene por encima del de aporte el tiempo suficiente, las
        reservas de glucógeno (la despensa de carbohidratos de los músculos y el hígado) se van
        agotando. Cuando esa reserva está casi vacía, llega la pájara: el cuerpo ya no puede
        mantener la potencia; el ritmo se desploma de golpe, y con él la concentración y la
        coordinación.
      </p>
      <img
        src={assetHref('/faq/bonk-crisis/supply-demand-gap.png')}
        alt="Gráfico de Carb Fueling en el que el aporte de carbohidratos cae por debajo de la necesidad, con una brecha visible entre las dos líneas."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        La señal de alarma se ve antes de que ocurra: una brecha cada vez mayor entre las líneas
        «Necesidad» y «Absorbido» a lo largo del tiempo. Carb Fueling dibuja ambas mientras preparas
        una ruta, así que puedes ver cómo se abre la brecha y reaccionar antes de que se convierta
        en una crisis: tomas más tempranas, una mezcla más concentrada o un ritmo algo más suave.
      </p>
      <p>
        <a href={appHref('es')} style={articleLinkStyle}>
          Compara tu aporte con tu necesidad →
        </a>
      </p>
    </FaqLayout>
  );
}
