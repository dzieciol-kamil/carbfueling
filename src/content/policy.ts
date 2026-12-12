// Per-language typography and form-of-address rules for site prose (FAQ, landing, footer), as
// agreed on issue #152. Pure functions over one piece of visible text; content.test.ts decides
// which texts they apply to (never code, attributes other than alt, URLs, sources lines or the
// legal disclaimer). No imports, so scripts can load it like extract.ts.

export type ContentLang = 'en' | 'pl' | 'de' | 'es' | 'it';

export interface Finding {
  /** Offset of the offending text in the checked string. */
  index: number;
  match: string;
  message: string;
}

// --- Quotes -----------------------------------------------------------------------------------

/** The quotation marks prose uses: PL „…” (PWN), DE „…“ (Duden), ES/IT «…». EN: no rule. */
export const QUOTES: Record<ContentLang, { open: string; close: string } | undefined> = {
  en: undefined,
  pl: { open: '„', close: '”' },
  de: { open: '„', close: '“' },
  es: { open: '«', close: '»' },
  it: { open: '«', close: '»' },
};

const TYPOGRAPHIC_QUOTES = ['„', '”', '“', '«', '»', '‚', '‘'];

export function quoteFindings(text: string, lang: ContentLang): Finding[] {
  const rule = QUOTES[lang];
  if (!rule) return [];
  const out: Finding[] = [];
  for (const m of text.matchAll(/"/g)) {
    out.push({
      index: m.index,
      match: '"',
      message: `straight quote, use ${rule.open}…${rule.close}`,
    });
  }
  // An apostrophe sits inside or after a word (l'ora, geht's, po'); a straight single quote
  // opening a word is a quotation mark.
  for (const m of text.matchAll(/(?<![\p{L}\d])'(?=[\p{L}\d])/gu)) {
    out.push({
      index: m.index,
      match: "'",
      message: `straight single quote, use ${rule.open}…${rule.close}`,
    });
  }
  for (const [i, ch] of [...text].entries()) {
    if (TYPOGRAPHIC_QUOTES.includes(ch) && ch !== rule.open && ch !== rule.close) {
      out.push({
        index: offsetOf(text, i),
        match: ch,
        message: `${ch} is not a ${lang.toUpperCase()} quote mark, use ${rule.open}…${rule.close}`,
      });
    }
  }
  // Pairing, only when nothing else is wrong: a straight closing quote already explains an
  // unclosed opening one.
  if (out.length === 0) {
    let openAt = -1;
    for (const [i, ch] of [...text].entries()) {
      if (ch === rule.open) {
        if (openAt >= 0)
          out.push({
            index: offsetOf(text, openAt),
            match: ch,
            message: `${rule.open} never closed`,
          });
        openAt = i;
      } else if (ch === rule.close) {
        if (openAt < 0)
          out.push({
            index: offsetOf(text, i),
            match: ch,
            message: `${rule.close} without ${rule.open}`,
          });
        openAt = -1;
      }
    }
    if (openAt >= 0)
      out.push({
        index: offsetOf(text, openAt),
        match: rule.open,
        message: `${rule.open} never closed`,
      });
  }
  return out.sort((a, b) => a.index - b.index);
}

/** UTF-16 offset of the code point at position `cp` (all quote marks are in the BMP, but the
 *  text may not be). */
function offsetOf(text: string, cp: number): number {
  return [...text].slice(0, cp).join('').length;
}

// --- Dashes -----------------------------------------------------------------------------------

/** Pause dashes allowed per paragraph: none in English, one (pauza/półpauza, Gedankenstrich,
 *  raya, lineetta) elsewhere. Ranges (15-20%, 2–3) are never pause dashes. */
export const MAX_PAUSE_DASHES: Record<ContentLang, number> = { en: 0, pl: 1, de: 1, es: 1, it: 1 };

/** Every dash used as a pause: an em dash (or ―) not between two numbers, or an en dash or
 *  hyphen standing alone between spaces (or at an edge of the text) and not between two numbers. */
export function pauseDashes(text: string): Finding[] {
  const out: Finding[] = [];
  for (const m of text.matchAll(/(\S?)(\s*)([—―–-])(\s*)(\S?)/g)) {
    const [, before, spaceBefore, dash, spaceAfter, after] = m;
    if (/\d/.test(before) && /\d/.test(after)) continue; // a range: 2–3, 15 - 20
    const standalone = (spaceBefore !== '' || before === '') && (spaceAfter !== '' || after === '');
    if (dash === '—' || dash === '―' || standalone) {
      out.push({
        index: m.index + before.length + spaceBefore.length,
        match: dash,
        message: 'pause dash',
      });
    }
  }
  return out;
}

/** All pause dashes in the paragraph, if there are more than the language allows; else none. */
export function dashFindings(text: string, lang: ContentLang): Finding[] {
  const dashes = pauseDashes(text);
  const max = MAX_PAUSE_DASHES[lang];
  if (dashes.length <= max) return [];
  return dashes.map((d) => ({
    ...d,
    message: `${dashes.length} pause dashes in one paragraph (max ${max})`,
  }));
}

// --- Form of address --------------------------------------------------------------------------

/** True if `index` starts a sentence: start of text, or after . ! ? … : (then spaces, and any
 *  closing or opening quotes/brackets). */
function atSentenceStart(text: string, index: number): boolean {
  return /(?:^|[.!?…:]["'”“»)\]]*\s+)["'„“«(\[—–-]*\s*$/.test(text.slice(0, index));
}

const word = (alternatives: string, flags = 'gu'): RegExp =>
  new RegExp(`(?<![\\p{L}\\d])(?:${alternatives})(?![\\p{L}\\d])`, flags);

// PL: the app talks to the user with "Ty", capitalized in every form (as strings.ts does). "ci"
// is left out of the lowercase list: it is also the plural demonstrative ("ci, którzy...").
const PL_FORMAL = word('Pan|Pana|Panu|Panem|Pani|Panią|Państwo|Państwa|Państwu|Państwem');
const PL_LOWER_TY = word(
  'ty|ciebie|cię|tobie|tobą|twój|twoja|twoje|twojego|twojej|twojemu|twoim|twoją|twoi|twoich|twoimi',
);
// DE: "du". A capitalized Sie/Ihnen/Ihr... in mid-sentence can only be the formal address
// (sie = they/she is lowercase there).
const DE_FORMAL = word('Sie|Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer|Ihres');
// ES: "tú".
const ES_FORMAL = word('usted|ustedes|Usted|Ustedes|Ud\\.|Uds\\.');
// IT: "tu". Capitalized courtesy forms in mid-sentence.
const IT_FORMAL = word('Lei|Suo|Sua|Suoi|Sue');

export function addressFindings(text: string, lang: ContentLang): Finding[] {
  const hits = (re: RegExp, message: string, midSentenceOnly = false): Finding[] =>
    [...text.matchAll(re)]
      .filter((m) => !midSentenceOnly || !atSentenceStart(text, m.index))
      .map((m) => ({ index: m.index, match: m[0], message }));
  switch (lang) {
    case 'pl':
      return [
        ...hits(PL_FORMAL, 'formal address (Pan/Pani/Państwo), use Ty'),
        ...hits(PL_LOWER_TY, 'lowercase Ty-form, capitalize it (Ty/Twój/Cię...)'),
      ].sort((a, b) => a.index - b.index);
    case 'de':
      return hits(DE_FORMAL, 'formal address (Sie/Ihr), use du', true);
    case 'es':
      return hits(ES_FORMAL, 'formal address (usted), use tú');
    case 'it':
      return hits(IT_FORMAL, 'formal address (Lei/Suo), use tu', true);
    case 'en':
      return [];
  }
}
