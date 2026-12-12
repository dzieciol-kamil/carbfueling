#!/usr/bin/env node
// scripts/gen-glossary.mjs — regenerates the glossary block of each humanizer overlay (issue #152).
//
// Rewrites the text between `<!-- glossary:start -->` and `<!-- glossary:end -->` in every
// .claude/skills/humanizer/references/<lang>.md (lang = pl, en, de, es, it) from
// src/content/glossary.ts. src/content/skill.test.ts fails while a block is out of date.
//
// Usage: node scripts/gen-glossary.mjs
// Needs Node 22.18+ (it imports a .ts module, relying on Node's built-in type stripping).

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { withGlossary } from '../src/content/glossary.ts';

const dir = new URL('../.claude/skills/humanizer/references/', import.meta.url);
for (const lang of ['pl', 'en', 'de', 'es', 'it']) {
  const file = new URL(`${lang}.md`, dir);
  if (!existsSync(file)) continue;
  const doc = readFileSync(file, 'utf8');
  const next = withGlossary(doc, lang);
  if (next !== doc) writeFileSync(file, next);
  console.log(`${lang}.md: ${next === doc ? 'up to date' : 'rewritten'}`);
}
