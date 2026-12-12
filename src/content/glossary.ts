// Canonical terms for app concepts that FAQ and landing prose name. The canonical wording is the
// UI's own label in strings.ts (users see it on the chart), and content.test.ts checks that it
// still appears in `t(lang)[stringsKey]`, so the glossary follows the UI. Entries with banned
// variants are enforced by the glossary check; the rest are canonical-only: the UI's name for
// the concept, which prose uses when it names that UI element, while ordinary cycling words
// ("bomba", "pit stop", a shop as a place) stay fine. renderGlossaryMarkdown() turns the list into
// the glossary block of each humanizer overlay (.claude/skills/humanizer/references/<lang>.md);
// skill.test.ts keeps those blocks in sync and `node scripts/gen-glossary.mjs` rewrites them.
// Only a type import (erased), so scripts can load it like extract.ts.

import type { ContentLang, Finding } from './policy.ts';

export interface GlossaryEntry {
  lang: ContentLang;
  /** What the term names, in English (the same text in every language). */
  concept: string;
  canonical: string;
  stringsKey: string;
  /** Regex sources (matched case-insensitively, as whole words) for variants prose must not use. */
  banned: string[];
}

const LANG_ORDER: readonly ContentLang[] = ['pl', 'en', 'de', 'es', 'it'];

/** One concept's UI label in every language, with no banned variants. */
function uiTerm(
  concept: string,
  stringsKey: string,
  labels: Record<ContentLang, string>,
): GlossaryEntry[] {
  return LANG_ORDER.map((lang) => ({
    lang,
    concept,
    canonical: labels[lang],
    stringsKey,
    banned: [],
  }));
}

const ABSORPTION_LIMIT =
  'the absorption limit, the dashed line on the carb chart (legend, summary card)';

export const GLOSSARY: GlossaryEntry[] = [
  // The chart's dashed line and its legend (legCap / tCap / capNote).
  {
    lang: 'pl',
    concept: ABSORPTION_LIMIT,
    canonical: 'Limit wchłaniania',
    stringsKey: 'legCap',
    banned: ['sufit\\p{L}* wchłaniania'],
  },
  {
    lang: 'en',
    concept: ABSORPTION_LIMIT,
    canonical: 'Absorption limit',
    stringsKey: 'legCap',
    banned: ['absorption[ -](?:ceiling|cap)s?'],
  },
  {
    lang: 'de',
    concept: ABSORPTION_LIMIT,
    canonical: 'Aufnahmeobergrenze',
    stringsKey: 'legCap',
    banned: ['Aufnahmegrenze\\p{L}*', 'Aufnahmelimits?'],
  },
  {
    lang: 'es',
    concept: ABSORPTION_LIMIT,
    canonical: 'Límite de absorción',
    stringsKey: 'legCap',
    banned: ['techos? de absorción'],
  },
  {
    lang: 'it',
    concept: ABSORPTION_LIMIT,
    canonical: 'Limite di assorbimento',
    stringsKey: 'legCap',
    banned: ['sogli[ae] di assorbimento'],
  },
  // Canonical-only: chart lines and labels.
  ...uiTerm('the requirement line, what you need per hour (chart legend)', 'need', {
    pl: 'Zapotrzebowanie',
    en: 'Requirement',
    de: 'Bedarf',
    es: 'Necesidad',
    it: 'Fabbisogno',
  }),
  ...uiTerm('the absorbed line, what the gut actually takes in (chart legend)', 'absorbed', {
    pl: 'Wchłonięte',
    en: 'Absorbed',
    de: 'Aufgenommen',
    es: 'Absorbido',
    it: 'Assorbito',
  }),
  ...uiTerm(
    'the deficit, hours where you absorb less than you need (chart help)',
    'chartHelpDeficitLabel',
    {
      pl: 'Niedobór',
      en: 'Deficit',
      de: 'Defizit',
      es: 'Déficit',
      it: 'Deficit',
    },
  ),
  ...uiTerm('the gut lane, what sits in the stomach (chart strip)', 'gutLane', {
    pl: 'W żołądku',
    en: 'In the stomach',
    de: 'Im Magen',
    es: 'En el estómago',
    it: 'Nello stomaco',
  }),
  // Gear.
  ...uiTerm('bottle (gear type)', 'setupAddBottle', {
    pl: 'Bidon',
    en: 'Bottle',
    de: 'Flasche',
    es: 'Bidón',
    it: 'Borraccia',
  }),
  ...uiTerm('soft flask (gear type)', 'setupAddFlask', {
    pl: 'Flask',
    en: 'Flask',
    de: 'Flask',
    es: 'Flask',
    it: 'Flask',
  }),
  ...uiTerm('hydration pack / bladder (gear type)', 'setupAddBladder', {
    pl: 'Bukłak',
    en: 'Hydration pack',
    de: 'Trinkblase',
    es: 'Mochila de hidratación',
    it: 'Sacca idrica',
  }),
  // What goes in the gear.
  ...uiTerm('sports drink as the content of a fill (next to water and gel)', 'izo', {
    pl: 'Izo',
    en: 'Izo',
    de: 'Izo',
    es: 'Izo',
    it: 'Izo',
  }),
  ...uiTerm('gel, as a fill content and a mix type', 'gel', {
    pl: 'Żel',
    en: 'Gel',
    de: 'Gel',
    es: 'Gel',
    it: 'Gel',
  }),
  ...uiTerm('the table-sugar mix preset', 'ratioLabelSugar', {
    pl: 'Cukier',
    en: 'Sugar',
    de: 'Zucker',
    es: 'Azúcar',
    it: 'Zucchero',
  }),
  ...uiTerm('the honey mix preset', 'ratioLabelHoney', {
    pl: 'Miód',
    en: 'Honey',
    de: 'Honig',
    es: 'Miel',
    it: 'Miele',
  }),
  // Fills and stops.
  ...uiTerm('one filling of a bottle, a bar on the chart', 'fill', {
    pl: 'Napełnienie',
    en: 'Fill',
    de: 'Füllung',
    es: 'Llenado',
    it: 'Riempimento',
  }),
  ...uiTerm('refills, the fills after the first one (recipes, timeline)', 'refills', {
    pl: 'dolewki',
    en: 'refills',
    de: 'Nachfüllungen',
    es: 'recargas',
    it: 'ricariche',
  }),
  ...uiTerm('stops, where you refill or buy food on the route', 'shareStatStops', {
    pl: 'Postoje',
    en: 'Stops',
    de: 'Stopps',
    es: 'Paradas',
    it: 'Soste',
  }),
  ...uiTerm('the default name of a stop', 'shopDefaultName', {
    pl: 'Sklep',
    en: 'Shop',
    de: 'Laden',
    es: 'Tienda',
    it: 'Negozio',
  }),
  // Panels and buttons.
  ...uiTerm('the Mix tab (drink and gel recipe settings)', 'tabMix', {
    pl: 'Mieszanka',
    en: 'Mix',
    de: 'Mix',
    es: 'Mezcla',
    it: 'Mix',
  }),
  ...uiTerm('the bottle recipes card, grams to measure per fill', 'recipes', {
    pl: 'Skład bidonów',
    en: 'Bottle recipes',
    de: 'Flaschenrezepte',
    es: 'Recetas de bidones',
    it: 'Ricette per borraccia',
  }),
  ...uiTerm('the autoplan button', 'autoplanButton', {
    pl: 'Zaproponuj plan',
    en: 'Suggest a plan',
    de: 'Plan vorschlagen',
    es: 'Sugerir un plan',
    it: 'Suggerisci un piano',
  }),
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

// --- Glossary block of the humanizer overlays --------------------------------------------------

export const GLOSSARY_START = '<!-- glossary:start -->';
export const GLOSSARY_END = '<!-- glossary:end -->';

/** The glossary of one language as Markdown (the text between the overlay's markers). */
export function renderGlossaryMarkdown(lang: ContentLang): string {
  const items = GLOSSARY.filter((e) => e.lang === lang).map((e) => {
    const not = e.banned.length
      ? ` Never: ${e.banned.map((b) => `\`${b}\``).join(', ')} (regex, checked by the tests).`
      : '';
    return `- **${e.canonical}** (\`${e.stringsKey}\`): ${e.concept}.${not}`;
  });
  return [
    '<!-- Generated from src/content/glossary.ts by `node scripts/gen-glossary.mjs`; do not edit. -->',
    '',
    ...items,
  ].join('\n');
}

/** `doc` with its glossary block (between GLOSSARY_START and GLOSSARY_END) regenerated. */
export function withGlossary(doc: string, lang: ContentLang): string {
  const start = doc.indexOf(GLOSSARY_START);
  const end = doc.indexOf(GLOSSARY_END);
  if (start < 0 || end < start) throw new Error(`no ${GLOSSARY_START} … ${GLOSSARY_END} block`);
  return `${doc.slice(0, start + GLOSSARY_START.length)}\n\n${renderGlossaryMarkdown(lang)}\n\n${doc.slice(end)}`;
}
