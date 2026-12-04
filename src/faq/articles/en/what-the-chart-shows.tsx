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
        Every point on the chart corresponds to what you plan to eat or drink at that point on the
        route. A gel, a sip of water or mix from your bottle, a banana at a rest stop. The chart
        records it exactly where it's set to happen on the route, not as one total for the whole
        ride.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/intake-vessels.jpg')}
        alt="Bottle and gel entries in Carb Fueling's plan list, each labeled with its content and amount."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Food and drink don't turn into usable fuel the moment they reach your mouth. They land in
        your stomach and gut first, and digest gradually. There's a real lag between eating
        something and your body being able to use it. The chart shows this whole process — carbs sit
        in your stomach for a while, waiting, instead of becoming available the instant you swallow
        them.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/gut-strip.jpg')}
        alt="The stomach-content strip at the top of the chart, filling up and draining as carbs digest."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        No matter how much you eat, your gut can only push a limited amount of carbohydrate into
        your bloodstream each hour. This is the absorption limit, and it shows up on the chart as a
        flat ceiling line. With a good glucose-fructose blend, that ceiling sits at roughly 90g per
        hour for most riders — see{' '}
        <a href={faqHref('en', 'carb-transporter-mix')} style={articleLinkStyle}>
          why this ceiling exists and how mixing sugars raises it
        </a>
        . Eating more than the cap doesn't help — the extra just sits in your stomach longer.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/absorption-cap.jpg')}
        alt="The flat dotted absorption-limit line sitting above the rising requirement and absorbed lines."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        The dashed "Requirement" line is the demand side of the picture. It shows how many carbs
        your ride requires each hour, based on how hard you're working at that point — climb a steep
        hill and it rises, roll down the other side and it drops. Against it sits "absorbed": how
        much carbohydrate your body has actually taken in and can use, held back by two things at
        once — how much you've eaten, and the absorption limit. Even a well-fed rider can't push
        absorbed past the ceiling. Watching these two lines side by side, hour by hour, is the core
        skill of reading this chart.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/need-absorbed.jpg')}
        alt="Requirement and absorbed lines together, with the gap between them shaded to show the deficit."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        When absorbed drops below the requirement for a stretch of the route, that gap gets marked
        as a deficit. This is where bonk risk quietly builds — not in one dramatic moment, but
        minute by minute, hour by hour. See{' '}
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
        Fluid works the same way, on its own pair of lines: fluid drunk versus sweat loss, tracking
        hydration instead of carbs.
      </p>
      <img
        src={assetHref('/faq/what-the-chart-shows/fluid-lines.png')}
        alt="The fluid drunk and sweat loss lines on the chart's hydration view."
        style={articleImgStyle}
      />
      <p style={articleTextStyle}>
        Seeing this whole pipeline laid out, instead of one number, is the actual point of the
        chart. It turns "did I eat enough today" from a question you answer after the ride into
        something you can watch coming, hours ahead, and fix before it becomes a problem.
      </p>
      <p>
        <a href={appHref('en')} style={articleLinkStyle}>
          Watch your own fueling line →
        </a>
      </p>
    </FaqLayout>
  );
}
