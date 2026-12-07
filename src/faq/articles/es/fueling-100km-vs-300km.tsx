import { faqHref, appHref } from '../../../urls';
import { FaqLayout, articleH1Style, articleLinkStyle, articleTextStyle } from '../../FaqLayout';

export default function Fueling100kmVs300kmEs() {
  return (
    <FaqLayout lang="es" slug="fueling-100km-vs-300km">
      <h1 style={articleH1Style}>Alimentarse en 100 km frente a 300+ km: qué cambia realmente</h1>
      <p style={articleTextStyle}>
        Una salida de 100 km y una de 300 km no son «lo mismo, pero tres veces más largo». Lo que
        realmente limita tu ritmo cambia a medida que se suman las horas, y un plan de alimentación
        que funciona bien en una distancia puede fallar estrepitosamente en la otra.
      </p>
      <p style={articleTextStyle}>
        En una salida más corta (digamos de 2 a 4 horas, más o menos lo que lleva hacer 100 km a
        ritmo moderado), el principal freno es el{' '}
        <a href={faqHref('es', 'carb-transporter-mix')} style={articleLinkStyle}>
          límite de absorción
        </a>{' '}
        del intestino. El intestino solo puede asimilar cierta cantidad de carbohidratos por hora,
        comas lo que comas. Por suerte, en unas pocas horas la fatiga intestinal todavía no se ha
        acumulado, así que la mayoría de los ciclistas pueden mantener la ingesta cerca de la parte
        alta de su rango entrenado durante toda la salida. El principal riesgo es quedarte corto de
        carbohidratos demasiado pronto: las piernas lo notarán en el tramo final.
      </p>
      <p style={articleTextStyle}>
        Una salida de ultradistancia (8 horas o más, el tipo de jornada en que puede convertirse una
        ruta de 300 km) cambia el panorama. La energía total quemada a lo largo del día es enorme,
        pero la intensidad media baja de forma natural cuanto más tiempo pasas sobre la bici. Menos
        intensidad significa que el cuerpo necesita algo menos de carbohidratos por hora que al
        principio, lo que alivia un poco el problema del propio límite de absorción. Los grandes
        retos pasan a ser otros: horas comiendo y bebiendo sin parar cansan el estómago, y el mismo
        gel o la misma bebida que te sabían bien en la segunda hora pueden resultar imposibles de
        tragar en la octava (lo que a veces se llama fatiga del sabor). La comida de verdad y las
        opciones saladas, como{' '}
        <a href={faqHref('es', 'rice-cake-bars')} style={articleLinkStyle}>
          rice cakes
        </a>
        , bocadillos o tentempiés salados, cobran mucha más importancia, simplemente porque dan un
        respiro al paladar.
      </p>
      <p style={articleTextStyle}>
        La logística también escala de otra manera. Una salida de 100 km a menudo puede ser
        totalmente autosuficiente — llevas todo en los bidones y los bolsillos desde la salida y no
        necesitas parar nunca. Una de 300 km normalmente no funciona así: nadie lleva 8 horas o más
        de comida y bebida desde la primera pedalada. Las salidas de ultradistancia dependen de un
        reabastecimiento planificado, así que merece la pena{' '}
        <a href={faqHref('es', 'bottle-refill-planning')} style={articleLinkStyle}>
          trazar tus paradas de recarga
        </a>{' '}
        de antemano en lugar de confiar en improvisar en cualquier tienda.
      </p>
      <p style={articleTextStyle}>
        El ritmo y la fatiga también interactúan de una forma que un objetivo fijo por hora pasa por
        alto. Al ir más lento en las últimas horas de una salida larga, la necesidad de
        carbohidratos baja junto con la intensidad, pero al mismo tiempo la fatiga puede quitarte el
        apetito y ralentizar la digestión.
      </p>
      <p style={articleTextStyle}>
        En los esfuerzos realmente largos (pruebas de ultrafondo, jornadas de bikepacking que se
        alargan hasta la noche) se suman además el sueño y la oscuridad. La disciplina al comer y
        beber se desmorona fácilmente cuando te vence el cansancio, y es fácil saltarse una toma
        prevista cuando el sueño te pesa en la bici. Ayuda planificar a conciencia y de antemano la
        alimentación nocturna, en lugar de confiar en que te acordarás en el momento.
      </p>
      <p style={articleTextStyle}>
        Con Carb Fueling puedes planificar una salida por duración o por distancia y ritmo, así que
        la misma herramienta sirve desde un rodaje de 3 horas hasta una ultradistancia de todo el
        día — solo tienes que describir el esfuerzo y prepararte en consecuencia.
      </p>
      <p>
        <a href={appHref('es')} style={articleLinkStyle}>
          Planifica tu propia salida, corta o larga →
        </a>
      </p>
    </FaqLayout>
  );
}
