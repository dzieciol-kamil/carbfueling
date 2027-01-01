import { SHARE_PARAM } from './domain/sharePlan';
import { LANGS } from './i18n/strings';

type Conversion =
  | 'sample_open'
  | 'sample_kept_changed'
  | 'sample_visible'
  | 'customize_start'
  | 'first_manual_plan'
  | 'first_autoplan'
  | 'tour_start'
  | 'tour_finish';

type Counter = {
  count: (data: { event: true; path: string; title: string; referrer: string }) => void;
};
const articles = new Set(
  Object.keys(import.meta.glob('./faq/articles/en/*.tsx')).map((path) =>
    path.split('/').pop()!.slice(0, -4),
  ),
);

export function isRideExample(page: URL): boolean {
  const path = page.pathname.replace(/^\/preview\//, '/');
  return (
    !page.hash &&
    !page.searchParams.has(SHARE_PARAM) &&
    page.searchParams.get('example') === 'ride' &&
    LANGS.some((lang) => path === '/' + lang + '/planner/100km/')
  );
}

// Only known public routes are usable as sources. Never pass along a URL, query or hash.
export function plannerSource(page: URL, referrer: string) {
  const lang = page.pathname.split('/')[1];
  if (
    page.origin !== 'https://carbfueling.com' ||
    !LANGS.some((l) => l === lang) ||
    !page.pathname.startsWith('/' + lang + '/planner/')
  )
    return null;
  const suffix = isRideExample(page) ? '/example/100km' : '';
  if (referrer.startsWith(page.origin + '/')) {
    const path = new URL(referrer).pathname;
    if (path === '/' + lang + '/' || path === '/' + lang + '/faq/')
      return path.slice(1, -1) + suffix;
    const match = path.match(/^\/([a-z]+)\/faq\/([a-z0-9-]+)\/$/);
    if (match && match[1] === lang && articles.has(match[2])) return path.slice(1, -1) + suffix;
  }
  return lang + (page.pathname.endsWith('/planner/') ? '/planner' : '/distance') + suffix;
}

// One funnel per document, including StrictMode remounts and successive worker results.
// A manual addition and an Autoplan result compete for the same first-plan slot.
export function conversionTracker(send: (event: Conversion) => void) {
  const seen = new Set<string>();
  return (event: Conversion) => {
    const key = event.startsWith('first_') ? 'first_plan' : event;
    if (seen.has(key)) return;
    seen.add(key);
    send(event);
  };
}

// A language switch rewrites the URL. Keep the same attribution as the opening event.
let exampleSource: string | null = null;
export const track = conversionTracker((event) => {
  if (typeof window === 'undefined') return;
  const source = exampleSource ?? plannerSource(new URL(window.location.href), document.referrer);
  if (!source) return;
  if (event === 'sample_open') exampleSource = source;
  const send = () => {
    try {
      const counter = (window as Window & { goatcounter?: Counter }).goatcounter;
      counter?.count({ event: true, path: event + '/' + source, title: event, referrer: '' });
    } catch {
      // Analytics or storage may be blocked. Never interrupt an edit.
    }
  };
  if (document.readyState === 'complete') send();
  else window.addEventListener('load', send, { once: true });
});
