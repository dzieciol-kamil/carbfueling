// Pure text/fact extraction from the site's TSX content files (FAQ articles, landing pages), shared
// by the content tests (content.test.ts) and scripts/content-diff.mjs. Plain Node runs that script
// with native type stripping, so this file must stay importable as-is: no imports, and only
// erasable TypeScript (no enums, namespaces or parameter properties).

/** One run of visible text: a prose element (`<p>`, `<h1>`, `<li>`, `<a>`, ...) with everything
 *  nested inside it, or a run of bare text outside any such element. */
export interface Block {
  tag: string;
  text: string;
  /** 1-based line of the element's opening tag (or of the bare text). */
  line: number;
  /** A citation line: `<p style={articleSourcesStyle}>`. */
  sources: boolean;
}

export interface Alt {
  text: string;
  line: number;
}

export interface JsxText {
  blocks: Block[];
  alts: Alt[];
}

export interface ArticleFacts extends JsxText {
  h1: string | undefined;
  /** Slugs passed to faqHref(), in order; `''` for the FAQ index. The language argument is dropped. */
  faqTargets: string[];
  appHrefCount: number;
  /** Paths passed to assetHref(). */
  images: string[];
  /** Literal `href="http..."` attributes. */
  externalUrls: string[];
}

type Attr = { kind: 'str'; value: string } | { kind: 'expr'; code: string };

type Node =
  | { type: 'el'; tag: string; attrs: Record<string, Attr>; children: Node[]; line: number }
  | { type: 'text'; value: string; line: number };

/** Elements whose whole content reads as one piece of text. The outermost one becomes a block. */
const PROSE_TAGS = new Set([
  'h1',
  'h2',
  'h3',
  'h4',
  'p',
  'li',
  'figcaption',
  'a',
  'span',
  'button',
  'label',
  'strong',
  'em',
  'b',
  'i',
  'small',
  'code',
]);
const SKIP_TAGS = new Set(['style', 'script']);

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  mdash: '—',
  ndash: '–',
  hellip: '…',
};

function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, name: string) => {
    if (name[0] === '#') {
      const code =
        name[1] === 'x' || name[1] === 'X' ? parseInt(name.slice(2), 16) : +name.slice(1);
      return String.fromCodePoint(code);
    }
    return ENTITIES[name] ?? m;
  });
}

/** JSX's own whitespace rule for a text child (as Babel's cleanJSXElementLiteralChild): lines are
 *  trimmed where they meet a line break, blank lines vanish, and the rest are joined by one space. */
function cleanJsxText(raw: string): string {
  const lines = raw.split(/\r\n|\n|\r/);
  let lastNonEmpty = 0;
  lines.forEach((l, i) => {
    if (/[^ \t]/.test(l)) lastNonEmpty = i;
  });
  let out = '';
  lines.forEach((l, i) => {
    let s = l.replace(/\t/g, ' ');
    if (i !== 0) s = s.replace(/^ +/, '');
    if (i !== lines.length - 1) s = s.replace(/ +$/, '');
    if (s) {
      if (i !== lastNonEmpty) s += ' ';
      out += s;
    }
  });
  return decodeEntities(out);
}

/** Collapses runs of ordinary whitespace (not no-break spaces) and trims. */
export function squash(s: string): string {
  return s.replace(/[ \t\r\n]+/g, ' ').trim();
}

/** Value of a JS string literal (`'...'`, `"..."`, or a template without `${}`), else undefined. */
function stringLiteral(code: string): string | undefined {
  const m = /^\s*(['"`])([\s\S]*)\1\s*$/.exec(code);
  if (!m || (m[1] === '`' && m[2].includes('${'))) return undefined;
  if (m[1] !== '`' && m[2].includes(m[1])) return undefined; // e.g. 'a' + 'b'
  return m[2].replace(/\\(['"`\\])/g, '$1');
}

class Parser {
  pos: number;
  src: string;
  constructor(src: string, pos: number) {
    this.src = src;
    this.pos = pos;
  }

  line(at = this.pos): number {
    let n = 1;
    for (let i = 0; i < at; i++) if (this.src.charCodeAt(i) === 10) n++;
    return n;
  }

  /** Skips a `{...}` expression (pos on the `{`), honouring strings, template literals and
   *  comments; returns its inner code. */
  expr(): string {
    const s = this.src;
    const start = this.pos + 1;
    let depth = 0;
    let i = this.pos;
    while (i < s.length) {
      const c = s[i];
      if (c === '{') depth++;
      else if (c === '}') {
        depth--;
        if (depth === 0) {
          this.pos = i + 1;
          return s.slice(start, i);
        }
      } else if (c === "'" || c === '"' || c === '`') {
        i++;
        while (i < s.length && s[i] !== c) {
          if (s[i] === '\\') i++;
          i++;
        }
      } else if (c === '/' && s[i + 1] === '*') {
        i = s.indexOf('*/', i + 2) + 1;
      } else if (c === '/' && s[i + 1] === '/') {
        i = s.indexOf('\n', i);
      }
      i++;
    }
    throw new Error(`unterminated expression at line ${this.line(this.pos)}`);
  }

  /** Parses an element; pos on its `<`. */
  element(): Node & { type: 'el' } {
    const s = this.src;
    const line = this.line();
    this.pos++;
    const tag = /^[A-Za-z0-9_.]*/.exec(s.slice(this.pos))![0];
    this.pos += tag.length;
    const attrs: Record<string, Attr> = {};
    for (;;) {
      while (/\s/.test(s[this.pos])) this.pos++;
      if (s.startsWith('/>', this.pos)) {
        this.pos += 2;
        return { type: 'el', tag, attrs, children: [], line };
      }
      if (s[this.pos] === '>') {
        this.pos++;
        break;
      }
      if (s[this.pos] === '{') {
        this.expr(); // {...spread}
        continue;
      }
      const name = /^[A-Za-z0-9_:-]+/.exec(s.slice(this.pos))?.[0];
      if (!name) throw new Error(`bad attribute at line ${this.line()}`);
      this.pos += name.length;
      if (s[this.pos] !== '=') {
        attrs[name] = { kind: 'expr', code: 'true' };
        continue;
      }
      this.pos++;
      const q = s[this.pos];
      if (q === '"' || q === "'") {
        const end = s.indexOf(q, this.pos + 1);
        attrs[name] = { kind: 'str', value: decodeEntities(s.slice(this.pos + 1, end)) };
        this.pos = end + 1;
      } else if (q === '{') {
        attrs[name] = { kind: 'expr', code: this.expr() };
      } else throw new Error(`bad attribute value at line ${this.line()}`);
    }
    const children: Node[] = [];
    if (SKIP_TAGS.has(tag)) {
      const close = s.indexOf(`</${tag}>`, this.pos);
      this.pos = close + tag.length + 3;
      return { type: 'el', tag, attrs, children, line };
    }
    for (;;) {
      if (this.pos >= s.length) throw new Error(`unclosed <${tag}> from line ${line}`);
      if (s.startsWith('</', this.pos)) {
        this.pos = s.indexOf('>', this.pos) + 1;
        return { type: 'el', tag, attrs, children, line };
      }
      if (s[this.pos] === '<') {
        children.push(this.element());
      } else if (s[this.pos] === '{') {
        const at = this.pos;
        const value = stringLiteral(this.expr());
        if (value !== undefined) children.push({ type: 'text', value, line: this.line(at) });
      } else {
        const at = this.pos;
        let end = at;
        while (end < s.length && s[end] !== '<' && s[end] !== '{') end++;
        this.pos = end;
        const value = cleanJsxText(s.slice(at, end));
        // Leading line breaks belong to the previous line; point at the first visible character.
        const firstVisible = at + (/^\s*/.exec(s.slice(at, end))?.[0].length ?? 0);
        if (value) children.push({ type: 'text', value, line: this.line(firstVisible) });
      }
    }
  }
}

function textOf(node: Node): string {
  if (node.type === 'text') return node.value;
  if (SKIP_TAGS.has(node.tag)) return '';
  if (node.tag === 'br') return ' ';
  return node.children.map(textOf).join('');
}

function collect(node: Node, out: JsxText): void {
  if (node.type === 'text') return;
  const alt = node.attrs.alt;
  if (alt?.kind === 'str' && alt.value.trim())
    out.alts.push({ text: squash(alt.value), line: node.line });
  if (SKIP_TAGS.has(node.tag)) return;
  if (PROSE_TAGS.has(node.tag)) {
    const text = squash(textOf(node));
    const style = node.attrs.style;
    const sources = style?.kind === 'expr' && style.code.trim() === 'articleSourcesStyle';
    if (text) out.blocks.push({ tag: node.tag, text, line: node.line, sources });
    // Alts nested inside a prose element still count.
    const nested = (n: Node): void => {
      if (n.type === 'el') {
        if (n !== node && n.attrs.alt?.kind === 'str') collect({ ...n, children: [] }, out);
        n.children.forEach(nested);
      }
    };
    nested(node);
    return;
  }
  // A container: consecutive bare text children form one block; elements recurse.
  let run: { text: string; line: number } | undefined;
  const flush = (): void => {
    const text = run && squash(run.text);
    if (run && text) out.blocks.push({ tag: '#text', text, line: run.line, sources: false });
    run = undefined;
  };
  for (const child of node.children) {
    if (child.type === 'text') {
      run = run
        ? { ...run, text: run.text + child.value }
        : { text: child.value, line: child.line };
    } else {
      flush();
      collect(child, out);
    }
  }
  flush();
}

/** Visible text of the JSX returned by the file's default-exported component. Content before
 *  `export default function` (imports, CSS template strings, comments) is ignored. */
export function extractJsxText(source: string): JsxText {
  const fn = source.indexOf('export default function');
  const ret = source.indexOf('return (', fn < 0 ? 0 : fn);
  if (ret < 0) throw new Error('no `return (` found');
  const parser = new Parser(source, source.indexOf('<', ret));
  const out: JsxText = { blocks: [], alts: [] };
  collect(parser.element(), out);
  return out;
}

export function extractArticle(source: string): ArticleFacts {
  const { blocks, alts } = extractJsxText(source);
  return {
    blocks,
    alts,
    h1: blocks.find((b) => b.tag === 'h1')?.text,
    faqTargets: [...source.matchAll(/faqHref\(\s*'[a-z]+'\s*(?:,\s*'([^']*)'\s*)?\)/g)].map(
      (m) => m[1] ?? '',
    ),
    appHrefCount: [...source.matchAll(/\bappHref\(/g)].length,
    images: [...source.matchAll(/assetHref\(\s*'([^']+)'\s*\)/g)].map((m) => m[1]),
    externalUrls: [...source.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]),
  };
}

// --- Numbers ----------------------------------------------------------------------------------

const SPACE = '[ \\u00a0\\u202f]';
// A number token: thousands groups (1,000 / 1.000 / 1 000), then an optional decimal part.
const NUMBER = new RegExp(
  `\\d{1,3}(?:([,.]|${SPACE})\\d{3}(?!\\d))(?:\\1\\d{3}(?!\\d))*(?:[.,]\\d+)?|\\d+(?:[.,]\\d+)?`,
  'g',
);

/** Units that are spelled the same in every language, longest first. */
const UNITS = [
  'mmol/l',
  'mg/l',
  'g/l',
  'ml/h',
  'g/h',
  'mg/h',
  'kcal',
  'mmol',
  '°C',
  '°F',
  'km',
  'kg',
  'mg',
  'ml',
  'min',
  'g',
  'l',
  'L',
  'h',
  'W',
  '%',
];
const UNIT = new RegExp(`^${SPACE}?(${UNITS.join('|').replace(/\//g, '\\/')})(?![\\p{L}\\d])`, 'u');

function normalizeNumber(raw: string): string {
  let s = raw.replace(/[   ]/g, '');
  // A separator followed by exactly three digits is a thousands separator, unless a different
  // separator follows it (then that one is the decimal mark): 1,000 / 1.000 / 1,000.5 / 1.000,5.
  const groups = /^\d{1,3}([,.])\d{3}(?:\1\d{3})*(?:[.,]\d+)?$/.exec(s);
  if (groups) {
    const sep = groups[1];
    const rest = s.split(sep);
    const tail = rest[rest.length - 1];
    if (/^\d{3}$/.test(tail) || /^\d{3}[.,]\d+$/.test(tail)) s = rest.join('');
  }
  s = s.replace(',', '.');
  if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
  return s;
}

export interface NumberMatch {
  /** Normalized, see extractNumbers. */
  value: string;
  /** Language-neutral unit written right after it (g, ml, %, °C, g/h, ...), if any. */
  unit: string | undefined;
  /** Offset of the number in the text. */
  index: number;
}

export function findNumbers(text: string): NumberMatch[] {
  const out: NumberMatch[] = [];
  for (const m of text.matchAll(NUMBER)) {
    const before = text[m.index - 1];
    const raw = m[0];
    // Part of a word or identifier (SGLT1, H2O, GLUT5) — not a quantity.
    if (before && /[\p{L}_]/u.test(before)) continue;
    const after = text.slice(m.index + raw.length);
    const unit = UNIT.exec(after)?.[1];
    out.push({ value: normalizeNumber(raw), unit, index: m.index });
  }
  return out;
}

/** The numbers written in digits in `text`, normalized so that locale formatting doesn't matter:
 *  decimal comma → dot (`0,5` → `0.5`), thousands separators dropped (`1,000` / `1.000` /
 *  `1 000` → `1000`), and ranges split into their ends (`15-20%`, `2–3` → `15`, `20`). Digits
 *  glued to letters (SGLT1, H2O) are not counted. Number words are not numbers here. */
export function extractNumbers(text: string): string[] {
  return findNumbers(text).map((m) => m.value);
}

/** Like extractNumbers, but each number carries the language-neutral unit right after it, if any:
 *  `60g/h` and `60 g/h` both → `60 g/h`; `90 g na godzinę` → `90 g`. */
export function extractQuantities(text: string): string[] {
  return findNumbers(text).map((m) => (m.unit ? `${m.value} ${m.unit}` : m.value));
}

/** Multiset difference: items in `a` that `b` lacks (respecting counts). */
export function multisetMinus(a: readonly string[], b: readonly string[]): string[] {
  const left = new Map<string, number>();
  for (const x of b) left.set(x, (left.get(x) ?? 0) + 1);
  const out: string[] = [];
  for (const x of a) {
    const n = left.get(x) ?? 0;
    if (n > 0) left.set(x, n - 1);
    else out.push(x);
  }
  return out;
}
