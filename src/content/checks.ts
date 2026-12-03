// The content checks of issue #152, as pure functions over the site's sources: each check yields one
// Case per file (or per registry entry / string-table language) with the violations found there.
// content.test.ts turns the cases into tests; the same cases feed ad-hoc reports. Only relative
// `.ts` imports, so plain Node can load it too.

import { extractArticle, extractJsxText, findNumbers, multisetMinus, squash } from './extract.ts';
import type { ArticleFacts } from './extract.ts';
import { addressFindings, dashFindings, quoteFindings } from './policy.ts';
import type { ContentLang, Finding } from './policy.ts';
import { glossaryFindings } from './glossary.ts';
import { NUMBER_EQUIVALENTS } from './numberEquivalents.ts';

/** PL first: it is the source language (articles are written in Polish, then translated). */
export const CONTENT_LANGS: readonly ContentLang[] = ['pl', 'en', 'de', 'es', 'it'];
export const REFERENCE_LANG: ContentLang = 'pl';

export const CROSS_LANG_CHECKS = [
  'numbers',
  'faq-links',
  'app-links',
  'images',
  'external-urls',
  'sources',
] as const;
export const STYLE_CHECKS = ['quotes', 'dashes', 'address', 'glossary'] as const;
export type CheckId =
  (typeof CROSS_LANG_CHECKS)[number] | 'h1-title' | (typeof STYLE_CHECKS)[number];

export interface Violation {
  line: number | undefined;
  message: string;
  /** The offending text, with some context. */
  snippet: string;
  /** For cross-language diffs: the matching paragraph in the reference language. */
  reference?: string;
}

export interface Case {
  check: CheckId;
  /** Repo-relative path, with `#entry` for one registry entry or one language of strings.ts. */
  file: string;
  violations: Violation[];
}

export type RegistryEntry = { slug: string } & Record<
  ContentLang,
  { title: string; description: string }
>;

export interface ContentInput {
  /** Article sources keyed `${lang}/${slug}`. */
  articles: Record<string, string>;
  landings: Record<ContentLang, string>;
  registry: readonly RegistryEntry[];
  /** String tables per language (only the footer `ft*` keys are read). */
  strings: Record<ContentLang, object>;
  /** Raw registry.ts / strings.ts, only used to point violations at a line. */
  registrySource?: string;
  stringsSource?: string;
}

export const articlePath = (lang: string, slug: string): string =>
  `src/faq/articles/${lang}/${slug}.tsx`;
export const registryPath = (lang: string, slug: string): string =>
  `src/faq/registry.ts#${slug}.${lang}`;
export const landingPath = (lang: string): string => `src/landing/Landing.${lang}.tsx`;
export const footerPath = (lang: string): string => `src/i18n/strings.ts#${lang}.ft*`;

/** The legal disclaimer is never checked (or touched). */
const EXCLUDED_STRING_KEYS = new Set(['ftLegalBody']);

interface Text {
  text: string;
  line: number | undefined;
}

function snippet(text: string, index: number, length: number, context = 45): string {
  const start = Math.max(0, index - context);
  const end = Math.min(text.length, index + length + context);
  return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
}

function lineOf(source: string | undefined, needle: string, from = 0): number | undefined {
  if (!source) return undefined;
  const probe = needle.slice(0, 30);
  let at = source.indexOf(probe, from);
  if (at < 0) at = source.indexOf(probe.replace(/'/g, "\\'"), from);
  if (at < 0) return undefined;
  return source.slice(0, at).split('\n').length;
}

function footerTexts(input: ContentInput, lang: ContentLang): Text[] {
  const table = input.strings[lang] as Record<string, unknown>;
  const langStart = input.stringsSource?.indexOf(`\n  ${lang}: {`) ?? -1;
  const out: Text[] = [];
  for (const [key, value] of Object.entries(table)) {
    if (!key.startsWith('ft') || EXCLUDED_STRING_KEYS.has(key) || typeof value !== 'string')
      continue;
    const keyAt = langStart < 0 ? -1 : input.stringsSource!.indexOf(`    ${key}:`, langStart);
    out.push({
      text: value,
      line: keyAt < 0 ? undefined : input.stringsSource!.slice(0, keyAt).split('\n').length,
    });
  }
  return out;
}

const STYLE_RULES: Record<
  (typeof STYLE_CHECKS)[number],
  { langs: readonly ContentLang[]; find: (text: string, lang: ContentLang) => Finding[] }
> = {
  quotes: { langs: ['pl', 'de', 'es', 'it'], find: quoteFindings },
  dashes: { langs: CONTENT_LANGS, find: dashFindings },
  address: { langs: ['pl', 'de', 'es', 'it'], find: addressFindings },
  glossary: { langs: CONTENT_LANGS, find: glossaryFindings },
};

function styleCases(file: string, lang: ContentLang, texts: Text[]): Case[] {
  return STYLE_CHECKS.filter((check) => STYLE_RULES[check].langs.includes(lang)).map((check) => ({
    check,
    file,
    violations: texts.flatMap(({ text, line }) =>
      STYLE_RULES[check].find(text, lang).map((f) => ({
        line,
        message: `${f.message}: ${f.match}`,
        snippet: snippet(text, f.index, f.match.length),
      })),
    ),
  }));
}

/** Prose blocks an article's style checks read: everything visible except its sources lines. */
function articleTexts(facts: ArticleFacts): Text[] {
  return [...facts.blocks.filter((b) => !b.sources), ...facts.alts];
}

function crossLangViolations(
  check: (typeof CROSS_LANG_CHECKS)[number],
  slug: string,
  ref: ArticleFacts,
  other: ArticleFacts,
  lang: string,
): Violation[] {
  const refLang = REFERENCE_LANG.toUpperCase();
  const LANG = lang.toUpperCase();
  const listDiff = (a: string[], b: string[], what: string): Violation[] => [
    ...multisetMinus(a, b).map((x) => ({
      line: undefined,
      message: `${what} ${x} is in ${refLang} but not in ${LANG}`,
      snippet: x,
    })),
    ...multisetMinus(b, a).map((x) => ({
      line: undefined,
      message: `${what} ${x} is in ${LANG} but not in ${refLang}`,
      snippet: x,
    })),
  ];
  switch (check) {
    case 'numbers': {
      const prose = (f: ArticleFacts): Text[] => articleTexts(f);
      // Values this article writes as a word in some language (numberEquivalents.ts).
      const inWords = new Set(
        NUMBER_EQUIVALENTS.filter((e) => e.slug === slug).map((e) => e.value),
      );
      const numbers = (f: ArticleFacts): string[] =>
        prose(f)
          .flatMap((t) => findNumbers(t.text).map((n) => n.value))
          .filter((v) => !inWords.has(v));
      const refProse = prose(ref);
      const otherProse = prose(other);
      // Each differing number, shown in the paragraph that has it, next to the paragraph in the
      // same position on the other side (articles are translated paragraph by paragraph).
      const locate = (
        value: string,
        has: Text[],
        counterpart: Text[],
        hasLang: string,
        lacksLang: string,
      ): Violation => {
        const i = has.findIndex((t) => findNumbers(t.text).some((n) => n.value === value));
        const n = findNumbers(has[i].text).find((m) => m.value === value)!;
        return {
          line: has[i].line,
          message: `number ${value} is in ${hasLang} but not in ${lacksLang}`,
          snippet: `${hasLang}: ${snippet(has[i].text, n.index, value.length, 90)}`,
          reference: counterpart[i] && `${lacksLang}: ${counterpart[i].text}`,
        };
      };
      return [
        ...multisetMinus(numbers(ref), numbers(other)).map((v) =>
          locate(v, refProse, otherProse, refLang, LANG),
        ),
        ...multisetMinus(numbers(other), numbers(ref)).map((v) =>
          locate(v, otherProse, refProse, LANG, refLang),
        ),
      ];
    }
    case 'faq-links':
      return listDiff(
        ref.faqTargets.map((s) => s || '(index)'),
        other.faqTargets.map((s) => s || '(index)'),
        'faqHref target',
      );
    case 'app-links':
      return ref.appHrefCount === other.appHrefCount
        ? []
        : [
            {
              line: undefined,
              message: `appHref() count: ${refLang} ${ref.appHrefCount}, ${LANG} ${other.appHrefCount}`,
              snippet: '',
            },
          ];
    case 'images':
      return listDiff(ref.images, other.images, 'image');
    case 'external-urls':
      return listDiff(ref.externalUrls, other.externalUrls, 'URL');
    case 'sources': {
      const lines = (f: ArticleFacts) => f.blocks.filter((b) => b.sources);
      const [a, b] = [lines(ref), lines(other)];
      if (a.length !== b.length) {
        return [
          {
            line: undefined,
            message: `sources lines: ${refLang} ${a.length}, ${LANG} ${b.length}`,
            snippet: '',
          },
        ];
      }
      return a.flatMap((line, i) =>
        listDiff(
          findNumbers(line.text).map((n) => n.value),
          findNumbers(b[i].text).map((n) => n.value),
          'number in sources line',
        ).map((v) => ({ ...v, line: b[i].line, snippet: b[i].text, reference: line.text })),
      );
    }
  }
}

export function runChecks(input: ContentInput): Case[] {
  const cases: Case[] = [];
  const facts = new Map<string, ArticleFacts>();
  const article = (lang: ContentLang, slug: string): ArticleFacts => {
    const key = `${lang}/${slug}`;
    if (!facts.has(key)) {
      const source = input.articles[key];
      if (source === undefined) throw new Error(`missing article ${key}`);
      facts.set(key, extractArticle(source));
    }
    return facts.get(key)!;
  };

  for (const { slug } of input.registry) {
    const ref = article(REFERENCE_LANG, slug);
    for (const lang of CONTENT_LANGS) {
      if (lang === REFERENCE_LANG) continue;
      for (const check of CROSS_LANG_CHECKS) {
        cases.push({
          check,
          file: articlePath(lang, slug),
          violations: crossLangViolations(check, slug, ref, article(lang, slug), lang),
        });
      }
    }
  }

  for (const entry of input.registry) {
    for (const lang of CONTENT_LANGS) {
      const { h1 } = article(lang, entry.slug);
      const title = entry[lang].title;
      cases.push({
        check: 'h1-title',
        file: articlePath(lang, entry.slug),
        violations:
          h1 !== undefined && squash(h1) === squash(title)
            ? []
            : [
                {
                  line: lineOf(input.articles[`${lang}/${entry.slug}`], '<h1'),
                  message: 'h1 differs from the registry title',
                  snippet: `h1: ${h1 ?? '(none)'}`,
                  reference: `registry: ${title}`,
                },
              ],
      });
    }
  }

  for (const entry of input.registry) {
    for (const lang of CONTENT_LANGS) {
      const { title, description } = entry[lang];
      cases.push(
        ...styleCases(articlePath(lang, entry.slug), lang, articleTexts(article(lang, entry.slug))),
        ...styleCases(registryPath(lang, entry.slug), lang, [
          { text: title, line: lineOf(input.registrySource, title) },
          { text: description, line: lineOf(input.registrySource, description) },
        ]),
      );
    }
  }

  for (const lang of CONTENT_LANGS) {
    const { blocks, alts } = extractJsxText(input.landings[lang]);
    cases.push(
      ...styleCases(landingPath(lang), lang, [...blocks, ...alts]),
      ...styleCases(footerPath(lang), lang, footerTexts(input, lang)),
    );
  }
  return cases;
}
