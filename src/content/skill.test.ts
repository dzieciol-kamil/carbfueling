import { describe, expect, it } from 'vitest';
import core from '../../.claude/skills/humanizer/core.md?raw';
import upstream from '../../.claude/skills/humanizer/UPSTREAM.md?raw';
import { CONTENT_LANGS } from './checks';
import { withGlossary } from './glossary';
import type { ContentLang } from './policy';

// The humanizer skill in .claude/skills/humanizer/ (issue #152): its vendored core must stay
// byte-identical to the pinned upstream release, and each language overlay's glossary block must
// match src/content/glossary.ts.

/** sha256 of upstream blader/humanizer v4.0.0 SKILL.md. Change it only together with core.md and
 *  UPSTREAM.md, following the update steps there. */
const CORE_SHA256 = '804a119e924ac30295b298213e0b71b3e38b2667b8ef4fb7b69e9246369b9045';

const overlays = import.meta.glob<string>('../../.claude/skills/humanizer/references/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

async function sha256(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

describe('humanizer core', () => {
  it('is the pinned upstream SKILL.md, unchanged', async () => {
    expect(await sha256(core)).toBe(CORE_SHA256);
  });

  it('UPSTREAM.md records the same sha256', () => {
    expect(upstream).toContain(CORE_SHA256);
  });
});

describe('humanizer overlays', () => {
  const langOverlays = Object.entries(overlays)
    .map(([path, doc]) => [/references\/([a-z]+)\.md$/.exec(path)![1], doc] as const)
    .filter(([name]) => CONTENT_LANGS.includes(name as ContentLang));

  it('include an overlay for every content language', () => {
    expect(langOverlays.map(([lang]) => lang).sort()).toEqual([...CONTENT_LANGS].sort());
  });

  it.each(langOverlays)(
    '%s.md glossary block matches glossary.ts (run `node scripts/gen-glossary.mjs`)',
    (lang, doc) => {
      expect(withGlossary(doc, lang as ContentLang)).toBe(doc);
    },
  );
});
