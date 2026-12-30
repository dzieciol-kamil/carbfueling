import { expect, test, vi } from 'vitest';
import { conversionTracker, plannerSource } from './conversions';

const site = 'https://carbfueling.com';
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
