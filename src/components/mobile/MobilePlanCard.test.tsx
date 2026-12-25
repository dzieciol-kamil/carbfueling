import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { LANGS, STR, type Lang } from '../../i18n/strings';
import { useAppStore } from '../../store/appStore';
import { MobilePlanCard, type PlanCardItem } from './MobilePlanCard';

// Server rendering reads the store's initial state, so the plan under test is written into it.
const initial = useAppStore.getInitialState();
const original = { ...initial };

beforeEach(() => {
  Object.assign(initial, {
    route: { ...initial.route, distance: 100, speed: 25 },
    fills: [
      { fid: 1, gid: 'g1', content: 'izo', from: 0, to: 40 },
      { fid: 2, gid: 'g2', content: 'gel', from: 40, to: 90 },
    ],
    foods: [{ id: 101, key: 'chew', name: 'Chews', carbs: 30, cont: true, from: 50, to: 68 }],
    shops: [{ id: 1, at: 50, name: 'Shop' }],
  });
});
afterEach(() => {
  Object.assign(initial, original);
});

/** The stepper labels on an opened card, in order. */
function labels(lang: Lang, item: PlanCardItem, selKey: string): string[] {
  initial.ui = { ...original.ui, lang, selKey };
  const html = renderToStaticMarkup(<MobilePlanCard item={item} />);
  return [...html.matchAll(/flex:1 1 auto">([^<]+)<\/span><button/g)].map((m) => m[1]);
}

describe('MobilePlanCard stepper labels', () => {
  test.each(LANGS)('%s: labels are in the UI language', (lang) => {
    const { stepFrom, stepTo, stepAt, stepPortion } = STR[lang];
    expect(labels(lang, { kind: 'fill', fid: 1 }, 'f1')).toEqual([stepFrom, stepTo]);
    const gel = labels(lang, { kind: 'fill', fid: 2 }, 'f2');
    expect(gel[0]).toBe(`${stepFrom} (${stepPortion} 1)`);
    expect(gel.at(-1)).toBe(`${stepTo} (${stepPortion} 4)`);
    expect(labels(lang, { kind: 'food', id: 101 }, 'x101')).toEqual([stepAt, stepTo]);
    expect(labels(lang, { kind: 'shop', id: 1 }, 's1')).toEqual([stepAt]);
  });

  // The tour's fill step points at these two labels by name.
  test.each(LANGS)('%s: the phone tour quotes the same From and To', (lang) => {
    const body = STR[lang].tourFillBodyMobile.toLowerCase();
    const quoted = [...body.matchAll(/[„‘«]([^”’“»]+)[”’“»]/g)].map((m) => m[1]);
    expect(quoted).toEqual([STR[lang].stepFrom, STR[lang].stepTo]);
  });
});
