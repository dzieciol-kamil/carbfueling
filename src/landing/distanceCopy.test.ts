import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import { DISTANCE_PRESETS, distanceTotals, presetForPath } from '../domain/distancePresets';
import { LANGS } from '../i18n/strings';
import { distanceCopy } from './distanceCopy';

const preset = (slug: string) => presetForPath(`/en/planner/${slug}/`)!;

describe('distanceCopy', () => {
  test('headline names the distance, in every language', () => {
    for (const lang of LANGS) {
      expect(distanceCopy(lang, preset('100km'), distanceTotals(preset('100km'))).h1).toContain(
        '100 km',
      );
    }
  });

  test('summary quotes the totals', () => {
    const p = preset('150km');
    const t = distanceTotals(p);
    const { summary } = distanceCopy('en', p, t);
    expect(summary).toContain(`${t.carbsG} g`);
    expect(summary).toContain(`${t.fluidL} L`);
  });

  test('uses the decimal comma where the language does', () => {
    const p = preset('100km');
    const t = distanceTotals(p);
    expect(Number.isInteger(t.fluidL)).toBe(false);
    expect(distanceCopy('pl', p, t).summary).toContain(String(t.fluidL).replace('.', ','));
  });

  test('a mile page says miles and the km it rides', () => {
    const { h1 } = distanceCopy('en', preset('100mi'), distanceTotals(preset('100mi')));
    expect(h1).toContain('100 mi');
    expect(h1).toContain('161 km');
  });
});

const landings = import.meta.glob<ComponentType>('./Landing.*.tsx', {
  import: 'default',
  eager: true,
});

describe('cycling examples on landing pages', () => {
  for (const lang of LANGS) {
    test(lang + ' lists every supported ride once with a base-aware URL', () => {
      const html = renderToStaticMarkup(createElement(landings['./Landing.' + lang + '.tsx']));
      const urls = Array.from(
        html.matchAll(/href="([^"]+\/planner\/\d+(?:km|mi)\/)"/g),
        (m) => m[1],
      );
      expect(urls).toEqual(
        DISTANCE_PRESETS.filter((p) => p.langs.includes(lang)).map(
          (p) => '__BASE__/' + lang + '/planner/' + p.slug + '/',
        ),
      );
    });

    test(lang + ' distinguishes starting bottles from the whole ride', () => {
      const p = preset('100km');
      const { summary } = distanceCopy(lang, p, distanceTotals(p));
      const nf = new Intl.NumberFormat(lang);
      expect(summary).toContain('165 g');
      expect(summary).toContain(nf.format(1.44) + ' L');
      expect(summary).toContain(nf.format(2.88) + ' L');
    });
  }
});
