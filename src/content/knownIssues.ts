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
  { file: 'src/faq/registry.ts#malto-fructose-blend.en', check: 'dashes', note: '1 paragraph over the limit, 1 pause dashes' },
  { file: 'src/i18n/strings.ts#de.ft*', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/i18n/strings.ts#en.ft*', check: 'dashes', note: '2 paragraphs over the limit, 3 pause dashes' },
  { file: 'src/i18n/strings.ts#es.ft*', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/i18n/strings.ts#it.ft*', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/i18n/strings.ts#pl.ft*', check: 'dashes', note: '1 paragraph over the limit, 2 pause dashes' },
  { file: 'src/landing/Landing.en.tsx', check: 'dashes', note: '4 paragraphs over the limit, 4 pause dashes' },
];
