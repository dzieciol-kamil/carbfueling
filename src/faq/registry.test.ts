import { createElement, type ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { presetForPath } from '../domain/distancePresets';
import { planSummary } from '../domain/fuel';
import { appHref } from '../urls';
import { ARTICLES } from './registry';
import { LANGS } from '../i18n/strings';

// Real files on disk relative to this test file — no filesystem mocking needed. Vite's
// import.meta.glob resolves these paths at build/test time, so a missing component file
// shows up as a missing key here rather than a runtime import failure.
const articleModules = import.meta.glob<{ default: ComponentType }>('./articles/*/*.tsx');
const articleSources = import.meta.glob<string>('./articles/*/*.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
});

describe('ARTICLES registry', () => {
  it('has a unique, URL-safe slug per article', () => {
    const slugs = ARTICLES.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it('has a non-empty title/description in every language for every article', () => {
    for (const article of ARTICLES) {
      for (const lang of LANGS) {
        expect(article[lang].title.trim().length).toBeGreaterThan(0);
        expect(article[lang].description.trim().length).toBeGreaterThan(0);
      }
    }
  });

  // German articles linked to /en/planner/ for weeks: written while German was FAQ-only,
  // never repointed when /de/planner/ shipped.
  it("links every article to the planner in the article's own language", () => {
    for (const [file, source] of Object.entries(articleSources)) {
      const lang = file.split('/')[2];
      for (const [, target] of source.matchAll(/appHref\('([a-z]+)'\)/g)) {
        expect(`${file}: ${target}`).toBe(`${file}: ${lang}`);
      }
    }
  });

  // The FAQ uses rounded quantities from this preset in all five translations.
  it('keeps the ride behind the FAQ examples in sync with their food and refill figures', () => {
    const { demo } = presetForPath('/en/planner/100km/')!;
    expect(demo.gear.map((v) => v.vol)).toEqual([720, 720]);
    expect(demo.shops.map((stop) => stop.at)).toEqual([50]);
    expect(demo.foods.map((food) => [food.from, food.carbs])).toEqual([
      [33, 22],
      [67, 22],
    ]);
    const { izoCarbs, gelCarbs, foodCarbs } = planSummary({ ...demo, foodLib: [] });
    expect(Math.round(izoCarbs)).toBe(121);
    expect(Math.round(izoCarbs + gelCarbs + foodCarbs)).toBe(165);
  });

  it.each(LANGS)(
    'opens the localized 100 km example from the three practical articles in %s',
    async (lang) => {
      for (const slug of ['hydration-water-per-hour', 'bottle-refill-planning', 'bottle-vs-gel']) {
        const { default: Article } = await articleModules[`./articles/${lang}/${slug}.tsx`]();
        const html = renderToStaticMarkup(createElement(Article));
        const [, example, ...rest] = html.split('</h1>')[1].split('</p>');
        expect(example, slug).toContain(`href="${appHref(lang)}100km/?example=ride"`);
        expect(rest.join('')).toContain(`href="${appHref(lang)}"`);
        if (slug === 'hydration-water-per-hour')
          expect(example).toContain('fluid_replacement_for_the_physically_active.pdf#page=7');
      }
    },
  );

  it('has a valid ISO datePublished for every article', () => {
    for (const article of ARTICLES) {
      expect(article.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(article.datePublished))).toBe(false);
    }
  });

  it('ships exactly the 17 articles scoped for this round', () => {
    expect(ARTICLES.map((a) => a.slug).sort()).toEqual(
      [
        'bonk-crisis',
        'bottle-refill-planning',
        'bottle-vs-gel',
        'carb-transporter-mix',
        'carbs-per-hour-by-intensity',
        'diy-flavor-additives',
        'fueling-100km-vs-300km',
        'gut-training-carb-tolerance',
        'heat-carb-plan',
        'honey-sugar-diy-mix',
        'hydration-water-per-hour',
        'malto-fructose-blend',
        'pace-power-absorption',
        'rice-cake-bars',
        'running-vs-cycling-carbs',
        'sodium-electrolytes-cycling',
        'what-the-chart-shows',
      ].sort(),
    );
  });

  it('has a component file on disk for every {slug, lang} pair', () => {
    for (const article of ARTICLES) {
      for (const lang of LANGS) {
        const componentPath = `./articles/${lang}/${article.slug}.tsx`;
        expect(componentPath in articleModules, `missing ${componentPath}`).toBe(true);
      }
    }
  });
});
