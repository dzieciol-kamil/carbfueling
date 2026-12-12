import { describe, expect, it } from 'vitest';
import { ARTICLES } from '../faq/registry';
import { LANGS, t } from '../i18n/strings';
import registrySource from '../faq/registry.ts?raw';
import stringsSource from '../i18n/strings.ts?raw';
import { CONTENT_LANGS, runChecks } from './checks';
import type { Case, CheckId, Violation } from './checks';
import type { ContentLang } from './policy';
import { GLOSSARY } from './glossary';
import { KNOWN_ISSUES } from './knownIssues';

// Content checks of issue #152 over the site copy: FAQ articles (+ their registry entries), the
// landing pages and the footer strings. A case that fails on content which predates the checks is
// listed in knownIssues.ts and skipped, never loosened.

const articleSources = import.meta.glob<string>('../faq/articles/*/*.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const landingSources = import.meta.glob<string>('../landing/Landing.*.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const articles: Record<string, string> = {};
for (const [path, source] of Object.entries(articleSources)) {
  const [, lang, slug] = /articles\/([a-z]+)\/(.+)\.tsx$/.exec(path)!;
  articles[`${lang}/${slug}`] = source;
}
const landings = Object.fromEntries(
  CONTENT_LANGS.map((lang) => [lang, landingSources[`../landing/Landing.${lang}.tsx`]]),
) as Record<ContentLang, string>;

const cases = runChecks({
  articles,
  landings,
  registry: ARTICLES,
  strings: Object.fromEntries(LANGS.map((lang) => [lang, t(lang)])) as Record<ContentLang, object>,
  registrySource,
  stringsSource,
});

const known = new Map(KNOWN_ISSUES.map((k) => [`${k.check} ${k.file}`, k]));

const format = (v: Violation): string =>
  [`line ${v.line ?? '?'}: ${v.message}`, v.snippet, v.reference].filter(Boolean).join('\n    ');

const TITLES: Record<CheckId, string> = {
  numbers: 'same numbers in prose as the PL article',
  'faq-links': 'same faqHref targets as the PL article',
  'app-links': 'same number of appHref links as the PL article',
  images: 'same images as the PL article',
  'external-urls': 'same external URLs as the PL article',
  sources: 'same sources lines (count and numbers) as the PL article',
  'h1-title': 'h1 matches the registry title',
  quotes: "the language's quotation marks (PL „…”, DE „…“, ES/IT «…»)",
  dashes: 'pause dashes: none in EN, at most 1 per paragraph elsewhere',
  address: 'form of address (PL Ty, DE du, ES tú, IT tu)',
  glossary: 'UI terms from strings.ts, not their variants',
};

const byCheck = new Map<CheckId, Case[]>();
for (const c of cases) byCheck.set(c.check, [...(byCheck.get(c.check) ?? []), c]);

describe('content checks found something to check', () => {
  it('covers every article, landing page and footer', () => {
    expect(Object.keys(articles)).toHaveLength(ARTICLES.length * CONTENT_LANGS.length);
    expect(Object.values(landings).every(Boolean)).toBe(true);
    expect([...byCheck.keys()].sort()).toEqual(Object.keys(TITLES).sort());
  });
});

for (const [check, checkCases] of byCheck) {
  describe(`${check}: ${TITLES[check]}`, () => {
    for (const c of checkCases) {
      const issue = known.get(`${c.check} ${c.file}`);
      if (issue) {
        it.skip(`${c.file} (known, #152: ${issue.note})`, () => {});
        continue;
      }
      it(c.file, () => {
        expect(c.violations.map(format)).toEqual([]);
      });
    }
  });
}

describe('KNOWN_ISSUES', () => {
  it('lists each case once', () => {
    expect(known.size).toBe(KNOWN_ISSUES.length);
  });

  // Keeps the list honest: once a file is fixed, its entry has to go, which un-skips its test.
  it('only lists cases that still fail', () => {
    const stale = KNOWN_ISSUES.filter(
      (k) => !cases.some((c) => c.check === k.check && c.file === k.file && c.violations.length),
    ).map((k) => `${k.check} ${k.file}`);
    expect(stale).toEqual([]);
  });
});

describe('GLOSSARY', () => {
  // The canonical term is what the user reads in the app; if the UI label changes, so must this.
  it.each(GLOSSARY)('$lang "$canonical" is the UI label $stringsKey', (entry) => {
    const label = (t(entry.lang) as unknown as Record<string, unknown>)[entry.stringsKey];
    expect(typeof label).toBe('string');
    expect((label as string).toLowerCase()).toContain(entry.canonical.toLowerCase());
  });
});
