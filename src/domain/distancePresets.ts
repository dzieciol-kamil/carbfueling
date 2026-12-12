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
import type { FoodItem, Vessel } from './types';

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
// Past about five hours two bidons cannot cover the sweat, so the long rides carry a third one.
const THIRD_BIDON: Vessel = { gid: 'd3', name: 'Bidon', vol: 500, allowed: ['water'], gelParts: 4 };

function build(
  unit: 'km' | 'mi',
  display: number,
  km: number,
  stops: number,
  gels: number,
  thirdBidon = false,
): DistancePreset {
  const bounds = Array.from({ length: stops + 2 }, (_, i) => Math.round((km * i) / (stops + 1)));
  const legs = bounds.slice(0, -1).map((from, i) => ({ from, to: bounds[i + 1] }));
  const gear = thirdBidon ? [...TOUR_DEMO.gear, THIRD_BIDON] : TOUR_DEMO.gear;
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
  build('km', 150, 150, 2, 3, true),
  build('km', 200, 200, 3, 4, true),
  build('mi', 50, 80, 1, 1),
  build('mi', 100, 161, 2, 5, true),
];

export function presetForPath(pathname: string): DistancePreset | null {
  const slug = pathname.match(/\/planner\/([a-z0-9]+)\/?$/)?.[1];
  return DISTANCE_PRESETS.find((p) => p.slug === slug) ?? null;
}

export function distanceTotals(p: DistancePreset): {
  hours: number;
  carbsG: number;
  fluidL: number;
  bottles: number;
  stops: number;
} {
  const { route, mix, gear, fills, foods } = p.demo;
  const s = planSummary({ route, mix, gear, fills, foods, foodLib: [] });
  return {
    hours: Math.round(totalHours(route) * 10) / 10,
    carbsG: Math.round(s.totalCarbs),
    fluidL: Math.round(s.fluidPlanned / 100) / 10,
    bottles: gear.length,
    stops: p.demo.shops.length,
  };
}
