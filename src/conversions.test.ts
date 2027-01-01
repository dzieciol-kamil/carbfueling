import { expect, test, vi } from 'vitest';
import { conversionTracker, isRideExample, plannerSource, track } from './conversions';
import { LANGS } from './i18n/strings';

const site = 'https://carbfueling.com';
test('only localized 100 km examples opt in, including on preview, never shared plans', () => {
  for (const lang of LANGS) {
    const path = '/' + lang + '/planner/100km/?example=ride';
    expect(isRideExample(new URL(site + path))).toBe(true);
    const preview = new URL(site + '/preview' + path);
    expect(isRideExample(preview)).toBe(true);
    expect(plannerSource(preview, '')).toBeNull();
  }
  for (const path of [
    '/pl/planner/100km/',
    '/pl/planner/100km/?example=ride#plan',
    '/pl/planner/100km/?example=ride&p=secret',
    '/pl/planner/100km/?example=other',
    '/pl/planner/100mi/?example=ride',
    '/pl/planner/?example=ride',
    '/fr/planner/100km/?example=ride',
    '/other/pl/planner/100km/?example=ride',
  ]) {
    expect(isRideExample(new URL(site + path))).toBe(false);
  }
});

test('the example keeps a fixed public source through a language change', () => {
  const href = site + '/pl/planner/100km/?example=ride&email=private';
  const referrer = site + '/pl/faq/bottle-vs-gel/?private#secret';
  expect(plannerSource(new URL(href), '')).toBe('pl/distance/example/100km');
  const count = vi.fn();
  const location = { href };
  vi.stubGlobal('window', { location, goatcounter: { count } });
  vi.stubGlobal('document', { referrer, readyState: 'complete' });
  try {
    track('sample_open');
    track('sample_open');
    location.href = site + '/en/planner/100km/';
    track('sample_visible');
    track('sample_kept_changed');
    expect(count.mock.calls.map(([hit]) => hit.path)).toEqual([
      'sample_open/pl/faq/bottle-vs-gel/example/100km',
      'sample_visible/pl/faq/bottle-vs-gel/example/100km',
      'sample_kept_changed/pl/faq/bottle-vs-gel/example/100km',
    ]);
  } finally {
    vi.unstubAllGlobals();
  }
});

test('uses only known public source labels and excludes preview, local and external paths', () => {
  const page = new URL(site + '/pl/planner/?p=payload');
  expect(plannerSource(page, site + '/pl/faq/hydration-water-per-hour/?email=private#secret')).toBe(
    'pl/faq/hydration-water-per-hour',
  );
  expect(plannerSource(page, site + '/pl/')).toBe('pl');
  expect(plannerSource(page, site + '/pl/faq/')).toBe('pl/faq');
  for (const ref of [
    site + '/pl/faq/secret/',
    'https://outside.test/pl/faq/',
    site + '/pl/planner/?p=secret',
    '',
  ]) {
    expect(plannerSource(page, ref)).toBe('pl/planner');
  }
  expect(plannerSource(new URL(site + '/pl/planner/100km/'), '')).toBe('pl/distance');
  expect(plannerSource(new URL(site + '/preview/pl/planner/'), '')).toBeNull();
  expect(plannerSource(new URL('http://localhost:5173/pl/planner/'), '')).toBeNull();
});

test.each(['first_autoplan', 'first_manual_plan'] as const)(
  'one first result per page, starting with %s',
  (first) => {
    const send = vi.fn();
    const track = conversionTracker(send);
    track('sample_visible');
    track('sample_visible');
    track(first);
    track('first_autoplan');
    track('first_manual_plan');
    expect(send.mock.calls).toEqual([['sample_visible'], [first]]);
  },
);
