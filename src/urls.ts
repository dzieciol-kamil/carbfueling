import { presetForPath } from './domain/distancePresets';
import { LANGS, type Lang } from './i18n/strings';

export type { Lang };

const BASE_MARKER = '__BASE__';

/** Root-absolute, `__BASE__`-prefixed. Used only by statically-rendered content
 *  (landing, FAQ) — the marker is substituted for the real base path once, at the
 *  end of `scripts/renderPage.mjs`'s render functions. Never imported by the live
 *  SPA bundle. */
export function faqHref(lang: Lang, slug?: string): string {
  return slug ? `${BASE_MARKER}/${lang}/faq/${slug}/` : `${BASE_MARKER}/${lang}/faq/`;
}

export function appHref(lang: Lang): string {
  return `${BASE_MARKER}/${lang}/planner/`;
}

export function landingHref(lang: Lang): string {
  return `${BASE_MARKER}/${lang}/`;
}

export function assetHref(path: string): string {
  return `${BASE_MARKER}${path}`;
}

/** Used by the live calculator SPA (Footer, MobileProfile) instead of faqHref().
 *  The calculator always renders from /{lang}/planner/ — two segments below site
 *  root (three under /preview/{lang}/planner/) — so a path relative to the
 *  *current* page needs no base-path knowledge at all: "../faq/" reaches the
 *  sibling FAQ directory whether or not a /preview prefix sits in front of it. */
export const FAQ_HREF_FROM_CALCULATOR = '../faq/';

/** Same reasoning as FAQ_HREF_FROM_CALCULATOR, for the way home. The calculator used
 *  to *be* the site root, so its wordmark never needed to link anywhere; now that it
 *  lives at /{lang}/planner/, "../" reaches its own language's landing page under
 *  any base path. */
export const LANDING_HREF_FROM_CALCULATOR = '../';

/** Substitutes the /en//pl/ segment in `pathname` for `lang`. Pure and idempotent:
 *  calling it with the language already present in `pathname` returns `pathname`
 *  unchanged — App.tsx's pushState effect relies on that no-op to avoid re-pushing
 *  the current URL (which would otherwise corrupt the browser history stack). */
// Built from LANGS rather than a literal list of codes, so a new language doesn't need this
// regex updated by hand — this is exactly the kind of hardcoded lang list that went stale here
// once before (this file used to declare its own `Lang` type, disconnected from `i18n/strings`'s).
const LANG_SEGMENT = new RegExp(`/(${LANGS.join('|')})/`);

export function nextLangPath(pathname: string, lang: Lang): string {
  const target = pathname.replace(LANG_SEGMENT, `/${lang}/`);
  // A distance page that has no counterpart in `lang` (the mile pages are English only) would
  // 404 there; the plain planner is the nearest page that exists.
  const preset = presetForPath(target);
  return preset && !preset.langs.includes(lang)
    ? target.slice(0, target.length - `${preset.slug}/`.length)
    : target;
}
