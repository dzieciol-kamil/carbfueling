import { faqHref, appHref } from '../../../urls';
import { FaqLayout, articleH1Style, articleLinkStyle, articleTextStyle } from '../../FaqLayout';

export default function BottleVsGelEn() {
  return (
    <FaqLayout lang="en" slug="bottle-vs-gel">
      <h1 style={articleH1Style}>Bottle or gel? When and what to choose</h1>
      <p style={articleTextStyle}>
        Carbs can reach your body in a few different forms: dissolved in a bottle, packed into a
        gel, or eaten as solid food. Each format has its own trade-off. A fueling plan works when
        you pick the right one for the moment instead of one format for the whole race.
      </p>
      <p style={articleTextStyle}>
        In this example, the drink provides about 121 g of carbs over the whole ride. That leaves
        about 44 g to reach the planned 165 g. Two gels with 22 g of carbs each cover the difference
        at 33 and 67 km.{' '}
        <a href={appHref('en') + '100km/?example=ride'} style={articleLinkStyle}>
          See when to take each gel on a 100 km ride.
        </a>
      </p>
      <p style={articleTextStyle}>
        A bottle mix is the easiest format to fuel with continuously. You sip at your own pace, and
        each sip delivers carbs and fluid together, which is efficient on hot rides where you need
        both anyway. The catch is that one bottle holds one concentration. Once it's mixed, you
        can't change it mid-ride, and when it's empty, refilling it needs a plan: a shop or a
        support stop. We cover the logistics in a separate article on{' '}
        <a href={faqHref('en', 'bottle-refill-planning')} style={articleLinkStyle}>
          planning bottle refills
        </a>
        .
      </p>
      <p style={articleTextStyle}>
        Gels solve the storage problem. A single gel packet is small and energy-dense, so you can
        carry several hours of carbs in a jersey pocket with practically no weight or bulk. Dosing
        is precise: each packet has a known, fixed amount of carbs, so you don't have to guess how
        much you just took in. The downside is that a gel is concentrated. Taken on its own, without
        water, it can sit heavy in the stomach or move through your gut faster than you'd like. Most
        gels work best with a water chaser. And each packet leaves a wrapper you have to stash
        somewhere until you can bin it.
      </p>
      <p style={articleTextStyle}>
        Solid food is the format people often forget to plan around, but it works really well on
        longer, steadier stretches. Chewing and slower digestion aren't a problem when your
        intensity is low enough, and real food adds taste and texture that sweet gels and sports
        drink alone can't give you. On very long days, that variety matters a lot, because it
        "resets" the sweet taste in your mouth and lets you keep taking in carbs even when you have
        no appetite left for sugar. Intensity and terrain can get in the way: it's hard to chew and
        swallow while pushing hard, and awkward to eat at all on technical, bumpy terrain where you
        need both hands on the bar.
      </p>
      <p style={articleTextStyle}>
        In practice, most riders blend formats rather than pick one for the whole race. The bottle
        is the steady base, sipped throughout. A gel is the fast top-up before a hard effort, like a
        long climb or an attack, when you want carbs in quickly without stopping to drink from a
        bottle. Solid food fills the calm, steady stretches, where chewing costs you nothing and a
        change of taste helps you stomach another gel later on.
      </p>
      <p style={articleTextStyle}>
        Carb Fueling lets you plan with all three formats in one place. Add a carb bottle, a gel, or
        a banana to your plan, and the app shows you whether the combination actually covers your
        carb need hour by hour, not just as a ride total.
      </p>
      <p>
        <a href={appHref('en')} style={articleLinkStyle}>
          Build a plan that mixes bottle, gel, and food →
        </a>
      </p>
    </FaqLayout>
  );
}
