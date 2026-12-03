import { describe, expect, it } from 'vitest';
import { CONTENT_LANGS, runChecks } from './checks';
import type { RegistryEntry } from './checks';
import type { ContentLang } from './policy';

const article = (lang: string, text: string): string => `export default function X() {
  return (
    <FaqLayout lang="${lang}" slug="x">
      <h1 style={articleH1Style}>Title</h1>
      <p style={articleTextStyle}>${text}</p>
    </FaqLayout>
  );
}`;

const perLang = <T>(value: T) =>
  Object.fromEntries(CONTENT_LANGS.map((lang) => [lang, value])) as Record<ContentLang, T>;

/** The numbers violations per language for one article whose PL text is `pl` and whose other
 *  four languages all read `others`. */
function numberViolations(slug: string, pl: string, others: string): Record<string, string[]> {
  const articles = Object.fromEntries(
    CONTENT_LANGS.map((lang) => [`${lang}/${slug}`, article(lang, lang === 'pl' ? pl : others)]),
  );
  const registry: RegistryEntry[] = [
    { slug, ...perLang({ title: 'Title', description: 'Description.' }) },
  ];
  const cases = runChecks({
    articles,
    registry,
    landings: perLang(article('en', 'Landing.')),
    strings: perLang({}),
  });
  return Object.fromEntries(
    cases
      .filter((c) => c.check === 'numbers')
      .map((c) => [c.file.split('/')[3], c.violations.map((v) => v.message)]),
  );
}

describe('numbers check with NUMBER_EQUIVALENTS', () => {
  const pl = 'Cukry utleniane o około połowę szybciej, do ok. 90 g/h.';
  const en = 'Carbs oxidized about 50% faster, up to ~90 g/h.';

  it('ignores a listed number written as a word in PL, for that article', () => {
    expect(numberViolations('carb-transporter-mix', pl, en)).toEqual({
      en: [],
      de: [],
      es: [],
      it: [],
    });
  });

  it('still reports the same difference in an article without the entry', () => {
    expect(numberViolations('some-other-article', pl, en).en).toEqual([
      'number 50 is in EN but not in PL',
    ]);
  });

  it('still reports other numbers in the listed article', () => {
    expect(
      numberViolations('carb-transporter-mix', pl, 'About 50% faster, up to ~95 g/h.').en,
    ).toEqual(['number 90 is in PL but not in EN', 'number 95 is in EN but not in PL']);
  });
});
