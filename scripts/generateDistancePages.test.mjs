import { execFileSync } from 'node:child_process';
import { describe, expect, test } from 'vitest';

describe('distance pages on disk', () => {
  // The generated files are committed, like en/planner/ is; this is what keeps them from going
  // stale when a preset, a string or a planner template changes.
  test('are up to date with the generator', () => {
    expect(() =>
      execFileSync(process.execPath, ['scripts/generateDistancePages.mjs', '--check'], {
        stdio: 'pipe',
      }),
    ).not.toThrow();
  }, 60_000);
});

describe('renderDistanceHtml', () => {
  const template = `<!doctype html>
<html lang="en">
  <head>
    <title>Old</title>
    <meta name="description" content="old" />
    <link rel="alternate" hreflang="en" href="https://carbfueling.com/en/planner/" />
    <link rel="alternate" hreflang="pl" href="https://carbfueling.com/pl/planner/" />
    <meta property="og:url" content="https://carbfueling.com/en/planner/" />
    <meta property="og:title" content="Old" />
    <meta property="og:description" content="old" />
    <meta property="og:locale:alternate" content="pl_PL" />
    <meta name="twitter:title" content="Old" />
    <meta name="twitter:description" content="old" />
    <script type="application/ld+json">{ "description": "old", "url": "https://carbfueling.com/en/planner/" }</script>
  </head>
  <body><div id="root"></div></body>
</html>
`;
  const args = (langs) => ({
    lang: 'en',
    preset: { langs },
    copy: { h1: 'Plan for 100 km', summary: 'About 4 h & 188 g.' },
    urlFor: (l) => `/${l}/planner/100km/`,
    ogLocale: (l) => `${l}_${l.toUpperCase()}`,
  });

  test('keeps the doctype first and the page in one piece', async () => {
    const { renderDistanceHtml } = await import('./generateDistancePages.mjs');
    const html = renderDistanceHtml(template, args(['en', 'pl']));
    expect(html.startsWith('<!doctype html>')).toBe(true);
    expect(html).toContain('<meta property="og:locale:alternate" content="pl_PL" />');
    expect(html).toContain('<h1>Plan for 100 km</h1>');
    expect(html).toContain('About 4 h &#38; 188 g.');
  });

  test('copy with replacement patterns in it (a dollar sign, say) lands verbatim', async () => {
    const { renderDistanceHtml } = await import('./generateDistancePages.mjs');
    const copy = { h1: 'Plan $& for 100 km', summary: 'Pay $1 or $` or $$ here.' };
    const html = renderDistanceHtml(template, { ...args(['en']), copy });
    expect(html).toContain('<title>Plan $&#38; for 100 km — Carb Fueling</title>');
    expect(html).toContain('content="Pay $1 or $` or $$ here."');
    expect(html).toContain('<p>Pay $1 or $` or $$ here.</p>');
  });

  test('an English-only page lists no other locale and no other hreflang', async () => {
    const { renderDistanceHtml } = await import('./generateDistancePages.mjs');
    const html = renderDistanceHtml(template, args(['en']));
    expect(html.startsWith('<!doctype html>')).toBe(true);
    expect(html).not.toContain('og:locale:alternate');
    expect(html).not.toContain('hreflang="pl"');
    expect(html).toContain('hreflang="x-default" href="https://carbfueling.com/en/planner/100km/"');
  });
});
