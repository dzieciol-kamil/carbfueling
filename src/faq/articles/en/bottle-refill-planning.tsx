import { appHref, assetHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleImgStyle,
  articleLinkStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function BottleRefillPlanningEn() {
  return (
    <FaqLayout lang="en" slug="bottle-refill-planning">
      <h1 style={articleH1Style}>Planning bottle refills on a long ride</h1>
      <p style={articleTextStyle}>
        Once a ride is longer than a couple of bottles' worth of mix, you can't fit your whole carb
        supply in your bottles at the start line. You need refill points and a plan for what goes in
        each bottle when you get there.
      </p>
      <p style={articleTextStyle}>
        A 100 km example. Start with two 720 ml bottles, one with water and one with a carb drink.
        Refill both at 50 km.{' '}
        <a href={appHref('en') + '100km/?example=ride'} style={articleLinkStyle}>
          See the refills on the 100 km ride.
        </a>
      </p>
      <p style={articleTextStyle}>
        Start with your total carb and fluid demand for the full distance (Carb Fueling calculates
        both from your route and conditions). Compare that to what your containers can actually
        hold. Any shortfall has to come from somewhere along the way: a shop, a support stop, or a
        water fountain.
      </p>
      <img
        src={assetHref('/faq/bottle-refill-planning/shop-stops.png')}
        alt="Carb Fueling route timeline with shop-stop pins placed between bottle refills."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        You can place a "shop stop" at each refill point on your route. Then you can set the bottle
        refills at those stops yourself, or use the "Suggest a plan" button, which can plan them
        there. For each fill, Carb Fueling shows how many grams of powder (your carb mix) to measure
        out and how much water to add, and so does the printout. You can mark products you'll buy
        along the way (gels, bananas) as "at a stop."
      </p>
      <p style={articleTextStyle}>
        Put stops before a gap gets too big, not after. Refilling with 15-20% of your supply left
        fits the plan; refilling at 0% means you're in a crisis.
      </p>
      <p>
        <a href={appHref('en')} style={articleLinkStyle}>
          Add shop stops to your route →
        </a>
      </p>
    </FaqLayout>
  );
}
