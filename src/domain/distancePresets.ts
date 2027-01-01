/**
 * The sample plans behind the /planner/<distance>/ pages. Each one is a TourDemo document — two
 * bidons (iso + water) refilled at every stop, plus gels — that is green on both badges, so a
 * visitor who lands from a search for "100 km" is shown a good plan first. The ride itself is a
 * fixed one (24 km/h, 78 kg, 24 °C); `distancePresets.test.ts` keeps each green whenever
 * `fuel.ts` changes. The planner counts in km only, so the mile pages ride 80 and 161 km.
 */
import { LANGS, type Lang } from '../i18n/strings';
import { planSummary, totalHours } from './fuel';
import { TOUR_DEMO, type TourDemo } from './tourDemo';
import type { FoodItem } from './types';

export interface DistancePreset {
  slug: string;
  unit: 'km' | 'mi';
  /** The number in the slug and the headline: 100 for both `100km` and `100mi`. */
  display: number;
  /** What the planner actually rides, in km. */
  km: number;
  langs: readonly Lang[];
  demo: TourDemo;
}

const SPEED_KMH = 24;
const BIDON_ML = 720;

function build(
  unit: 'km' | 'mi',
  display: number,
  km: number,
  stops: number,
  gels: number,
): DistancePreset {
  const bounds = Array.from({ length: stops + 2 }, (_, i) => Math.round((km * i) / (stops + 1)));
  const legs = bounds.slice(0, -1).map((from, i) => ({ from, to: bounds[i + 1] }));
  const gear = TOUR_DEMO.gear.map((v) => ({ ...v, vol: BIDON_ML }));
  const fills = legs.flatMap((leg, i) =>
    gear.map((v, j) => ({
      fid: gear.length * i + j,
      gid: v.gid,
      content: v.gid === 'd1' ? ('izo' as const) : ('water' as const),
      ...leg,
    })),
  );
  const foods: FoodItem[] = Array.from({ length: gels }, (_, i) => {
    const at = Math.round((km * (i + 1)) / (gels + 1));
    return { id: i, key: 'gel', name: 'Energy gel', carbs: 22, from: at, to: at };
  });
  return {
    slug: `${display}${unit}`,
    unit,
    display,
    km,
    langs: unit === 'mi' ? ['en'] : LANGS,
    demo: {
      ...TOUR_DEMO,
      gear,
      route: { ...TOUR_DEMO.route, distance: km, speed: SPEED_KMH },
      fills,
      foods,
      shops: bounds.slice(1, -1).map((at) => ({ at })),
      targetFill: 0,
    },
  };
}

export const DISTANCE_PRESETS: DistancePreset[] = [
  build('km', 50, 50, 0, 1),
  build('km', 100, 100, 1, 2),
  build('km', 150, 150, 2, 3),
  build('km', 200, 200, 4, 4),
  build('mi', 50, 80, 1, 1),
  build('mi', 100, 161, 3, 5),
];

export function presetForPath(pathname: string): DistancePreset | null {
  const slug = pathname.match(/\/planner\/([a-z0-9]+)\/?$/)?.[1];
  return DISTANCE_PRESETS.find((p) => p.slug === slug) ?? null;
}

export function distanceTotals(p: DistancePreset): {
  hours: number;
  carbsG: number;
  fluidL: number;
  startL: number;
  bottles: number;
  stops: number;
} {
  const { route, mix, gear, fills, foods } = p.demo;
  const s = planSummary({ route, mix, gear, fills, foods, foodLib: [] });
  return {
    hours: Math.round(totalHours(route) * 10) / 10,
    // totalCarbs also credits the meal still digesting at the start.
    carbsG: Math.round(s.izoCarbs + s.gelCarbs + s.foodCarbs),
    fluidL: s.fluidPlanned / 1000,
    startL: gear.reduce((ml, v) => ml + v.vol, 0) / 1000,
    bottles: gear.length,
    stops: p.demo.shops.length,
  };
}
