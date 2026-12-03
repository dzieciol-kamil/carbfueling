#!/usr/bin/env node
// scripts/content-stats.mjs — before/after numbers for a humanizer run on one FAQ article (#152).
//
// Compares each language's snapshot docs/humanizer/runs/<slug>/old/<lang>.tsx (taken before the
// writers ran) with the current src/faq/articles/<lang>/<slug>.tsx and prints a Markdown table:
// words of prose, paragraphs, pause dashes, paragraphs over the language's dash limit, and straight
// quotes (PL/DE/ES/IT only). Prose = every visible block except sources lines, plus alt texts, as
// read by src/content/extract.ts; dashes and quotes are counted with src/content/policy.ts.
//
// Usage: node scripts/content-stats.mjs <slug>
// Needs Node 22.18+ (it imports .ts modules, relying on Node's built-in type stripping).

import { existsSync, readFileSync } from 'node:fs';
import { extractArticle } from '../src/content/extract.ts';
import { MAX_PAUSE_DASHES, QUOTES, pauseDashes } from '../src/content/policy.ts';

const slug = process.argv[2];
if (!slug) {
  console.error('usage: node scripts/content-stats.mjs <slug>');
  process.exit(2);
}

function stats(source, lang) {
  const facts = extractArticle(source);
  const prose = [...facts.blocks.filter((b) => !b.sources), ...facts.alts].map((b) => b.text);
  const dashes = prose.map((t) => pauseDashes(t).length);
  return {
    words: prose.join(' ').split(/\s+/).filter(Boolean).length,
    paragraphs: facts.blocks.filter((b) => !b.sources).length,
    dashes: dashes.reduce((a, b) => a + b, 0),
    over: dashes.filter((n) => n > MAX_PAUSE_DASHES[lang]).length,
    quotes: QUOTES[lang] ? prose.join('').split('"').length - 1 : undefined,
  };
}

const pair = (a, b) => (a === b ? `${a}` : `${a} → ${b}`);
console.log(
  '| lang | words | paragraphs | pause dashes | paragraphs over limit | straight quotes |',
);
console.log('| --- | --- | --- | --- | --- | --- |');
for (const lang of ['pl', 'en', 'de', 'es', 'it']) {
  const oldFile = `docs/humanizer/runs/${slug}/old/${lang}.tsx`;
  const newFile = `src/faq/articles/${lang}/${slug}.tsx`;
  if (!existsSync(oldFile) || !existsSync(newFile)) {
    console.log(`| ${lang} | (missing ${existsSync(oldFile) ? newFile : oldFile}) | | | | |`);
    continue;
  }
  const a = stats(readFileSync(oldFile, 'utf8'), lang);
  const b = stats(readFileSync(newFile, 'utf8'), lang);
  const delta = a.words ? Math.round(((b.words - a.words) / a.words) * 100) : 0;
  console.log(
    `| ${lang} | ${pair(a.words, b.words)} (${delta >= 0 ? '+' : ''}${delta}%) | ` +
      `${pair(a.paragraphs, b.paragraphs)} | ${pair(a.dashes, b.dashes)} | ${pair(a.over, b.over)} | ` +
      `${a.quotes === undefined ? 'n/a' : pair(a.quotes, b.quotes)} |`,
  );
}
