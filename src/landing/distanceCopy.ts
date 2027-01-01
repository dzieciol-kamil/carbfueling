import type { DistancePreset, distanceTotals } from '../domain/distancePresets';
import { t, type Lang } from '../i18n/strings';

/** The headline and the sentence of totals for a distance page. The one source for the modal and
 *  for the HTML the build writes into the page, so the two can never quote different numbers. */
export function distanceCopy(
  lang: Lang,
  p: DistancePreset,
  totals: ReturnType<typeof distanceTotals>,
): { h1: string; summary: string } {
  const strings = t(lang);
  const nf = new Intl.NumberFormat(lang);
  const fill = (template: string, values: Record<string, string>) =>
    template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '');
  const dist = p.unit === 'km' ? `${p.display} km` : `${p.display} mi (≈ ${p.km} km)`;
  return {
    h1: fill(strings.distanceH1, { dist }),
    summary: fill(strings.distanceSummary, {
      hours: nf.format(totals.hours),
      speed: nf.format(p.demo.route.speed),
      carbs: nf.format(totals.carbsG).replace(/[\s  ]/g, ''),
      fluid: nf.format(totals.fluidL),
      start: nf.format(totals.startL),
      bottles: String(totals.bottles),
      stops: String(totals.stops),
    }),
  };
}
