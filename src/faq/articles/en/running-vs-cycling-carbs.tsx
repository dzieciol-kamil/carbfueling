import { faqHref, appHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleLinkStyle,
  articleSourcesStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function RunningVsCyclingCarbsEn() {
  return (
    <FaqLayout lang="en" slug="running-vs-cycling-carbs">
      <h1 style={articleH1Style}>
        Running vs. cycling: how carb needs and absorption really differ
      </h1>
      <p style={articleTextStyle}>
        Runners often assume their gut is worse at handling carbs than a cyclist's. The research
        says something more specific: your absorption machinery doesn't change between the two
        sports. What changes is how much mechanical load the runner takes on at the same time, and
        that's why the same on-paper numbers can play out very differently in practice.
      </p>
      <p style={articleTextStyle}>
        Studies comparing exogenous carb oxidation directly between running and cycling at similar
        effort found no meaningful difference in how much carb the body actually processed per hour.
        The gut's absorption limit, set by the sugar transporters in the intestinal wall and
        explained in our article on{' '}
        <a href={faqHref('en', 'carb-transporter-mix')} style={articleLinkStyle}>
          why you can't absorb more than about 90g of carbs per hour
        </a>
        , is a property of your gut, not of the sport you happen to be doing.
      </p>
      <p style={articleTextStyle}>
        So why does running so often feel worse? Because absorption capacity and comfort aren't the
        same thing. Running adds mechanical stress that cycling doesn't have: every footstrike
        bounces the stomach and raises intra-abdominal pressure in a way pedaling never does. Any
        hard effort also shifts blood flow away from the gut (covered in our article on{' '}
        <a href={faqHref('en', 'pace-power-absorption')} style={articleLinkStyle}>
          whether pace or power affects what you can absorb
        </a>
        ). Together, that jostling and the blood shift are enough to tip a stomach that would have
        been fine on a bike into real trouble on foot.
      </p>
      <p style={articleTextStyle}>
        Studies of ultra-distance events back this up: they put gastrointestinal complaints at
        70-85% of runners over multi-stage or 24-hour races. Comparable studies of cyclists found no
        link at all between what riders ate or drank and whether they had GI symptoms. With the same
        fuel and roughly the same intensity, the outcome is very different, because the sport itself
        is part of the stress, not just the effort.
      </p>
      <p style={articleTextStyle}>
        The practical takeaway isn't "eat less because your gut is weaker." It's more like "eat with
        less margin for error, because the same gram-for-gram plan has less room to go wrong." The
        carbs-per-hour ranges by intensity and duration in our article on{' '}
        <a href={faqHref('en', 'carbs-per-hour-by-intensity')} style={articleLinkStyle}>
          how many carbs per hour you actually need
        </a>{' '}
        were built around cycling. For a run of the same duration and intensity, it makes more sense
        to aim for the lower end of that range, or a step below it, than for the top.
      </p>
      <p style={articleTextStyle}>
        This is also why gut training doesn't transfer perfectly between sports. A stomach that
        handles 80g/h comfortably on the bike hasn't been tested against footstrike impact at all,
        because the mechanical stressor is absent from that training. See our article on{' '}
        <a href={faqHref('en', 'gut-training-carb-tolerance')} style={articleLinkStyle}>
          training your gut
        </a>
        . In practice, if you want to raise your carb tolerance for running, you need to do the
        gut-training progression while running, not just on the bike.
      </p>
      <p style={articleSourcesStyle}>
        Sources:{' '}
        <a
          href="https://pubmed.ncbi.nlm.nih.gov/21049089/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Pfeiffer et al., Med Sci Sports Exerc 2011
        </a>{' '}
        (carb oxidation, running vs. cycling);{' '}
        <a
          href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4701764/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Costa et al., Sports Med Open 2016
        </a>{' '}
        (GI symptoms in ultramarathon runners);{' '}
        <a
          href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11753326/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Eur J Appl Physiol 2024
        </a>{' '}
        (GI symptoms and nutrition in a non-professional cycling event).
      </p>
      <p>
        <a href={appHref('en')} style={articleLinkStyle}>
          Plan your carb intake →
        </a>
      </p>
    </FaqLayout>
  );
}
