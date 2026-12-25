import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, expect, test } from 'vitest';
import { LANGS, STR } from '../../i18n/strings';
import { useAppStore } from '../../store/appStore';
import { MobilePlanCard } from './MobilePlanCard';
import { MobileRouteSheet } from './MobileRouteSheet';

// Server rendering reads the store's initial state, so the plan under test is written into it.
const initial = useAppStore.getInitialState();
const original = { ...initial };
afterEach(() => {
  Object.assign(initial, original);
});

test('a plan card names the product as the library does, not as it was when placed', () => {
  initial.foods = [{ id: 1, key: 'gel', name: 'Energy gel', carbs: 22, from: 10, to: 10 }];
  initial.ui = { ...original.ui, lang: 'pl' };
  const html = renderToStaticMarkup(<MobilePlanCard item={{ kind: 'food', id: 1 }} />);
  expect(html).toContain('Żel energetyczny');
  expect(html).not.toContain('Energy gel');
});

test.each(LANGS)('%s: the route sheet says when a GPX file could not be read', (lang) => {
  initial.ui = { ...original.ui, lang, routeSheet: true };
  expect(renderToStaticMarkup(<MobileRouteSheet />)).not.toContain(STR[lang].gpxBad);
  initial.route = { ...original.route, gpxError: 'gpxBad' };
  expect(renderToStaticMarkup(<MobileRouteSheet />)).toContain(STR[lang].gpxBad);
});
