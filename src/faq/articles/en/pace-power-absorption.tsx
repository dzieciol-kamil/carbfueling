import { faqHref, appHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function PacePowerAbsorptionEn() {
  return (
    <FaqLayout lang="en" slug="pace-power-absorption">
      <h1 style={articleH1Style}>Does your pace or power affect how much you can absorb?</h1>
      <p style={articleTextStyle}>
        Two numbers are easy to mix up: how many carbs your effort burns per hour, and how many your
        gut can absorb per hour. Burn rate rises directly with how hard you ride. Absorption rate is
        set mostly by a separate system in your intestine and does not rise the same way.
      </p>
      <p style={articleTextStyle}>
        Carb Fueling's intensity setting (low, mid, high) covers the demand side: it estimates how
        many carbs a given route burns per hour based on how hard you're riding. Your gut's
        absorption ceiling is a largely separate limit, set by the transport proteins in your
        intestinal wall and explained in{' '}
        <a href={faqHref('en', 'carb-transporter-mix')} style={articleLinkStyle}>
          why you can't absorb more than about 90g of carbs per hour
        </a>
        .
      </p>
      <p style={articleTextStyle}>
        For most of the intensity range you'll actually ride at, that ceiling stays roughly
        constant. Whether you're spinning easy or holding a solid tempo, your gut can move around
        60g/h from a single carb source, or up to about 90g/h from a good glucose-fructose blend.
        Riding harder raises what you need without automatically raising what you can take in.
      </p>
      <p style={articleTextStyle}>
        That changes at the extreme end of the effort scale. Above roughly 80-90% of your maximum
        effort (hard sprints, or racing at threshold or above), your body redirects blood flow away
        from your gut toward your working muscles and skin. With less blood reaching the intestine,
        gastric emptying and absorption slow down. At truly maximal efforts your ceiling can drop
        just as your demand peaks, which is a big part of why very hard efforts cause stomach
        trouble so much more often.
      </p>
      <p style={articleTextStyle}>
        Most endurance riding (steady, moderate-to-hard, multi-hour efforts) never reaches that
        zone, so you can reasonably assume your trained absorption ceiling holds for the whole ride.
        Fueling gets harder when you race at very high sustained intensity: you need more carbs, and
        at the same time your capacity to absorb them can shrink.
      </p>
      <p style={articleTextStyle}>
        This is one reason{' '}
        <a href={faqHref('en', 'gut-training-carb-tolerance')} style={articleLinkStyle}>
          gut training
        </a>{' '}
        should include some practice at race-relevant hard efforts, not only easy rides. How well
        you tolerate carbs on an easy spin tells you little about how you'll tolerate them deep into
        a hard race, so test your fueling at the intensity you'll actually race.
      </p>
      <p style={articleTextStyle}>
        Carb Fueling shows both numbers side by side: the intensity setting drives how many carbs
        your ride demands, and your mix ratio sets the ceiling for how many you can absorb. With
        both on screen, you can see when a plan asks more of your gut than it can deliver.
      </p>
      <p style={articleSourcesStyle}>
        Sources:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/28589631/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Costa et al., Aliment Pharmacol Ther 2017
        </a>{' '}
        (systematic review: at high exercise intensity, blood is redirected away from the gut,
        slowing gastric emptying and absorption).
      </p>
      <p>
        <a href={appHref('en')} style={articleLinkStyle}>
          See your demand and your ceiling together →
        </a>
      </p>
    </FaqLayout>
  );
}
