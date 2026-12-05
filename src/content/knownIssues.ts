// Content-check failures that existed when the checks were added (issue #152, stage 1). Each entry
// skips exactly one case of content.test.ts; fixing that file (or registry entry, or footer
// language) means deleting its entry here, and a test fails while a fixed entry is left behind.
// Never add an entry to make a new violation pass.

import type { CheckId } from './checks.ts';

export interface KnownIssue {
  file: string;
  check: CheckId;
  note: string;
}

// prettier-ignore
export const KNOWN_ISSUES: KnownIssue[] = [
  // dashes
  { file: 'src/faq/articles/de/bonk-crisis.tsx', check: 'dashes', note: '2 paragraphs over the limit, 4 pause dashes' },
  { file: 'src/faq/articles/de/bottle-vs-gel.tsx', check: 'dashes', note: '3 paragraphs over the limit, 6 pause dashes' },
  { file: 'src/faq/articles/de/carbs-per-hour-by-intensity.tsx', check: 'dashes', note: '2 paragraphs over the limit, 4 pause dashes' },
  { file: 'src/faq/articles/de/diy-flavor-additives.tsx', check: 'dashes', note: '2 paragraphs over the limit, 5 pause dashes' },
  { file: 'src/faq/articles/de/fueling-100km-vs-300km.tsx', check: 'dashes', note: '3 paragraphs over the limit, 8 pause dashes' },
  { file: 'src/faq/articles/de/gut-training-carb-tolerance.tsx', check: 'dashes', note: '2 paragraphs over the limit, 5 pause dashes' },
  { file: 'src/faq/articles/de/hydration-water-per-hour.tsx', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/faq/articles/de/malto-fructose-blend.tsx', check: 'dashes', note: '2 paragraphs over the limit, 5 pause dashes' },
  { file: 'src/faq/articles/de/rice-cake-bars.tsx', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/faq/articles/de/running-vs-cycling-carbs.tsx', check: 'dashes', note: '2 paragraphs over the limit, 4 pause dashes' },
  { file: 'src/faq/articles/de/sodium-electrolytes-cycling.tsx', check: 'dashes', note: '1 paragraph over the limit, 3 pause dashes' },
  { file: 'src/faq/articles/de/what-the-chart-shows.tsx', check: 'dashes', note: '3 paragraphs over the limit, 6 pause dashes' },
  { file: 'src/faq/articles/en/bonk-crisis.tsx', check: 'dashes', note: '4 paragraphs over the limit, 6 pause dashes' },
  { file: 'src/faq/articles/en/bottle-refill-planning.tsx', check: 'dashes', note: '3 paragraphs over the limit, 4 pause dashes' },
  { file: 'src/faq/articles/en/bottle-vs-gel.tsx', check: 'dashes', note: '6 paragraphs over the limit, 7 pause dashes' },
  { file: 'src/faq/articles/en/carbs-per-hour-by-intensity.tsx', check: 'dashes', note: '5 paragraphs over the limit, 8 pause dashes' },
  { file: 'src/faq/articles/en/diy-flavor-additives.tsx', check: 'dashes', note: '4 paragraphs over the limit, 5 pause dashes' },
  { file: 'src/faq/articles/en/fueling-100km-vs-300km.tsx', check: 'dashes', note: '6 paragraphs over the limit, 11 pause dashes' },
  { file: 'src/faq/articles/en/gut-training-carb-tolerance.tsx', check: 'dashes', note: '3 paragraphs over the limit, 4 pause dashes' },
  { file: 'src/faq/articles/en/heat-carb-plan.tsx', check: 'dashes', note: '3 paragraphs over the limit, 3 pause dashes' },
  { file: 'src/faq/articles/en/hydration-water-per-hour.tsx', check: 'dashes', note: '7 paragraphs over the limit, 7 pause dashes' },
  { file: 'src/faq/articles/en/malto-fructose-blend.tsx', check: 'dashes', note: '3 paragraphs over the limit, 4 pause dashes' },
  { file: 'src/faq/articles/en/rice-cake-bars.tsx', check: 'dashes', note: '5 paragraphs over the limit, 6 pause dashes' },
  { file: 'src/faq/articles/en/running-vs-cycling-carbs.tsx', check: 'dashes', note: '5 paragraphs over the limit, 7 pause dashes' },
  { file: 'src/faq/articles/en/sodium-electrolytes-cycling.tsx', check: 'dashes', note: '3 paragraphs over the limit, 6 pause dashes' },
  { file: 'src/faq/articles/en/what-the-chart-shows.tsx', check: 'dashes', note: '4 paragraphs over the limit, 6 pause dashes' },
  { file: 'src/faq/articles/es/bonk-crisis.tsx', check: 'dashes', note: '2 paragraphs over the limit, 4 pause dashes' },
  { file: 'src/faq/articles/es/bottle-vs-gel.tsx', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/faq/articles/es/carbs-per-hour-by-intensity.tsx', check: 'dashes', note: '3 paragraphs over the limit, 6 pause dashes' },
  { file: 'src/faq/articles/es/diy-flavor-additives.tsx', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/faq/articles/es/fueling-100km-vs-300km.tsx', check: 'dashes', note: '3 paragraphs over the limit, 8 pause dashes' },
  { file: 'src/faq/articles/es/gut-training-carb-tolerance.tsx', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/faq/articles/es/malto-fructose-blend.tsx', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/faq/articles/es/rice-cake-bars.tsx', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/faq/articles/es/running-vs-cycling-carbs.tsx', check: 'dashes', note: '2 paragraphs over the limit, 4 pause dashes' },
  { file: 'src/faq/articles/es/sodium-electrolytes-cycling.tsx', check: 'dashes', note: '2 paragraphs over the limit, 5 pause dashes' },
  { file: 'src/faq/articles/es/what-the-chart-shows.tsx', check: 'dashes', note: '2 paragraphs over the limit, 4 pause dashes' },
  { file: 'src/faq/articles/it/bonk-crisis.tsx', check: 'dashes', note: '2 paragraphs over the limit, 4 pause dashes' },
  { file: 'src/faq/articles/it/bottle-vs-gel.tsx', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/faq/articles/it/carbs-per-hour-by-intensity.tsx', check: 'dashes', note: '3 paragraphs over the limit, 6 pause dashes' },
  { file: 'src/faq/articles/it/diy-flavor-additives.tsx', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/faq/articles/it/fueling-100km-vs-300km.tsx', check: 'dashes', note: '3 paragraphs over the limit, 8 pause dashes' },
  { file: 'src/faq/articles/it/gut-training-carb-tolerance.tsx', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/faq/articles/it/malto-fructose-blend.tsx', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/faq/articles/it/rice-cake-bars.tsx', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/faq/articles/it/running-vs-cycling-carbs.tsx', check: 'dashes', note: '2 paragraphs over the limit, 4 pause dashes' },
  { file: 'src/faq/articles/it/sodium-electrolytes-cycling.tsx', check: 'dashes', note: '2 paragraphs over the limit, 5 pause dashes' },
  { file: 'src/faq/articles/it/what-the-chart-shows.tsx', check: 'dashes', note: '2 paragraphs over the limit, 4 pause dashes' },
  { file: 'src/faq/articles/pl/bonk-crisis.tsx', check: 'dashes', note: '2 paragraphs over the limit, 6 pause dashes' },
  { file: 'src/faq/articles/pl/bottle-vs-gel.tsx', check: 'dashes', note: '3 paragraphs over the limit, 6 pause dashes' },
  { file: 'src/faq/articles/pl/carbs-per-hour-by-intensity.tsx', check: 'dashes', note: '3 paragraphs over the limit, 6 pause dashes' },
  { file: 'src/faq/articles/pl/diy-flavor-additives.tsx', check: 'dashes', note: '2 paragraphs over the limit, 5 pause dashes' },
  { file: 'src/faq/articles/pl/fueling-100km-vs-300km.tsx', check: 'dashes', note: '3 paragraphs over the limit, 8 pause dashes' },
  { file: 'src/faq/articles/pl/gut-training-carb-tolerance.tsx', check: 'dashes', note: '2 paragraphs over the limit, 5 pause dashes' },
  { file: 'src/faq/articles/pl/hydration-water-per-hour.tsx', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/faq/articles/pl/rice-cake-bars.tsx', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/faq/articles/pl/running-vs-cycling-carbs.tsx', check: 'dashes', note: '2 paragraphs over the limit, 4 pause dashes' },
  { file: 'src/faq/articles/pl/sodium-electrolytes-cycling.tsx', check: 'dashes', note: '2 paragraphs over the limit, 5 pause dashes' },
  { file: 'src/faq/articles/pl/what-the-chart-shows.tsx', check: 'dashes', note: '3 paragraphs over the limit, 6 pause dashes' },
  { file: 'src/faq/registry.ts#bonk-crisis.en', check: 'dashes', note: '1 paragraph over the limit, 1 pause dashes' },
  { file: 'src/faq/registry.ts#hydration-water-per-hour.en', check: 'dashes', note: '1 paragraph over the limit, 1 pause dashes' },
  { file: 'src/faq/registry.ts#malto-fructose-blend.en', check: 'dashes', note: '1 paragraph over the limit, 1 pause dashes' },
  { file: 'src/faq/registry.ts#rice-cake-bars.en', check: 'dashes', note: '1 paragraph over the limit, 1 pause dashes' },
  { file: 'src/faq/registry.ts#running-vs-cycling-carbs.en', check: 'dashes', note: '1 paragraph over the limit, 1 pause dashes' },
  { file: 'src/faq/registry.ts#sodium-electrolytes-cycling.en', check: 'dashes', note: '1 paragraph over the limit, 1 pause dashes' },
  { file: 'src/faq/registry.ts#what-the-chart-shows.en', check: 'dashes', note: '1 paragraph over the limit, 1 pause dashes' },
  { file: 'src/i18n/strings.ts#de.ft*', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/i18n/strings.ts#en.ft*', check: 'dashes', note: '2 paragraphs over the limit, 3 pause dashes' },
  { file: 'src/i18n/strings.ts#es.ft*', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/i18n/strings.ts#it.ft*', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/i18n/strings.ts#pl.ft*', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/landing/Landing.en.tsx', check: 'dashes', note: '4 paragraphs over the limit, 4 pause dashes' },
];
