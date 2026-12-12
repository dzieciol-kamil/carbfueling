import { faqHref, appHref, assetHref } from '../../../urls';
import {
  FaqLayout,
  articleH1Style,
  articleImgStyle,
  articleLinkStyle,
  articleTextStyle,
} from '../../FaqLayout';

export default function WhatTheChartShowsEn() {
  return (
    <FaqLayout lang="en" slug="what-the-chart-shows">
      <h1 style={articleH1Style}>What the chart actually shows: from bottle to bloodstream</h1>
      <p style={articleTextStyle}>
        The chart shows what you plan to eat or drink at a given place on the route: a gel, a sip of
        water or mix from your bottle, a banana at a rest stop. The chart records it exactly where
        it's set to happen on the route, not as one total for the whole ride.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/intake-vessels.jpg')}
        alt="Bottle and gel entries in Carb Fueling's plan list, each labeled with its content and amount."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Food and drink don't turn into usable fuel the moment they reach your mouth. They land in
        your stomach and gut first, where they digest gradually. There's a real lag between eating
        something and your body being able to use it. The chart shows this whole process: carbs wait
        in your stomach for a while instead of becoming available the instant you swallow them.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/gut-strip.jpg')}
        alt="The stomach-content strip at the top of the chart, filling up and draining as carbs digest."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        No matter how much you eat, your gut can only push a limited amount of carbohydrate into
        your bloodstream each hour. This is the absorption limit, and it shows up on the chart as a
        flat ceiling line. With a good glucose-fructose blend, that limit sits at roughly 90g per
        hour for most riders. See{' '}
        <a href={faqHref('en', 'carb-transporter-mix')} style={articleLinkStyle}>
          why this ceiling exists and how mixing sugars raises it
        </a>
        . Eating more than the limit doesn't help: the extra sits in your stomach longer.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/absorption-cap.jpg')}
        alt="The flat dotted absorption-limit line sitting above the rising requirement and absorbed lines."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        The dashed "Requirement" line is the demand side. It shows how many carbs your ride requires
        each hour, based on how hard you're working at that point. With a GPX file loaded and the
        GPX profile switched on, climb a steep hill and it rises; roll down the other side and it
        drops. Against it sits "absorbed": how much carbohydrate your body has actually taken in and
        can use. Two things hold it back at once: how much you've eaten and the absorption limit.
        Even a well-fed rider can't push the absorbed line past that limit. Reading this chart comes
        down to watching these two lines side by side, hour by hour.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/need-absorbed.jpg')}
        alt="Requirement and absorbed lines together, with the gap between them shaded to show the deficit."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        When absorbed drops below the requirement for a stretch of the route, the gap between the
        two lines gets marked as a deficit. This is where bonk risk quietly builds, minute by minute
        and hour by hour, rather than in one dramatic moment. See{' '}
        <a href={faqHref('en', 'bonk-crisis')} style={articleLinkStyle}>
          what happens when that gap runs on too long
        </a>
        , and how a small, ignored deficit turns into a real crisis on the bike.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/deficit.jpg')}
        alt="A close-up of the shaded deficit gap between the requirement and absorbed lines early in the ride."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Fluid has its own pair of lines: fluid drunk versus sweat loss. You read them like the carb
        lines, but the hydration view has no stomach strip, and the absorption limit isn't a
        ceiling. The fluid line can go above it, and then it shifts from yellow to orange to red.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/fluid-lines.png')}
        alt="The fluid drunk and sweat loss lines on the chart's hydration view."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        The chart lays out this whole pipeline instead of one number so that "did I eat enough
        today" stops being a question you answer after the ride and becomes something you can watch
        coming, hours ahead, and fix before it becomes a problem.
      </p>
      <p>
        <a href={appHref('en')} style={articleLinkStyle}>
          Watch your own fueling line →
        </a>
      </p>
    </FaqLayout>
  );
}
