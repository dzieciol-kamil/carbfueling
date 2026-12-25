import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { LANGS, STR } from '../../i18n/strings';
import { useAppStore } from '../../store/appStore';
import { MobileRouteSheet } from './MobileRouteSheet';
import type { MobileStepperProps } from './MobileStepper';

let steppers: MobileStepperProps[] = [];
vi.mock('./MobileStepper', () => ({
  MobileStepper: (props: MobileStepperProps) => {
    steppers.push(props);
    return null;
  },
}));

// Server rendering reads the store's initial state, so the plan under test is written into it.
const initial = useAppStore.getInitialState();
const original = { ...initial };
beforeEach(() => {
  steppers = [];
});
afterEach(() => {
  Object.assign(initial, original);
  useAppStore.setState({ route: original.route });
});

function openSheet(route: Partial<typeof original.route>, lang = original.ui.lang) {
  initial.route = { ...original.route, ...route };
  initial.ui = { ...original.ui, lang, routeSheet: true };
  useAppStore.setState({ route: initial.route });
  renderToStaticMarkup(<MobileRouteSheet />);
}
const stepper = (label: string) => steppers.find((s) => s.label === label);

test.each(LANGS)('%s: a plan by time shows its hours and minutes, not a distance', (lang) => {
  const s = STR[lang];
  openSheet({ mode: 'time', hours: 3, minutes: 20 }, lang);
  expect(stepper(s.hours)?.value).toBe(3);
  expect(stepper(s.minutes)?.value).toBe(20);
  expect(stepper(s.distance + ' (km)')).toBeUndefined();
  expect(stepper(s.speed + ' (km/h)')).toBeUndefined();
});

test('the hours and minutes steppers change the plan', () => {
  const s = STR[original.ui.lang];
  openSheet({ mode: 'time', hours: 3, minutes: 20 });
  stepper(s.hours)?.onChange(4);
  stepper(s.minutes)?.onChange(25);
  expect(useAppStore.getState().route).toMatchObject({ mode: 'time', hours: 4, minutes: 25 });
});

test('a plan by distance keeps distance and speed', () => {
  const s = STR[original.ui.lang];
  openSheet({ mode: 'route', sport: 'cycling' });
  expect(stepper(s.distance + ' (km)')).toBeDefined();
  expect(stepper(s.speed + ' (km/h)')).toBeDefined();
  expect(stepper(s.hours)).toBeUndefined();
});
