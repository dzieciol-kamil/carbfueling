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

/** How far up from the page the calculator is showing on to reach `/{lang}/`: one level from
 *  /{lang}/planner/, two from a distance page (/{lang}/planner/100km/), which sits a folder deeper.
 *  The module-level constants below read it once, at load. A distance page never changes depth
 *  after that, because `nextLangPath` leaves a page with no counterpart in the new language alone. */
export function calculatorUp(pathname: string | undefined): string {
  return pathname !== undefined && presetForPath(pathname) ? '../../' : '../';
}

/** Used by the live calculator SPA (Footer, MobileProfile) instead of faqHref().
 *  The calculator always renders from /{lang}/planner/ — two segments below site
 *  root (three under /preview/{lang}/planner/) — so a path relative to the
 *  *current* page needs no base-path knowledge at all: "../faq/" reaches the
 *  sibling FAQ directory whether or not a /preview prefix sits in front of it. */
export const FAQ_HREF_FROM_CALCULATOR =
  calculatorUp(typeof location === 'undefined' ? undefined : location.pathname) + 'faq/';

/** Same reasoning as FAQ_HREF_FROM_CALCULATOR, for the way home. The calculator used
 *  to *be* the site root, so its wordmark never needed to link anywhere; now that it
 *  lives at /{lang}/planner/, "../" reaches its own language's landing page under
 *  any base path. */
export const LANDING_HREF_FROM_CALCULATOR = calculatorUp(
  typeof location === 'undefined' ? undefined : location.pathname,
);

/** Substitutes the /en//pl/ segment in `pathname` for `lang`. Pure and idempotent:
 *  calling it with the language already present in `pathname` returns `pathname`
 *  unchanged — App.tsx's pushState effect relies on that no-op to avoid re-pushing
 *  the current URL (which would otherwise corrupt the browser history stack). */
// Built from LANGS rather than a literal list of codes, so a new language doesn't need this
// regex updated by hand — this is exactly the kind of hardcoded lang list that went stale here
// once before (this file used to declare its own `Lang` type, disconnected from `i18n/strings`'s).
const LANG_SEGMENT = new RegExp(`/(${LANGS.join('|')})/`);

export function nextLangPath(pathname: string, lang: Lang): string {
  // A distance page that has no counterpart in `lang` (the mile pages are English only) stays
  // where it is: /pl/planner/100mi/ would 404 on a reload, and moving to /pl/planner/ would also
  // change how many folders deep the page is, which the calculator's relative links rely on.
  const preset = presetForPath(pathname);
  if (preset && !preset.langs.includes(lang)) return pathname;
  return pathname.replace(LANG_SEGMENT, `/${lang}/`);
}
