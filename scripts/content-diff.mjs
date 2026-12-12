#!/usr/bin/env node
// scripts/content-diff.mjs — fact-preservation check for copy edits (issue #152).
//
// For every content file changed between a base ref and HEAD, compares the facts the copy carries
// and fails if any of them changed. A rewrite may change the wording, never these:
//   number    numbers with their unit, normalized (`60g/h` = `60 g/h`, `0,5` = `0.5`, `1 000` = `1000`)
//   faq-link  faqHref() targets ("(index)" for the FAQ index)
//   app-link  appHref() links (one entry per link)
//   image     assetHref() paths
//   url       external URLs
//   source    sources lines (`<p style={articleSourcesStyle}>`), whole text
// Content files: src/faq/articles/**/*.tsx, src/landing/Landing.*.tsx, src/faq/registry.ts,
// src/i18n/strings.ts, scripts/build-static.mjs. TSX files are read as rendered text (see
// src/content/extract.ts); the others by their string literals.
//
// Usage:
//   node scripts/content-diff.mjs [--base <ref>] [--head <ref>] [--allow <file>]...
//     --base   compared from the merge base of this ref and --head (default: origin/master)
//     --head   default: HEAD (committed state; the working tree is not read)
//     --allow  a file (e.g. the PR description) with lines of the form
//                content-diff-allow: <file> <kind> <value>
//              each of which accepts that one difference, e.g.
//                content-diff-allow: src/faq/articles/pl/bonk-crisis.tsx number 60 g/h
//              <value> is printed exactly as below, after "+ " or "- ".
// Exit code: 0 when every difference is allowed (or there are none), 1 otherwise, 2 on bad usage.
// Needs Node 22.18+ (it imports a .ts module, relying on Node's built-in type stripping).

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import {
  extractArticle,
  extractQuantities,
  multisetMinus,
  squash,
} from '../src/content/extract.ts';

const CONTENT_FILE =
  /^(src\/faq\/articles\/.+\.tsx|src\/landing\/Landing\.[a-z]+\.tsx|src\/faq\/registry\.ts|src\/i18n\/strings\.ts|scripts\/build-static\.mjs)$/;

function parseArgs(argv) {
  const args = { base: 'origin/master', head: 'HEAD', allow: [] };
  for (let i = 0; i < argv.length; i++) {
    const [flag, value] = [argv[i], argv[i + 1]];
    if (!['--base', '--head', '--allow'].includes(flag) || value === undefined) {
      console.error(
        `unknown or incomplete option: ${flag}\n(see the header of ${process.argv[1]})`,
      );
      process.exit(2);
    }
    if (flag === '--allow') args.allow.push(value);
    else args[flag.slice(2)] = value;
    i++;
  }
  return args;
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 << 20 });

function show(ref, file) {
  try {
    return git('show', `${ref}:${file}`);
  } catch {
    return ''; // added or deleted on one side
  }
}

/** String literal contents of a JS/TS file, comments skipped, `${...}` dropped from templates. */
function stringLiterals(source) {
  const out = [];
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (c === '/' && source[i + 1] === '/') {
      const end = source.indexOf('\n', i);
      i = end < 0 ? source.length : end;
    } else if (c === '/' && source[i + 1] === '*') {
      const end = source.indexOf('*/', i + 2);
      i = end < 0 ? source.length : end + 1;
    } else if (c === "'" || c === '"' || c === '`') {
      let j = i + 1;
      let s = '';
      while (j < source.length && source[j] !== c) {
        if (source[j] === '\\') {
          s += /[nrt]/.test(source[j + 1]) ? ' ' : source[j + 1];
          j += 2;
        } else if (c === '`' && source.startsWith('${', j)) {
          let depth = 0;
          do {
            if (source[j] === '{') depth++;
            else if (source[j] === '}') depth--;
            j++;
          } while (depth > 0 && j < source.length);
          s += ' ';
        } else s += source[j++];
      }
      out.push(s);
      i = j;
    }
  }
  return out;
}

function facts(file, source) {
  const f = { number: [], 'faq-link': [], 'app-link': [], image: [], url: [], source: [] };
  if (!source) return f;
  const link = (re, map) => [...source.matchAll(re)].map(map);
  f['faq-link'] = link(/faqHref\(\s*'[a-z]+'\s*(?:,\s*'([^']*)'\s*)?\)/g, (m) => m[1] || '(index)');
  f['app-link'] = link(/\bappHref\(\s*'[a-z]+'\s*\)/g, () => 'appHref');
  f.image = link(/assetHref\(\s*'([^']+)'\s*\)/g, (m) => m[1]);
  if (file.endsWith('.tsx')) {
    const article = extractArticle(source);
    const prose = [...article.blocks.filter((b) => !b.sources), ...article.alts];
    f.number = prose.flatMap((b) => extractQuantities(b.text));
    f.url = article.externalUrls;
    f.source = article.blocks.filter((b) => b.sources).map((b) => b.text);
  } else {
    const literals = stringLiterals(source).map(squash);
    f.number = literals.flatMap((s) => extractQuantities(s));
    f.url = literals.flatMap((s) => s.match(/https?:\/\/[^\s'"`)<>]+/g) ?? []);
  }
  return f;
}

function readAllowed(files) {
  const allowed = new Set();
  for (const file of files) {
    for (const line of readFileSync(file, 'utf8').split('\n')) {
      const m = /content-diff-allow:\s*(\S+)\s+(\S+)\s+(.+?)\s*`?\s*$/.exec(line);
      if (m) allowed.add(`${m[1]} ${m[2]} ${m[3]}`);
    }
  }
  return allowed;
}

const args = parseArgs(process.argv.slice(2));
const base = git('merge-base', args.base, args.head).trim();
const changed = git('diff', '--name-only', base, args.head)
  .split('\n')
  .filter((f) => CONTENT_FILE.test(f));
const allowed = readAllowed(args.allow);

let blocking = 0;
let accepted = 0;
for (const file of changed) {
  const before = facts(file, show(base, file));
  const after = facts(file, show(args.head, file));
  const lines = [];
  for (const kind of Object.keys(before)) {
    const diffs = [
      ...multisetMinus(before[kind], after[kind]).map((v) => ['-', v]),
      ...multisetMinus(after[kind], before[kind]).map((v) => ['+', v]),
    ];
    for (const [sign, value] of diffs) {
      const ok = allowed.has(`${file} ${kind} ${value}`);
      if (ok) accepted++;
      else blocking++;
      lines.push(`  ${sign} ${kind.padEnd(8)} ${value}${ok ? '   (allowed)' : ''}`);
    }
  }
  if (lines.length) console.log(`${file}\n${lines.join('\n')}`);
}

console.log(
  `\ncontent-diff ${base.slice(0, 7)}..${args.head}: ${changed.length} content file(s) changed, ` +
    `${blocking} unallowed and ${accepted} allowed difference(s).`,
);
if (blocking) {
  console.log(
    'Each unallowed difference needs a line "content-diff-allow: <file> <kind> <value>" in a file ' +
      'passed with --allow (e.g. the PR description), or the original fact restored.',
  );
  process.exit(1);
}
