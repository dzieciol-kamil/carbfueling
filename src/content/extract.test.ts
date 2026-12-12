import { describe, expect, it } from 'vitest';
import {
  extractArticle,
  extractJsxText,
  extractNumbers,
  extractQuantities,
  multisetMinus,
} from './extract';

const ARTICLE = `import { faqHref, appHref, assetHref } from '../../../urls';
import { FaqLayout, articleH1Style, articleSourcesStyle } from '../../FaqLayout';

export default function X() {
  return (
    <FaqLayout lang="pl" slug="x">
      <h1 style={articleH1Style}>Tytuł   artykułu</h1>
      <p style={articleTextStyle}>
        Pierwsze zdanie, a potem link do{' '}
        <a href={faqHref('pl', 'bonk-crisis')} style={articleLinkStyle}>
          artykułu o bombie
        </a>
        . Koniec &amp; kropka.
      </p>
      <img
        src={assetHref('/faq/x/a.jpg')}
        alt="Opis obrazka, 90 g/h."
        style={articleImgStyle}
      />
      <ul style={{ ...articleTextStyle, paddingLeft: 20 }}>
        <li>200 g ryżu</li>
      </ul>
      <p style={articleSourcesStyle}>
        Źródła:{' '}
        <a href="https://pubmed.ncbi.nlm.nih.gov/1/" target="_blank">
          Autor 2015
        </a>
      </p>
      <p>
        <a href={appHref('pl')}>Zaplanuj →</a> <a href={faqHref('pl')}>FAQ</a>
      </p>
    </FaqLayout>
  );
}
`;

describe('extractArticle', () => {
  const facts = extractArticle(ARTICLE);

  it('joins JSX text the way React renders it', () => {
    expect(facts.blocks.map((b) => [b.tag, b.text])).toEqual([
      ['h1', 'Tytuł artykułu'],
      ['p', 'Pierwsze zdanie, a potem link do artykułu o bombie. Koniec & kropka.'],
      ['li', '200 g ryżu'],
      ['p', 'Źródła: Autor 2015'],
      ['p', 'Zaplanuj → FAQ'],
    ]);
  });

  it('points each block at its opening tag and flags sources lines', () => {
    expect(facts.blocks.map((b) => b.line)).toEqual([7, 8, 21, 23, 29]);
    expect(facts.blocks.map((b) => b.sources)).toEqual([false, false, false, true, false]);
  });

  it('keeps alt text apart from prose', () => {
    expect(facts.h1).toBe('Tytuł artykułu');
    expect(facts.alts).toEqual([{ text: 'Opis obrazka, 90 g/h.', line: 15 }]);
  });

  it('collects link targets, images and external URLs', () => {
    expect(facts.faqTargets).toEqual(['bonk-crisis', '']);
    expect(facts.appHrefCount).toBe(1);
    expect(facts.images).toEqual(['/faq/x/a.jpg']);
    expect(facts.externalUrls).toEqual(['https://pubmed.ncbi.nlm.nih.gov/1/']);
  });
});

describe('extractJsxText', () => {
  it('reads only the default export, skipping <style> and non-string expressions', () => {
    const source = `const css = \`/* <html> "cover" */\`;
export default function L() {
  return (
    <div>
      <style>{css}</style>
      <header className="h">
        <span style={x}>CARB FUELING</span>
        <span>carbohydrate &amp; hydration planner</span>
        <LangMenu labelFor={(code) => ({ short: t(code).langShort })} />
      </header>
      <h1 className="q">
        Jeździsz, <br />w którym {strings.x} trakcie
      </h1>
      <img src={assetHref('/a.png')} alt="Zrzut ekranu" />
      <h2>
        <span>Za darmo</span> · <span>bez konta</span>
      </h2>
    </div>
  );
}`;
    const { blocks, alts } = extractJsxText(source);
    expect(blocks.map((b) => b.text)).toEqual([
      'CARB FUELING',
      'carbohydrate & hydration planner',
      'Jeździsz, w którym trakcie',
      'Za darmo · bez konta',
    ]);
    expect(alts.map((a) => a.text)).toEqual(['Zrzut ekranu']);
  });
});

describe('extractNumbers', () => {
  it.each([
    ['ok. 0,5 do 2,5 litra', ['0.5', '2.5']],
    ['roughly 1.3% of body mass', ['1.3']],
    ['60g/h vs ~90 g/h', ['60', '90']],
    ['15-20% i 2–3 °C', ['15', '20', '2', '3']],
    ['1,000 ml, 1.000 ml, 1 000 ml, 1 000 ml', ['1000', '1000', '1000', '1000']],
    ['1,000.5 and 1.000,5', ['1000.5', '1000.5']],
    ['Jeukendrup, 2010; 2010, 2015', ['2010', '2010', '2015']],
    ['SGLT1 and GLUT5, H2O', []],
    ['zero, dwa, połowę', []],
    ['0,50 l', ['0.5']],
  ])('%s', (text, expected) => {
    expect(extractNumbers(text)).toEqual(expected);
  });
});

describe('extractQuantities', () => {
  it('attaches a language-neutral unit when one follows', () => {
    expect(extractQuantities('60g/h, 60 g/h, 90 g na godzinę, 27°C, 1,3%, 2 litry')).toEqual([
      '60 g/h',
      '60 g/h',
      '90 g',
      '27 °C',
      '1.3 %',
      '2',
    ]);
  });
});

describe('multisetMinus', () => {
  it('respects counts', () => {
    expect(multisetMinus(['1', '1', '2'], ['1', '3'])).toEqual(['1', '2']);
  });
});
