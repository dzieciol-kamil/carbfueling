import { appHref, faqHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function HydrationWaterPerHourEn() {
  return (
    <FaqLayout lang="en" slug="hydration-water-per-hour">
      <h1 style={articleH1Style}>How much water per hour? Hydration, heat, and sweat rate</h1>
      <p style={articleTextStyle}>
        There is no single "drink X ml per hour" number that works for every rider. Sweat rate
        varies enormously between individuals: roughly 0.5 to 2.5 liters per hour, sometimes more.
        It depends on your body size, your fitness and heat acclimatization, the air temperature and
        humidity, and how hard you're riding. Two riders on the same route, at the same pace, can
        lose very different amounts of fluid.
      </p>
      <p style={articleTextStyle}>
        Weigh yourself just before and after exercise. Subtract your finishing weight from your
        starting weight (kg). Add the fluid you drank (L) and subtract any urine you passed (L).
        Divide by the duration in hours to estimate your sweat rate in L/h. Work out how much to
        drink separately. (
        <a
          href="https://www.nata.org/sites/default/files/2025-08/fluid_replacement_for_the_physically_active.pdf#page=7"
          style={articleLinkStyle}
        >
          NATA, Table 2
        </a>
        ){' '}
        <a href={appHref('en') + '100km/?example=ride'} style={articleLinkStyle}>
          See how drinks are spaced out over 100 km.
        </a>
      </p>
      <p style={articleTextStyle}>
        Temperature and humidity each push your sweat rate up independently, and they do it in
        different ways. Higher temperature simply makes your body produce more sweat to stay cool.
        Humidity makes that sweat less useful: cooling depends on sweat evaporating off your skin,
        and in humid air it evaporates more slowly. That's why a hot, humid day can feel harder to
        manage than a hot, dry day at the same reading on the thermometer: your body sweats just as
        hard but gets much less cooling benefit from it.
      </p>
      <p style={articleTextStyle}>
        This creates a tradeoff with your carb mix. If you mix your bottle strong to hit a high carb
        target, that same bottle can hold less plain fluid. On a hot ride, that concentrated mix may
        not give you enough water to keep up with sweat losses. Many riders solve this by carrying a
        separate plain-water bottle alongside the carb mix on hot days, rather than expecting one
        bottle to cover both hydration and fuel.
      </p>
      <p style={articleTextStyle}>
        You don't need to replace every gram of sweat loss in real time: running a small fluid
        deficit over a few hours is normal and well tolerated. But letting that deficit grow too
        large has costs. Significant dehydration hurts performance directly, and it also slows
        gastric emptying, which means the carbs you are drinking or eating get absorbed more slowly
        right when you need them fastest.
      </p>
      <p style={articleTextStyle}>
        The natural unit for that deficit is percent of body mass, because that is the unit every
        study reports its findings in, and because a liter means something very different to a 55 kg
        runner than to a 95 kg rider. For a 75 kg cyclist, one liter short is about 1.3% of body
        mass. Up to roughly 2%, the evidence for any reliable performance cost is weak, and the 2%
        figure itself is genuinely disputed: several blinded trials find nothing at 2–3%, while
        others find a clear drop at the same number. Treat it as a soft warning zone, not a cliff
        edge.
      </p>
      <p style={articleTextStyle}>
        The weather you build up the deficit in matters more than the number itself. Sawka,
        Cheuvront and Kenefick (2015) found the cost of a deficit negligible until skin temperature
        passes about 27 °C: in their tally of the literature, no study in the cold (2–10 °C) showed
        impairment, while 8 of 9 above 25 °C did. The same 2% deficit costs you close to nothing on
        a cold day and several percent of your performance in real heat. That is why Carb Fueling
        grades the same shortfall differently depending on the temperature you set: at 20 °C and
        below the bar stays green out to 2.5% of body mass, and at 30 °C and above only to 1.2%.
      </p>
      <p style={articleTextStyle}>
        The other end of the scale is rarer but more dangerous. Drinking past your sweat losses
        dilutes the{' '}
        <a href={faqHref('en', 'sodium-electrolytes-cycling')} style={articleLinkStyle}>
          sodium in your blood
        </a>{' '}
        and leads to exercise-associated hyponatremia. It is the one acute failure mode in this
        whole subject with a documented path to a hospital bed, and it typically catches slower
        finishers of long events who drink at every aid station "to be safe." So the hydration bar
        also turns red for a clear surplus: there is no prize for drinking more than you lose.
      </p>
      <p style={articleTextStyle}>
        Carb Fueling takes the temperature you set for your route and your riding effort, and uses
        them to estimate your fluid need in ml per hour alongside your carb plan, so you don't have
        to guess or run your own weigh-in test mid-ride. The figure above the hydration bar is your
        fluid balance as % of body mass: a minus is a shortfall, a plus means the plan has you
        drinking more than you sweat.
      </p>
      <p style={articleSourcesStyle}>
        Sources:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/26553489/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sawka, Cheuvront, Kenefick, Sports Med 2015
        </a>{' '}
        (the 27°C skin-temperature threshold above which dehydration starts affecting performance).
      </p>
      <p>
        <a href={appHref('en')} style={articleLinkStyle}>
          Plan your fluid and carb targets together →
        </a>
      </p>
    </FaqLayout>
  );
}
