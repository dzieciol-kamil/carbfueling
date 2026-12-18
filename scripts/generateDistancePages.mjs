// scripts/generateDistancePages.mjs
//
// Writes the distance pages (`{lang}/planner/100km/index.html`, …) from each language's planner
// entry. They are real Vite entries (vite.config.ts lists them) that boot the same app; what
// differs is the <head> and the headline + totals sentence inside #root, which a visitor without
// JS (and a crawler) reads until the app mounts. Output is committed, like `{lang}/planner/` is.
//
//   node scripts/generateDistancePages.mjs          write the files
//   node scripts/generateDistancePages.mjs --check  exit 1 if any file on disk is out of date
import { createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://carbfueling.com';
const check = process.argv.includes('--check');

const escapeHtml = (str) =>
  String(str).replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);

/** One line of plain text safe inside a JSON string that sits inside a <script> element. */
const jsonText = (str) => JSON.stringify(str).slice(1, -1).replace(/</g, '\\u003c');

/** Replaces the first match with `replacement`, taken literally (a string) or built from the
 *  captured groups (a function). Never passed to `replace` as a string: a `$&` or `$1` in the copy
 *  would otherwise be read as a replacement pattern and mangle the page. */
function once(html, pattern, replacement, what) {
  if (!pattern.test(html)) throw new Error(`generateDistancePages: template has no ${what}`);
  return html.replace(pattern, typeof replacement === 'function' ? replacement : () => replacement);
}

/** `(prefix)…(suffix)` with the middle swapped for `text`. */
const between = (text) => (_, before, after) => before + text + after;

export function renderDistanceHtml(template, { lang, preset, copy, urlFor, ogLocale }) {
  const url = `${SITE}${urlFor(lang)}`;
  const title = `${copy.h1} — Carb Fueling`;
  const others = preset.langs.filter((l) => l !== lang);
  const alternates = [lang, ...others]
    .map((l) => `    <link rel="alternate" hreflang="${l}" href="${SITE}${urlFor(l)}" />`)
    .concat(`    <link rel="alternate" hreflang="x-default" href="${SITE}${urlFor('en')}" />`)
    .join('\n');
  const locales = others
    .map((l) => `    <meta property="og:locale:alternate" content="${ogLocale(l)}" />`)
    .join('\n');
  const desc = escapeHtml(copy.summary);

  let html = template;
  html = once(html, /<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`, '<title>');
  for (const attr of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
    html = once(html, new RegExp(`(${attr}\\s+content=")[^"]*(")`), between(desc), attr);
  }
  for (const attr of ['property="og:title"', 'name="twitter:title"']) {
    html = once(html, new RegExp(`(${attr} content=")[^"]*(")`), between(escapeHtml(title)), attr);
  }
  html = html.split(`${SITE}/${lang}/planner/`).join(url);
  html = once(html, /( *<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\n)+/, `${alternates}\n`, 'hreflang links');
  html = once(html, /( *<meta property="og:locale:alternate" content="[^"]*" \/>\n)+/, locales ? `${locales}\n` : '', 'og:locale');
  html = once(
    html,
    /("description": ")[^"]*(")/,
    between(jsonText(`${copy.h1}. ${copy.summary}`)),
    'JSON-LD description',
  );
  html = once(
    html,
    /<div id="root"><\/div>/,
    `<div id="root"><main style="max-width:40rem;margin:2rem auto;padding:0 1rem;font-family:sans-serif"><h1>${escapeHtml(copy.h1)}</h1><p>${escapeHtml(copy.summary)}</p></main></div>`,
    '#root',
  );
  return html;
}

async function main() {
  const server = await createServer({
    root: rootDir,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
    optimizeDeps: { noDiscovery: true },
  });
  const { DISTANCE_PRESETS, distanceTotals } = await server.ssrLoadModule('/src/domain/distancePresets.ts');
  const { distanceCopy } = await server.ssrLoadModule('/src/landing/distanceCopy.ts');
  const OG_LOCALE_EXCEPTIONS = { en: 'en_US' };
  const ogLocale = (l) => OG_LOCALE_EXCEPTIONS[l] ?? `${l}_${l.toUpperCase()}`;

  const stale = [];
  for (const preset of DISTANCE_PRESETS) {
    const urlFor = (l) => `/${l}/planner/${preset.slug}/`;
    const copyOf = (l) => distanceCopy(l, preset, distanceTotals(preset));
    for (const lang of preset.langs) {
      const template = await readFile(path.join(rootDir, lang, 'planner/index.html'), 'utf-8');
      const html = renderDistanceHtml(template, { lang, preset, copy: copyOf(lang), urlFor, ogLocale });
      const file = path.join(rootDir, lang, 'planner', preset.slug, 'index.html');
      const current = await readFile(file, 'utf-8').catch(() => null);
      if (current === html) continue;
      if (check) stale.push(path.relative(rootDir, file));
      else {
        await mkdir(path.dirname(file), { recursive: true });
        await writeFile(file, html, 'utf-8');
      }
    }
  }
  await server.close();
  if (stale.length > 0) {
    console.error(`Out of date (run npm run gen:distance):\n  ${stale.join('\n  ')}`);
    process.exit(1);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
