import { LANGS } from './i18n/strings';

type Conversion =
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

// Only known public routes are usable as sources. Never pass along a URL, query or hash.
export function plannerSource(page: URL, referrer: string) {
  const lang = page.pathname.split('/')[1];
  if (
    page.origin !== 'https://carbfueling.com' ||
    !LANGS.some((l) => l === lang) ||
    !page.pathname.startsWith('/' + lang + '/planner/')
  )
    return null;
  if (referrer.startsWith(page.origin + '/')) {
    const path = new URL(referrer).pathname;
    if (path === '/' + lang + '/' || path === '/' + lang + '/faq/') return path.slice(1, -1);
    const match = path.match(/^\/([a-z]+)\/faq\/([a-z0-9-]+)\/$/);
    if (match && match[1] === lang && articles.has(match[2])) return path.slice(1, -1);
  }
  return lang + (page.pathname.endsWith('/planner/') ? '/planner' : '/distance');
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

export const track = conversionTracker((event) => {
  if (typeof window === 'undefined') return;
  const source = plannerSource(new URL(window.location.href), document.referrer);
  if (!source) return;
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
