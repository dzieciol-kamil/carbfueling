import { describe, expect, it } from 'vitest';
import { addressFindings, dashFindings, pauseDashes, quoteFindings } from './policy';
import { glossaryFindings } from './glossary';

const matches = (findings: { match: string }[]): string[] => findings.map((f) => f.match);

describe('quoteFindings', () => {
  it('accepts each language’s own quotes', () => {
    expect(quoteFindings('linia „zapotrzebowania” rośnie', 'pl')).toEqual([]);
    expect(quoteFindings('die Linie „Bedarf“ steigt', 'de')).toEqual([]);
    expect(quoteFindings('la línea de «necesidad»', 'es')).toEqual([]);
    expect(quoteFindings("l'ora, un po' di «fabbisogno»", 'it')).toEqual([]);
    expect(quoteFindings('the "need" line', 'en')).toEqual([]);
  });

  it('flags straight quotes, opening single quotes and other languages’ marks', () => {
    expect(matches(quoteFindings('miks "Izo" i „na zapas"', 'pl'))).toEqual(['"', '"', '"']);
    expect(matches(quoteFindings("nie tylko 'pij więcej'", 'pl'))).toEqual(["'"]);
    expect(matches(quoteFindings('„Bedarf” und «x»', 'de'))).toEqual(['”', '«', '»']);
    expect(matches(quoteFindings('“necesidad”', 'es'))).toEqual(['“', '”']);
    expect(quoteFindings("geht's los", 'de')).toEqual([]);
  });

  it('flags unbalanced pairs', () => {
    expect(matches(quoteFindings('„jeden „dwa”', 'pl'))).toEqual(['„']);
    expect(matches(quoteFindings('jeden» dwa', 'it'))).toEqual(['»']);
  });
});

describe('pauseDashes / dashFindings', () => {
  it('counts em dashes and spaced en dashes or hyphens, not ranges or compounds', () => {
    expect(matches(pauseDashes('a — b, c – d, e - f, g—h'))).toEqual(['—', '–', '-', '—']);
    expect(pauseDashes('15-20%, 2–3 h, 15 - 20, 2 — 3, glukozowo-fruktozowa')).toEqual([]);
    expect(matches(pauseDashes('— na początku'))).toEqual(['—']);
  });

  it('allows none in EN and one per paragraph elsewhere', () => {
    expect(dashFindings('one — dash', 'en')).toHaveLength(1);
    expect(dashFindings('jedna — pauza', 'pl')).toEqual([]);
    expect(dashFindings('dwie — pauzy — tu', 'pl')).toHaveLength(2);
  });
});

describe('addressFindings', () => {
  it('PL: Ty forms capitalized, no Pan/Pani/Państwo', () => {
    expect(addressFindings('pokaże Ci Twój plan, czeka Cię start', 'pl')).toEqual([]);
    expect(addressFindings('Najwięcej zyskują ci, którzy jeżdżą', 'pl')).toEqual([]);
    expect(matches(addressFindings('pokaże twój plan, a Pan zobaczy', 'pl'))).toEqual([
      'twój',
      'Pan',
    ]);
  });

  it('DE: Sie/Ihr only at a sentence start', () => {
    expect(addressFindings('Ihr gegenüber steht. Sie hält: Sie schwitzen.', 'de')).toEqual([]);
    expect(matches(addressFindings('wenn Sie trinken, hilft Ihnen das', 'de'))).toEqual([
      'Sie',
      'Ihnen',
    ]);
  });

  it('ES: no usted; IT: no Lei/Suo mid-sentence', () => {
    expect(matches(addressFindings('si usted bebe', 'es'))).toEqual(['usted']);
    expect(matches(addressFindings('il Suo piano. Lei è pronto', 'it'))).toEqual(['Suo']);
  });
});

describe('glossaryFindings', () => {
  it('flags banned variants in any inflection and case', () => {
    expect(matches(glossaryFindings('Sufit wchłaniania i sufitem wchłaniania', 'pl'))).toEqual([
      'Sufit wchłaniania',
      'sufitem wchłaniania',
    ]);
    expect(matches(glossaryFindings('your absorption cap and absorption-ceiling', 'en'))).toEqual([
      'absorption cap',
      'absorption-ceiling',
    ]);
    expect(glossaryFindings('limit wchłaniania', 'pl')).toEqual([]);
  });
});
