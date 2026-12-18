import { describe, expect, test } from 'vitest';
import { distanceTotals, presetForPath } from '../domain/distancePresets';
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
