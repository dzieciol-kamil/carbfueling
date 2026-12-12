import { faqHref, appHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function HeatCarbPlanEn() {
  return (
    <FaqLayout lang="en" slug="heat-carb-plan">
      <h1 style={articleH1Style}>How heat changes your carb plan (it's not just "drink more")</h1>
      <p style={articleTextStyle}>
        Heat raises your sweat rate, and it also puts extra strain on your body as it tries to hold
        its core temperature. To cool down, your body sends more blood to your skin. That blood has
        to come from somewhere else, and one of the places it gets pulled from is your gut. This is
        a normal, healthy response that matters for fueling.
      </p>
      <p style={articleTextStyle}>
        With less blood flow to the gut, digestion slows down. Studies on exercise in the heat show
        that gastric emptying and carbohydrate absorption can markedly drop when core temperature
        climbs and the body prioritizes cooling. So in the heat you sweat more, and your gut can
        also become somewhat less able to process what you feed it.
      </p>
      <p style={articleTextStyle}>
        This is why "just drink more" is incomplete advice. If your gut's absorption capacity is
        already under some pressure from heat stress, adding more fluid is good, but pushing the
        same strong carb concentration on top of that extra fluid can backfire. The result is
        sometimes bloating, nausea, or cramping.
      </p>
      <p style={articleTextStyle}>
        A better approach for hot rides is to dilute your bottles slightly. Your fluid needs go up a
        lot in the heat, so if you keep the same carb concentration per bottle, you end up forcing
        more total sugar through a gut that's working with less blood flow. Diluting keeps the
        concentration closer to what your gut can comfortably handle while still meeting your higher
        fluid needs.
      </p>
      <p style={articleTextStyle}>
        It also helps to lean on liquid, lower-osmolality carb sources rather than dense gels when
        the heat is on. A gel is a concentrated dose your gut has to dilute using its own fluid
        reserves (unless you chase it with a lot of plain water); a well-mixed bottle is already at
        a gentler concentration. And don't forget sodium: sweat rate and sodium loss both climb with
        heat, so your electrolyte needs go up alongside your fluid needs (more on that in{' '}
        <a href={faqHref('en', 'sodium-electrolytes-cycling')} style={articleLinkStyle}>
          our sodium and electrolytes article
        </a>
        ).
      </p>
      <p style={articleTextStyle}>
        Heat acclimatization makes a difference too. Riders who train in hot conditions for one to
        two weeks adapt: they sweat more efficiently, and their gut tends to tolerate heat stress
        better during exercise. Someone who's been riding in the heat all summer will handle a hot
        day very differently from someone hitting their first heat wave of the season, so your plan
        should account for how acclimatized you actually are, not just the forecast temperature.
      </p>
      <p style={articleTextStyle}>
        None of this means you need to overhaul your fueling for a normal warm day. This mainly
        matters for genuinely hot, long efforts, where the fluid and gut-tolerance tradeoffs really
        start to bite. Carb Fueling takes the route temperature as an input and adjusts your fluid
        estimate accordingly, so when you're planning a hot ride, you see both your fluid and carb
        needs and can adjust your intake instead of guessing.
      </p>
      <p style={articleSourcesStyle}>
        Sources:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/41138215/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Mougin et al., J Appl Physiol 2025
        </a>{' '}
        (heat cuts exogenous carbohydrate oxidation by ~20% even with full hydration maintained,
        mainly via reduced gut absorption).
      </p>
      <p>
        <a href={appHref('en')} style={articleLinkStyle}>
          Plan your next hot-weather ride →
        </a>
      </p>
    </FaqLayout>
  );
}
