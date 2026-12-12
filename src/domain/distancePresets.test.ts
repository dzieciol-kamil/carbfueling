import { describe, expect, test } from 'vitest';
import { DISTANCE_PRESETS, distanceTotals, presetForPath } from './distancePresets';
import { coverageStatus, hydrationStatus, planSummary, totalHours } from './fuel';

const STOPS: Record<string, number> = {
  '50km': 0,
  '100km': 1,
  '150km': 2,
  '200km': 3,
  '50mi': 1,
  '100mi': 2,
};

describe('DISTANCE_PRESETS', () => {
  test('cover the six pages, miles only in English', () => {
    expect(DISTANCE_PRESETS.map((p) => p.slug)).toEqual([
      '50km',
      '100km',
      '150km',
      '200km',
      '50mi',
      '100mi',
    ]);
    for (const p of DISTANCE_PRESETS) {
      if (p.unit === 'mi') expect(p.langs).toEqual(['en']);
      else expect(p.langs.length).toBeGreaterThan(1);
    }
  });

  test('ride 80 and 161 km for the mile pages', () => {
    expect(presetForPath('/en/planner/50mi/')?.km).toBe(80);
    expect(presetForPath('/en/planner/100mi/')?.km).toBe(161);
  });

  for (const p of DISTANCE_PRESETS) {
    describe(p.slug, () => {
      const { route, mix, gear, fills, foods } = p.demo;
      const s = planSummary({ route, mix, gear, fills, foods, foodLib: [] });

      test('rides its own distance', () => {
        expect(route.distance).toBe(p.km);
      });

      test('is green on the carb badge', () => {
        expect(
          coverageStatus(
            s.carbRateGph,
            totalHours(route),
            s.carbPlannedRateGph,
            s.carbAbsCapGph,
            s.carbTargetGph,
            route.intensity,
          ),
        ).toBe('good');
      });

      test('is green on the hydration badge', () => {
        expect(hydrationStatus(s.waterBalancePct, route.temp)).toBe('good');
      });

      test('has the planned number of stops, refilling every bottle at each', () => {
        const expected = STOPS[p.slug];
        expect(p.demo.shops).toHaveLength(expected);
        for (const stop of p.demo.shops) {
          for (const v of gear) {
            expect(fills.filter((f) => f.gid === v.gid && f.from === stop.at)).toHaveLength(1);
          }
        }
      });

      test('totals are whole, positive numbers', () => {
        const t = distanceTotals(p);
        expect(t.carbsG).toBeGreaterThan(0);
        expect(t.fluidL).toBeGreaterThan(0);
        expect(t.stops).toBe(p.demo.shops.length);
        expect(t.bottles).toBe(gear.length);
        expect(Number.isInteger(t.carbsG)).toBe(true);
      });
    });
  }
});

describe('presetForPath', () => {
  test('finds the preset under a preview prefix', () => {
    expect(presetForPath('/preview/en/planner/100km/')?.slug).toBe('100km');
  });
  test('is null for the plain planner and unknown slugs', () => {
    expect(presetForPath('/en/planner/')).toBeNull();
    expect(presetForPath('/en/planner/75km/')).toBeNull();
  });
});
