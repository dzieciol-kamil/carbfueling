import { faqHref, appHref } from '../../../urls';
import { FaqLayout, articleH1Style, articleLinkStyle, articleTextStyle } from '../../FaqLayout';

export default function DiyFlavorAdditivesEn() {
  return (
    <FaqLayout lang="en" slug="diy-flavor-additives">
      <h1 style={articleH1Style}>
        DIY flavor additives: simple ways to make the contents of your bottle or gel taste better
      </h1>
      <p style={articleTextStyle}>
        On a long ride, flavor is more than a nice extra. After a few hours, the same sweet taste
        gets harder to stomach (this is sometimes called flavor fatigue). Your mix has not changed,
        but your tolerance for it has. If you have a way to vary or improve the flavor, it is much
        easier to stick to your drinking and eating plan, and that matters a lot more than it
        sounds: a carb plan only works if you follow it.
      </p>
      <p style={articleTextStyle}>
        Flavor essences or extracts are the simplest fix. A few drops of lemon, lime, or orange
        juice go a long way. They add no meaningful calories and do not change the osmolality of
        your drink, so they will not upset your stomach or change how the mix is absorbed.
      </p>
      <p style={articleTextStyle}>
        Freeze-dried fruit powder is another option. It gives you real fruit flavor, plus a small
        amount of extra carbs, which is more of a bonus than a problem. The one issue is that it can
        clump if you tip it straight into a full bottle. That is easy to avoid: mix the powder into
        a small amount of water first, until it forms a smooth paste or slurry, then pour in the
        rest of the liquid. This is more of a fix for a bottle or gel you prepare at home.
      </p>
      <p style={articleTextStyle}>
        Hibiscus, or a light tea infusion, is worth trying if you want a natural sour edge. Hibiscus
        is naturally tart, so adding it lets you cut back on added citric acid or lemon while still
        getting a pleasant sharpness in the mix. It is a good way to vary the sour side of your
        recipe beyond plain citric acid. In Carb Fueling, you can already choose lemon or lime
        instead of citric acid for that part of the mix, so hibiscus is simply one more option to
        rotate in.
      </p>
      <p style={articleTextStyle}>
        Do not overlook salt itself. A small pinch supplies sodium, and it also works as a flavor
        enhancer, the same way a pinch of salt rounds out a dish that tastes flat. If your mix
        tastes dull or one-dimensional, a little extra salt is often the fix, separate from whatever
        your overall sodium target is (see{' '}
        <a href={faqHref('en', 'sodium-electrolytes-cycling')} style={articleLinkStyle}>
          how much sodium you actually need on the bike
        </a>
        ).
      </p>
      <p style={articleTextStyle}>
        For the sweetener side of your mix (sugar, honey, or a formulated maltodextrin-fructose
        blend), see{' '}
        <a href={faqHref('en', 'honey-sugar-diy-mix')} style={articleLinkStyle}>
          honey or table sugar instead of a store-bought mix
        </a>
        . Flavor additions like the ones above work alongside any of those choices; they change
        taste, not the underlying carb math.
      </p>
      <p>
        <a href={appHref('en')} style={articleLinkStyle}>
          Set your sweetener and sour ingredient →
        </a>
      </p>
    </FaqLayout>
  );
}
