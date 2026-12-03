// Canonical terms for app concepts that FAQ and landing prose name. The canonical wording is the
// UI's own label in strings.ts (users see it on the chart), and content.test.ts checks that it
// still appears in `t(lang)[stringsKey]`, so the glossary follows the UI. Only concepts with one
// clear UI label are listed; cycling slang ("bomba", "pit stop") is fine and not listed.
// Only a type import (erased), so scripts can load it like extract.ts.

import type { ContentLang, Finding } from './policy.ts';

export interface GlossaryEntry {
  lang: ContentLang;
  canonical: string;
  stringsKey: string;
  /** Regex sources (matched case-insensitively, as whole words) for variants prose must not use. */
  banned: string[];
}

export const GLOSSARY: GlossaryEntry[] = [
  // The chart's dashed line and its legend (legCap / tCap / capNote).
  {
    lang: 'pl',
    canonical: 'Limit wchłaniania',
    stringsKey: 'legCap',
    banned: ['sufit\\p{L}* wchłaniania'],
  },
  {
    lang: 'en',
    canonical: 'Absorption limit',
    stringsKey: 'legCap',
    banned: ['absorption[ -](?:ceiling|cap)s?'],
  },
  {
    lang: 'de',
    canonical: 'Aufnahmeobergrenze',
    stringsKey: 'legCap',
    banned: ['Aufnahmegrenze\\p{L}*'],
  },
  {
    lang: 'es',
    canonical: 'Límite de absorción',
    stringsKey: 'legCap',
    banned: ['techos? de absorción'],
  },
];

export function glossaryFindings(text: string, lang: ContentLang): Finding[] {
  const out: Finding[] = [];
  for (const entry of GLOSSARY) {
    if (entry.lang !== lang) continue;
    for (const banned of entry.banned) {
      const re = new RegExp(`(?<![\\p{L}\\d])(?:${banned})(?![\\p{L}\\d])`, 'giu');
      for (const m of text.matchAll(re)) {
        out.push({
          index: m.index,
          match: m[0],
          message: `use the UI term "${entry.canonical}" (${entry.stringsKey})`,
        });
      }
    }
  }
  return out.sort((a, b) => a.index - b.index);
}
