// Numbers an article may write as a word in some languages and in digits in others (PL "o około
// połowę" = 50%, "przy zerowym zapasie" = 0%). Same meaning, so the cross-language `numbers` check
// of checks.ts leaves that value out for that article only (in every language, wherever it
// appears). Keep entries to real word-for-number equivalents, each with a note quoting the words;
// a number that differs in meaning is a content bug, not an entry here. No imports, so scripts
// can load it like extract.ts.

export interface NumberEquivalent {
  /** The article (registry slug) the exception applies to. */
  slug: string;
  /** The number as the check normalizes it (see findNumbers in extract.ts), without its unit. */
  value: string;
  /** Where and how the number is written out in words. */
  note: string;
}

export const NUMBER_EQUIVALENTS: NumberEquivalent[] = [
  {
    slug: 'carb-transporter-mix',
    value: '50',
    note: 'PL "o około połowę szybciej" = EN/DE/ES/IT "50%"',
  },
  {
    slug: 'bottle-refill-planning',
    value: '0',
    note: 'PL "przy zerowym zapasie" = EN/ES/IT "0%" (DE "null Prozent")',
  },
];
