import { create } from 'zustand';
import { track } from '../conversions';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  DEFAULT_AUTOPLAN_OPTIONS,
  type AutoplanOptions,
} from '../components/autoplan/autoplanOptions';
import { ONBOARDING_VERSION, type OnboardingHint } from '../components/onboarding/onboardingFlow';
import { autoplan } from '../domain/autoplan';
import type { AutoplanResult, FoodSelectionEntry, StopRules } from '../domain/autoplan/types';
import {
  bestGapSpan,
  clampFillToDistance,
  clampFoodToDistance,
  clampShopToDistance,
  gaps,
  moveListItem,
  nextShopAt,
  scalePlan,
} from '../domain/dragMath';
import { startFillOf } from '../domain/combinedRefill';
import { clampWeightKg, dist, presetTagFor, SPORT_DEFAULT_SPEED, totalHours } from '../domain/fuel';
import { loadGpxFile } from '../domain/gpx';
import type { SettingsExportData } from '../domain/settingsExport';
import { TOUR_DEMO, type TourDemo } from '../domain/tourDemo';
import { LANGS, t, type Lang } from '../i18n/strings';
import { createDebouncedLocalStorage } from './persistStorage';
import {
  DEFAULT_MIX,
  type CitricSource,
  type FoodItem,
  type FoodLibEntry,
  type Intensity,
  type Mode,
  type MixSettings,
  type RatioPreset,
  type RouteInput,
  type Vessel,
  type Fill,
  type PlanState,
  type ShopStop,
  type Sport,
  type XUnit,
} from '../domain/types';

/** The language of the page's own `<html lang>`, when it is one of ours (see `merge` below). */
function pageLang(): Lang | undefined {
  const attrLang = typeof document !== 'undefined' ? document.documentElement.lang : '';
  return LANGS.includes(attrLang as Lang) ? (attrLang as Lang) : undefined;
}

function defaultLang(): Lang {
  const browserLang = typeof navigator !== 'undefined' ? navigator.language.toLowerCase() : '';
  // Add a `case` here, not a new branch, when a language ships — `default` (English) covers
  // every browser locale that isn't one of ours yet.
  switch (browserLang.slice(0, 2)) {
    case 'pl':
      return 'pl';
    case 'de':
      return 'de';
    case 'es':
      return 'es';
    case 'it':
      return 'it';
    default:
      return 'en';
  }
}

export const DESKTOP_BREAKPOINT = 770;

// Read synchronously at store-creation time rather than defaulting to 'desktop' and
// correcting via a useEffect: an effect only runs after the first paint, so on a narrow
// viewport that would commit and briefly paint the desktop tree (and its degenerate-route
// math) before self-correcting to mobile.
function defaultAutoView(): 'desktop' | 'mobile' {
  return typeof window !== 'undefined' && window.innerWidth < DESKTOP_BREAKPOINT
    ? 'mobile'
    : 'desktop';
}

function defaultAutoTheme(): 'light' | 'dark' {
  return typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

// A route edit (a different distance, fewer hours, another sport, switching mode, a fresh GPX
// track...) moves the plan's distance domain under the fills/foods/shops placed on it. Every
// such edit goes through here, which rescales them proportionally so each keeps its place
// *along the effort* — see `scalePlan` for why proportional rather than clamped.
function withRoute(
  s: { route: RouteInput; fills: Fill[]; foods: FoodItem[]; shops: ShopStop[] },
  route: RouteInput,
) {
  return { route, ...scalePlan(dist(s.route), dist(route), s.fills, s.foods, s.shops) };
}

// Imported backups carry no previous domain to scale from — their positions are already
// expressed in their own route's km. Clamp instead, purely defensively, in case the file
// predates a since-changed placement rule and holds something off the end of its own route.
function reconcileToRoute(route: RouteInput, fills: Fill[], foods: FoodItem[], shops: ShopStop[]) {
  const distanceKm = dist(route);
  return {
    fills: fills.map((f) => clampFillToDistance(f, distanceKm)),
    foods: foods.map((f) => clampFoodToDistance(f, distanceKm)),
    shops: shops.map((sh) => clampShopToDistance(sh, distanceKm)),
  };
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

// Minutes are intentionally left unclamped while typing (80 in the minutes field is a
// valid way to enter "1h 20m" mid-edit) — this rolls any minutes overflow/underflow into
// hours once the field is committed, so the fields end up showing the normalized split
// instead of leaving e.g. "80" sitting in the minutes box.
function normalizeHoursMinutes(route: RouteInput): RouteInput {
  if (route.mode !== 'time') return route;
  const totalMinutes = Math.max(0, Math.round(route.hours) * 60 + Math.round(route.minutes));
  return { ...route, hours: Math.floor(totalMinutes / 60), minutes: totalMinutes % 60 };
}

export type ViewMode = 'auto' | 'desktop' | 'mobile';
export type ThemeMode = 'light' | 'dark' | 'auto';
export type YMode = 'rate' | 'fluid';
export type PanelId = 'settings' | 'mix' | 'gear' | 'food' | 'share' | null;
export type MobileTab = 'plan' | 'gear' | 'mix' | 'food' | 'me';

interface UiState {
  lang: Lang;
  viewMode: ViewMode;
  autoView: 'desktop' | 'mobile';
  themeMode: ThemeMode;
  autoTheme: 'light' | 'dark';
  panel: PanelId;
  xUnit: XUnit;
  yMode: YMode;
  selKey: string | null;
  hoverKey: string | null;
  dragKey: string | null;
  timelineOpen: boolean;
  tab: MobileTab;
  tourStep: number | null;
  tourDemoFid: number | null;
  /** Slug of the distance page (`/planner/100km/`) whose sample plan was last loaded, or `null`.
   *  Stays after "Restore my plan" or "Keep", so a reload of that page does not load the sample
   *  over the plan the rider chose; only the tour's own sample or another page's clears it. */
  samplePreset: string | null;
  /** FAQ entry mode is scoped to the current document. */
  directRide: boolean;
  beforeRideMode?: YMode;
  /** The distance page's welcome modal. Opened by App when the URL is a distance page. */
  distanceIntro: boolean;
  /** The newest first-run flow (see `ONBOARDING_VERSION`) this rider has been through. */
  onboardingVersion: number;
  /** The first-run hint on screen, or `null` once the sequence is over or was closed. */
  onboardingHint: OnboardingHint | null;
  setupOpen: boolean;
  scrubX: number | null;
  gpxPeek: boolean;
  mixSheet: boolean;
  routeSheet: boolean;
  shopSheet: { editId: number | null } | null;
  chartHelp: boolean;
  /** Whether the share link carries the rider's body weight. Off by default — weight feeds
   *  the demand calculation and is personal — but once ticked it stays ticked, so someone who
   *  shares plans with a training partner is not re-asked every time. */
  shareIncludeWeight: boolean;
}

interface AppState {
  route: RouteInput;
  mix: MixSettings;
  gear: Vessel[];
  fills: Fill[];
  foods: FoodItem[];
  shops: ShopStop[];
  foodLib: FoodLibEntry[];
  // Fill ids the rider has picked to prepare together as one batch (see
  // RecipesSection / MobileMixSheet) — any fill of any vessel, not just each
  // vessel's start fill. Unrelated to shop stops.
  combinedFillIds: number[];
  /** The rider's own plan while the tour's sample stands in for it — what "Restore my plan"
   *  brings back. Saved like the rest of the document (a reload must not turn the sample into
   *  the rider's plan for good) and part of undo/redo, so the sample bar follows both. */
  preTourDoc: PlanDoc | null;
  ui: UiState;
  nextGid: number;
  nextFid: number;
  nextFoodId: number;
  nextFoodKey: number;
  nextShopId: number;

  setMode: (mode: Mode) => void;
  setSport: (sport: Sport) => void;
  setDistance: (n: number) => void;
  setSpeed: (n: number) => void;
  setHours: (n: number) => void;
  setMinutes: (n: number) => void;
  reconcilePlan: () => void;
  setWeight: (n: number) => void;
  setPreMealCarbs: (n: number) => void;
  setPreMealMinutes: (n: number) => void;
  setIntensity: (i: Intensity) => void;
  setTemp: (n: number) => void;
  toggleGpx: () => void;
  loadGpxFromFile: (file: File) => Promise<void>;

  getSettingsExportData: () => SettingsExportData;
  importSettings: (data: SettingsExportData) => void;

  setLang: (lang: Lang) => void;
  setViewMode: (mode: ViewMode) => void;
  setAutoView: (view: 'desktop' | 'mobile') => void;
  setThemeMode: (mode: ThemeMode) => void;
  setAutoTheme: (theme: 'light' | 'dark') => void;
  openPanel: (panel: PanelId) => void;
  closePanel: () => void;
  setShareIncludeWeight: (v: boolean) => void;
  setXUnit: (u: XUnit) => void;
  setYMode: (m: YMode) => void;
  toggleTimelineOpen: () => void;
  setTab: (tab: MobileTab) => void;
  setScrubX: (x: number | null) => void;
  toggleGpxPeek: () => void;
  openMixSheet: () => void;
  closeMixSheet: () => void;
  openChartHelp: () => void;
  closeChartHelp: () => void;
  openRouteSheet: () => void;
  closeRouteSheet: () => void;
  openShopSheet: (editId: number | null) => void;
  closeShopSheet: () => void;
  startTour: () => void;
  closeTour: () => void;
  setTourStep: (n: number) => void;
  loadTourDemoData: () => void;
  loadSamplePlan: (demo: TourDemo, presetSlug: string | null, directRide?: boolean) => void;
  restorePreTourPlan: () => void;
  dismissSample: () => void;

  openDistanceIntro: () => void;
  closeDistanceIntro: () => void;
  openSetup: () => void;
  /** Closes "Set me up" without changing anything — Skip, ×, or after `applySetup`. */
  closeSetup: () => void;
  applySetup: (setup: SetupInput) => void;
  setOnboardingHint: (hint: OnboardingHint | null) => void;

  setHoverKey: (key: string | null) => void;
  setDragKey: (key: string | null) => void;
  setSelKey: (key: string | null) => void;

  updateFill: (fid: number, patch: Partial<Fill>) => void;
  removeFill: (fid: number) => void;
  addFillInGap: (gid: string) => void;
  setFillContent: (fid: number, content: Fill['content']) => void;

  updateFood: (id: number, patch: Partial<FoodItem>) => void;
  removeFood: (id: number) => void;
  addFoodFromLibrary: (key: string) => void;

  addShop: () => void;
  updateShop: (id: number, patch: Partial<ShopStop>) => void;
  removeShop: (id: number) => void;

  toggleCombinedFill: (fid: number) => void;
  clearCombinedFills: () => void;

  setRatio: (n: number, preset: RatioPreset) => void;
  setGelRatio: (n: number, preset: RatioPreset) => void;
  setConc: (n: number) => void;
  setSalt: (n: number) => void;
  setCitric: (n: number) => void;
  setCitricSource: (source: CitricSource) => void;
  setGelConc: (n: number) => void;
  setGelSalt: (n: number) => void;
  setGelCitric: (n: number) => void;
  setGelCitricSource: (source: CitricSource) => void;
  resetMix: () => void;

  updateVessel: (gid: string, patch: Partial<Vessel>) => void;
  removeVessel: (gid: string) => void;
  addVessel: () => void;
  reorderVessel: (fromIndex: number, toIndex: number) => void;
  toggleVesselAllowed: (gid: string, content: Fill['content']) => void;
  setVesselGelParts: (gid: string, n: number) => void;

  updateFoodLibEntry: (key: string, patch: Partial<FoodLibEntry>) => void;
  removeFoodLibEntry: (key: string) => void;
  addFoodLibEntry: () => void;

  applyAutoplan: (
    selection: FoodSelectionEntry[],
    removePreviousAutoStops: boolean,
    options?: AutoplanOptions,
  ) => void;
  /** Applies a plan the caller already has — e.g. one `runAutoplan()` posted from the thinking
   *  modal's worker — without running `autoplan()` itself. `removePreviousAutoStops` defaults to
   *  true (a prior run's own stops are replaced), same as every `applyAutoplan` caller but its own
   *  false case; `applyAutoplan` is the version of this that also runs the engine and lets the
   *  rider additionally clear his own stops via `options.stopsMode`. */
  insertAutoplan: (
    result: AutoplanResult,
    options?: AutoplanOptions,
    removePreviousAutoStops?: boolean,
  ) => void;

  clearPlan: () => void;
}

/** The plan document: what undo/redo steps through and what "Restore my plan" brings back. */
export const PLAN_DOC_KEYS = [
  'route',
  'mix',
  'gear',
  'fills',
  'foods',
  'shops',
  'foodLib',
  'combinedFillIds',
] as const;
type PlanDocKey = (typeof PLAN_DOC_KEYS)[number];
const LIST_KEYS = ['gear', 'fills', 'foods', 'shops', 'foodLib', 'combinedFillIds'] as const;
export type PlanDoc = Pick<AppState, PlanDocKey>;

/**
 * What "Set me up" saves. A vessel whose `gid`, or a product whose `key`, starts with `new:` is
 * one the dialog added; the store gives it a real id.
 */
export interface SetupInput {
  weight: number;
  gear: Vessel[];
  foodLib: FoodLibEntry[];
}

export const SETUP_NEW_PREFIX = 'new:';

const defaultRoute: RouteInput = {
  sport: 'cycling',
  mode: 'route',
  distance: 0,
  speed: 0,
  hours: 0,
  minutes: 0,
  weight: 78,
  preMealCarbs: 50,
  preMealMinutes: 45,
  intensity: 'mid',
  temp: 24,
  useGpx: true,
  gpxTrack: null,
  gpxName: null,
  gpxError: null,
};

const defaultMix: MixSettings = DEFAULT_MIX;

const defaultGear: Vessel[] = [
  { gid: 'g1', name: 'Bidon', vol: 650, allowed: ['water', 'izo'], gelParts: 4 },
  { gid: 'g2', name: 'Flask', vol: 250, allowed: ['izo', 'water', 'gel'], gelParts: 4 },
];

const defaultFills: Fill[] = [];

const defaultFoods: FoodItem[] = [];

const defaultShops: ShopStop[] = [];

const defaultCombinedFillIds: number[] = [];

/**
 * Cola is bought on the way, so it is a stop by default. `needsStop` only arrived with autoplan v3,
 * so a food library saved or exported before that has cola without the flag. The toggle always
 * writes `true` or `false`, so a missing flag means nobody has set it: give cola its default then,
 * and leave a cola the rider switched off alone.
 */
export function withColaAtStop(foodLib: FoodLibEntry[]): FoodLibEntry[] {
  return foodLib.map((e) =>
    e.key === 'cola' && e.needsStop === undefined ? { ...e, needsStop: true } : e,
  );
}

/** A name the rider typed is theirs in every language, so a rename replaces all the translations. */
export function foodNameInAllLangs(name: string): Record<Lang, string> {
  return Object.fromEntries(LANGS.map((lang) => [lang, name])) as Record<Lang, string>;
}

export const DEFAULT_FOOD_LIB: FoodLibEntry[] = [
  {
    key: 'gel',
    pl: 'Żel energetyczny',
    en: 'Energy gel',
    de: 'Energiegel',
    es: 'Gel energético',
    it: 'Gel energetico',
    carbs: 22,
  },
  {
    key: 'chew',
    pl: 'Żelki',
    en: 'Chews',
    de: 'Kaubonbons',
    es: 'Gominolas',
    it: 'Caramelle gommose',
    carbs: 30,
    cont: true,
    span: 18,
  },
  {
    key: 'cola',
    pl: 'Cola',
    en: 'Cola',
    de: 'Cola',
    es: 'Cola',
    it: 'Cola',
    carbs: 35,
    ml: 330,
    needsStop: true,
  },
  {
    key: 'banana',
    pl: 'Banan',
    en: 'Banana',
    de: 'Banane',
    es: 'Plátano',
    it: 'Banana',
    carbs: 23,
  },
  {
    key: 'ricecake',
    pl: 'Rice cake',
    en: 'Rice cake',
    de: 'Rice Cake',
    es: 'Rice cake',
    it: 'Rice Cake',
    carbs: 30,
  },
];

/**
 * The plain data `autoplan()` — and the thinking modal's worker, which is why this is a plain
 * function and not a store action — actually needs: `route`, `mix`, `gear` (narrowed by
 * `options.carriedVesselGids`, see `applyAutoplan` below), `fills`, `foods`, `foodLib`. Nothing
 * else in the store crosses the worker boundary, and nothing here does either, which is what lets
 * the result pass through `structuredClone()` (a store object's actions/`ui`/id counters would
 * throw `DataCloneError`).
 */
export function autoplanInput(
  s: PlanState & { shops: ShopStop[] },
  options: AutoplanOptions,
): PlanState {
  const carried = options.carriedVesselGids;
  const gear = carried ? s.gear.filter((g) => carried.includes(g.gid)) : s.gear;
  return { route: s.route, mix: s.mix, gear, fills: s.fills, foods: s.foods, foodLib: s.foodLib };
}

/**
 * What the engine may do about stops, from `options.stopsMode` — R46/R47. The stops it is told
 * about are exactly the ones `insertAutoplan` will keep: none under "Od nowa", and otherwise every
 * stop but a previous run's own (unless `removePreviousAutoStops` is false and those stay too).
 * Plain data, for the same worker-boundary reason as `autoplanInput`.
 */
export function autoplanStopRules(
  s: { shops: ShopStop[] },
  options: AutoplanOptions,
  removePreviousAutoStops = true,
): StopRules {
  if (options.stopsMode === 'clear') return { riderStops: [], newStops: true };
  const kept = removePreviousAutoStops ? s.shops.filter((sh) => !sh.autoCreated) : s.shops;
  return { riderStops: kept.map((sh) => sh.at), newStops: options.stopsMode === 'keepAndAdd' };
}

function planDocOf(s: PlanDoc): PlanDoc {
  const doc = {} as Record<PlanDocKey, unknown>;
  for (const k of PLAN_DOC_KEYS) doc[k] = s[k];
  return doc as PlanDoc;
}

/** Closing the setup for the first time is what starts the hints; reopening it later does not. */
function finishSetup(ui: UiState): UiState {
  if (ui.onboardingVersion >= ONBOARDING_VERSION) return { ...ui, setupOpen: false };
  return { ...ui, setupOpen: false, onboardingVersion: ONBOARDING_VERSION, onboardingHint: 1 };
}

// A worker can replace a demo while Restore is still available. Count that result
// only if the rider keeps it. IDs survive edits, but undoing to the original
// demo or deleting every generated item leaves no matching ID.
const demoResults = new WeakMap<PlanDoc, { fills: Set<number>; foods: Set<number> }>();

// Do not persist or send the snapshot. Count only edits made since this opening.
const rideBaselines = new WeakMap<PlanDoc, string>();
function rideSignature({ route, fills, foods, gear, shops, mix }: PlanDoc) {
  return JSON.stringify([route, fills, foods, gear, shops.map(({ at }) => at), mix]);
}

// The introductory two-bottle example has exactly one shared refill boundary.
// Once the rider has split a leg, changed the itinerary or generated another
// plan, a stop is just a marker again.
export function linkedRideStop(s: AppState): ShopStop | undefined {
  if (
    !s.ui.directRide ||
    !s.preTourDoc ||
    demoResults.has(s.preTourDoc) ||
    s.ui.samplePreset !== '100km' ||
    s.route.mode !== 'route' ||
    s.route.distance !== 100 ||
    s.shops.length !== 1 ||
    s.gear.length !== 2 ||
    s.fills.length !== 4
  )
    return;
  const stop = s.shops[0];
  if (
    stop.autoCreated ||
    !s.gear.every(
      ({ gid }) =>
        s.fills.some((f) => f.gid === gid && f.from === 0 && f.to === stop.at && !f.pos) &&
        s.fills.some((f) => f.gid === gid && f.from === stop.at && f.to === 100 && !f.pos),
    )
  )
    return;
  return stop;
}

function keepDemoResult(s: AppState, fills: Fill[]) {
  const result = s.preTourDoc && demoResults.get(s.preTourDoc);
  if (!result || totalHours(s.route) <= 0) return;
  if (fills.some((f) => result.fills.has(f.fid)) || s.foods.some((f) => result.foods.has(f.id))) {
    track('first_autoplan');
  }
}

// Only explicit additions qualify. Loading, restoring, keeping or rescaling a
// sample (and importing a shared plan) must never look like creating a plan.
function recordPlan(s: AppState, event: 'first_manual_plan' | 'first_autoplan') {
  if (s.ui.tourStep !== null || totalHours(s.route) <= 0) return;
  track('customize_start');
  if (s.preTourDoc) return;
  if (event === 'first_manual_plan' && (s.fills.length || s.foods.length)) return;
  track(event);
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      route: defaultRoute,
      mix: defaultMix,
      gear: defaultGear,
      fills: defaultFills,
      foods: defaultFoods,
      shops: defaultShops,
      foodLib: DEFAULT_FOOD_LIB,
      combinedFillIds: defaultCombinedFillIds,
      preTourDoc: null,
      ui: {
        // `merge` applies the page's language too, but never runs on a save that cannot be parsed.
        lang: pageLang() ?? defaultLang(),
        viewMode: 'auto',
        autoView: defaultAutoView(),
        themeMode: 'auto',
        autoTheme: defaultAutoTheme(),
        panel: null,
        xUnit: 'km',
        yMode: 'rate',
        selKey: null,
        hoverKey: null,
        dragKey: null,
        timelineOpen: false,
        tab: 'plan',
        tourStep: null,
        tourDemoFid: null,
        samplePreset: null,
        directRide: false,
        distanceIntro: false,
        onboardingVersion: 0,
        onboardingHint: null,
        setupOpen: false,
        scrubX: null,
        gpxPeek: false,
        mixSheet: false,
        routeSheet: false,
        shopSheet: null,
        chartHelp: false,
        shareIncludeWeight: false,
      },
      nextGid: 3,
      nextFid: 1,
      nextFoodId: 101,
      nextFoodKey: 1,
      nextShopId: 1,

      setMode: (mode) => set((s) => withRoute(s, { ...s.route, mode })),
      setSport: (sport) =>
        set((s) =>
          s.route.sport === sport
            ? {}
            : withRoute(s, { ...s.route, sport, speed: SPORT_DEFAULT_SPEED[sport] }),
        ),
      // Distance/hours/minutes are edited through free-typing number fields, which commit a
      // value on every keystroke (for live chart feedback), so these rescale against transient
      // in-progress digits too — e.g. typing "50" over "90" passes through "5". That is safe
      // precisely because scaling composes: 90→5→50 lands exactly where 90→50 does.
      // A GPX can be longer than the 2000 km one can type: editing it must not cut it to 2000.
      setDistance: (n) => {
        track('customize_start');
        set((s) =>
          withRoute(s, { ...s.route, distance: clamp(n, 0, Math.max(2000, s.route.distance)) }),
        );
      },
      setSpeed: (n) => {
        track('customize_start');
        set((s) => ({ route: { ...s.route, speed: clamp(n, 0, 100) } }));
      },
      setHours: (n) => {
        track('customize_start');
        set((s) => withRoute(s, { ...s.route, hours: clamp(n, 0, 999) }));
      },
      // Deliberately unclamped — see normalizeHoursMinutes, applied on commit via reconcilePlan.
      setMinutes: (n) => {
        track('customize_start');
        set((s) => withRoute(s, { ...s.route, minutes: n }));
      },
      reconcilePlan: () => set((s) => withRoute(s, normalizeHoursMinutes(s.route))),
      setWeight: (n) => set((s) => ({ route: { ...s.route, weight: clampWeightKg(n) } })),
      setPreMealCarbs: (n) =>
        set((s) => ({ route: { ...s.route, preMealCarbs: clamp(n, 0, 500) } })),
      setPreMealMinutes: (n) =>
        set((s) => ({ route: { ...s.route, preMealMinutes: clamp(n, 0, 1440) } })),
      setIntensity: (i) => set((s) => withRoute(s, { ...s.route, intensity: i })),
      setTemp: (n) => set((s) => ({ route: { ...s.route, temp: n } })),
      toggleGpx: () => set((s) => ({ route: { ...s.route, useGpx: !s.route.useGpx } })),
      loadGpxFromFile: async (file) => {
        try {
          const { track: gpx, distanceKm, fileName } = await loadGpxFile(file);
          track('customize_start');
          set((s) =>
            withRoute(s, {
              ...s.route,
              gpxTrack: gpx,
              gpxName: fileName,
              gpxError: null,
              useGpx: true,
              distance: distanceKm,
            }),
          );
        } catch {
          set((s) => ({ route: { ...s.route, gpxError: 'gpxBad' } }));
        }
      },

      // Snapshot of everything a settings backup should cover: gear/products/
      // profile plus the current plan (route, fills, foods, shops) and the
      // durable UI prefs (lang, view mode, chart units/mode). Deliberately
      // excludes transient UI (open panels/sheets, hover/drag/selection, tour
      // progress) — see SettingsExportData in domain/settingsExport.ts.
      getSettingsExportData: () => {
        const s = get();
        return {
          route: s.route,
          mix: s.mix,
          gear: s.gear,
          fills: s.fills,
          foods: s.foods,
          shops: s.shops,
          foodLib: s.foodLib,
          ui: {
            lang: s.ui.lang,
            viewMode: s.ui.viewMode,
            themeMode: s.ui.themeMode,
            xUnit: s.ui.xUnit,
            yMode: s.ui.yMode,
          },
          nextGid: s.nextGid,
          nextFid: s.nextFid,
          nextFoodId: s.nextFoodId,
          nextFoodKey: s.nextFoodKey,
          nextShopId: s.nextShopId,
        };
      },
      // Wholesale-replaces settings/plan with an imported backup. Reconciles
      // fills/foods/shops against the imported route's distance the same way
      // any other route edit does, in case the file predates a since-changed
      // clamping rule. Closes any open panel/sheet and clears selection/hover/
      // drag state, since those may reference ids that no longer exist.
      importSettings: (data) =>
        set((s) => {
          const reconciled = reconcileToRoute(data.route, data.fills, data.foods, data.shops);
          return {
            route: data.route,
            mix: data.mix,
            gear: data.gear,
            ...reconciled,
            foodLib: withColaAtStop(data.foodLib),
            nextGid: data.nextGid,
            nextFid: data.nextFid,
            nextFoodId: data.nextFoodId,
            nextFoodKey: data.nextFoodKey,
            nextShopId: data.nextShopId,
            ui: {
              ...s.ui,
              lang: data.ui.lang,
              viewMode: data.ui.viewMode,
              themeMode: data.ui.themeMode,
              xUnit: data.ui.xUnit,
              yMode: data.ui.yMode,
              panel: null,
              selKey: null,
              hoverKey: null,
              dragKey: null,
              mixSheet: false,
              routeSheet: false,
              shopSheet: null,
              chartHelp: false,
              tourStep: null,
              tourDemoFid: null,
              samplePreset: null,
              beforeRideMode: undefined,
            },
            preTourDoc: null,
          };
        }),

      setLang: (lang) => set((s) => ({ ui: { ...s.ui, lang } })),
      setViewMode: (viewMode) => set((s) => ({ ui: { ...s.ui, viewMode } })),
      setAutoView: (autoView) => set((s) => ({ ui: { ...s.ui, autoView } })),
      setThemeMode: (themeMode) => set((s) => ({ ui: { ...s.ui, themeMode } })),
      setAutoTheme: (autoTheme) => set((s) => ({ ui: { ...s.ui, autoTheme } })),
      openPanel: (panel) => set((s) => ({ ui: { ...s.ui, panel } })),
      closePanel: () => set((s) => ({ ui: { ...s.ui, panel: null } })),
      setShareIncludeWeight: (shareIncludeWeight) =>
        set((s) => ({ ui: { ...s.ui, shareIncludeWeight } })),
      setXUnit: (xUnit) => set((s) => ({ ui: { ...s.ui, xUnit } })),
      setYMode: (yMode) => set((s) => ({ ui: { ...s.ui, yMode } })),
      toggleTimelineOpen: () => set((s) => ({ ui: { ...s.ui, timelineOpen: !s.ui.timelineOpen } })),
      setTab: (tab) => set((s) => ({ ui: { ...s.ui, tab, selKey: null } })),
      setScrubX: (scrubX) => set((s) => ({ ui: { ...s.ui, scrubX } })),
      toggleGpxPeek: () => set((s) => ({ ui: { ...s.ui, gpxPeek: !s.ui.gpxPeek } })),
      openMixSheet: () => set((s) => ({ ui: { ...s.ui, mixSheet: true } })),
      closeMixSheet: () => set((s) => ({ ui: { ...s.ui, mixSheet: false } })),
      openChartHelp: () => set((s) => ({ ui: { ...s.ui, chartHelp: true } })),
      closeChartHelp: () => set((s) => ({ ui: { ...s.ui, chartHelp: false } })),
      openRouteSheet: () => set((s) => ({ ui: { ...s.ui, routeSheet: true } })),
      closeRouteSheet: () => set((s) => ({ ui: { ...s.ui, routeSheet: false } })),
      openShopSheet: (editId) => set((s) => ({ ui: { ...s.ui, shopSheet: { editId } } })),
      closeShopSheet: () => set((s) => ({ ui: { ...s.ui, shopSheet: null } })),
      startTour: () =>
        set((s) => ({
          ui: { ...s.ui, tab: 'plan', tourStep: 0, tourDemoFid: null, setupOpen: false },
        })),
      closeTour: () => set((s) => ({ ui: { ...s.ui, tourStep: null } })),
      setTourStep: (n) => set((s) => ({ ui: { ...s.ui, tourStep: Math.max(0, n) } })),
      // Replaces the whole plan document with TOUR_DEMO, ids remapped onto this store's counters.
      // The rider's own document is kept aside the first time, so "Restore my plan" can bring it
      // back however much the sample was played with — and a replay while the sample is still up
      // keeps that first copy rather than saving the sample over it.
      loadTourDemoData: () => get().loadSamplePlan(TOUR_DEMO, null),
      // `presetSlug` is the distance page the sample belongs to, or null for the tour's own. A page's
      // sample replaces whatever sample is up (the first saved copy of the rider's plan survives)
      // but not itself, so a reload keeps their edits to it. The tour on a page's sample stays on
      // that plan and only points at its iso fill, instead of swapping it for the 90 km one.
      loadSamplePlan: (demo, presetSlug, directRide = false) => {
        if (directRide) track('sample_open');
        set((s) => {
          if (presetSlug === null && s.preTourDoc !== null && s.ui.samplePreset !== null) {
            const iso = s.fills.find((f) => f.content === 'izo');
            return { ui: { ...s.ui, tourDemoFid: iso?.fid ?? null } };
          }
          if (
            presetSlug === null
              ? s.ui.tourDemoFid !== null
              : s.ui.samplePreset === presetSlug && (!directRide || s.preTourDoc !== null)
          ) {
            return directRide
              ? {
                  ui: {
                    ...s.ui,
                    directRide: true,
                    beforeRideMode: s.ui.beforeRideMode ?? s.ui.yMode,
                    yMode: 'fluid',
                  },
                }
              : {};
          }
          const gids = new Map(demo.gear.map((v, i) => [v.gid, 'g' + (s.nextGid + i)]));
          const gidOf = (gid: string) => gids.get(gid) ?? gid;
          const fills = demo.fills.map((f) => ({
            ...f,
            fid: s.nextFid + f.fid,
            gid: gidOf(f.gid),
          }));
          const lib = new Map(DEFAULT_FOOD_LIB.map((e) => [e.key, e]));
          const foods = demo.foods.map((f) => {
            const entry = lib.get(f.key);
            return { ...f, id: s.nextFoodId + f.id, name: entry ? entry[s.ui.lang] : f.name };
          });
          const stopName = t(s.ui.lang).shopDefaultName;
          const shops = demo.shops.map((sh, i) => ({
            id: s.nextShopId + i,
            at: sh.at,
            name: stopName,
          }));
          return {
            route: demo.route,
            mix: demo.mix,
            gear: demo.gear.map((v) => ({ ...v, gid: gidOf(v.gid) })),
            fills,
            foods,
            shops,
            combinedFillIds: [],
            preTourDoc: s.preTourDoc ?? planDocOf(s),
            nextGid: s.nextGid + demo.gear.length,
            nextFid: s.nextFid + fills.length,
            nextFoodId: s.nextFoodId + foods.length,
            nextShopId: s.nextShopId + shops.length,
            ui: {
              ...s.ui,
              tourDemoFid: fills[demo.targetFill].fid,
              samplePreset: presetSlug,
              directRide,
              beforeRideMode: directRide
                ? (s.ui.beforeRideMode ?? s.ui.yMode)
                : s.ui.beforeRideMode,
              yMode: directRide ? 'fluid' : s.ui.yMode,
              selKey: null,
              hoverKey: null,
              dragKey: null,
            },
          };
        });
        const state = get();
        if (directRide && state.preTourDoc)
          rideBaselines.set(state.preTourDoc, rideSignature(state));
      },
      restorePreTourPlan: () =>
        set((s) => {
          const doc = s.preTourDoc;
          const ui = {
            ...s.ui,
            yMode: s.ui.beforeRideMode ?? s.ui.yMode,
            beforeRideMode: undefined,
            tourDemoFid: null,
            selKey: null,
            hoverKey: null,
            dragKey: null,
          };
          return doc ? { ...doc, preTourDoc: null, ui } : { ui };
        }),
      dismissSample: () =>
        set((s) => {
          const before = s.preTourDoc && rideBaselines.get(s.preTourDoc);
          if (
            s.ui.directRide &&
            before &&
            totalHours(s.route) > 0 &&
            (s.fills.length || s.foods.length) &&
            before !== rideSignature(s)
          )
            track('sample_kept_changed');
          keepDemoResult(s, s.fills);
          return {
            preTourDoc: null,
            ui: { ...s.ui, beforeRideMode: undefined, tourDemoFid: null },
          };
        }),

      openDistanceIntro: () => set((s) => ({ ui: { ...s.ui, distanceIntro: true } })),
      closeDistanceIntro: () => set((s) => ({ ui: { ...s.ui, distanceIntro: false } })),
      openSetup: () => set((s) => ({ ui: { ...s.ui, setupOpen: true, tourStep: null } })),
      closeSetup: () => set((s) => ({ ui: finishSetup(s.ui) })),
      // One write for the whole dialog, so it is one undo step. Vessels and products left out
      // are removed the way removeVessel/removeFoodLibEntry remove them: a vessel takes its
      // fills along, a product leaves what is already on the chart. Saving it also keeps the
      // tour's sample as the plan: "Restore my plan" would otherwise undo this setup too.
      applySetup: (setup) =>
        set((s) => {
          let nextGid = s.nextGid;
          let nextFoodKey = s.nextFoodKey;
          const gear = setup.gear.map((v) =>
            v.gid.startsWith(SETUP_NEW_PREFIX) ? { ...v, gid: 'g' + nextGid++ } : v,
          );
          const foodLib = setup.foodLib.map((e) =>
            e.key.startsWith(SETUP_NEW_PREFIX) ? { ...e, key: 'u' + nextFoodKey++ } : e,
          );
          const kept = new Set(gear.map((v) => v.gid));
          const fills = s.fills.filter((f) => kept.has(f.gid));
          const fids = new Set(fills.map((f) => f.fid));
          keepDemoResult(s, fills);
          return {
            route: { ...s.route, weight: clampWeightKg(setup.weight) },
            gear,
            fills,
            combinedFillIds: s.combinedFillIds.filter((fid) => fids.has(fid)),
            foodLib,
            nextGid,
            nextFoodKey,
            preTourDoc: null,
            ui: finishSetup({ ...s.ui, beforeRideMode: undefined }),
          };
        }),
      setOnboardingHint: (onboardingHint) => set((s) => ({ ui: { ...s.ui, onboardingHint } })),

      setHoverKey: (hoverKey) => set((s) => ({ ui: { ...s.ui, hoverKey } })),
      setDragKey: (dragKey) => set((s) => ({ ui: { ...s.ui, dragKey } })),
      setSelKey: (selKey) => set((s) => ({ ui: { ...s.ui, selKey } })),

      updateFill: (fid, patch) =>
        set((s) => ({ fills: s.fills.map((f) => (f.fid === fid ? { ...f, ...patch } : f)) })),
      removeFill: (fid) =>
        set((s) => ({
          fills: s.fills.filter((f) => f.fid !== fid),
          combinedFillIds: s.combinedFillIds.filter((f) => f !== fid),
          ui: { ...s.ui, hoverKey: null, selKey: null },
        })),
      addFillInGap: (gid) =>
        set((s) => {
          const vessel = s.gear.find((g) => g.gid === gid);
          if (!vessel) return {};
          const distanceKm = dist(s.route);
          const span = bestGapSpan(
            gaps(
              s.fills.filter((f) => f.gid === gid),
              distanceKm,
            ),
            distanceKm,
          );
          if (!span) return {};
          recordPlan(s, 'first_manual_plan');
          const allowed: Fill['content'][] = vessel.allowed?.length ? vessel.allowed : ['izo'];
          const content: Fill['content'] = allowed.includes('izo') ? 'izo' : allowed[0];
          return {
            fills: [...s.fills, { fid: s.nextFid, gid, content, from: span.from, to: span.to }],
            nextFid: s.nextFid + 1,
          };
        }),
      setFillContent: (fid, content) =>
        set((s) => ({ fills: s.fills.map((f) => (f.fid === fid ? { ...f, content } : f)) })),

      updateFood: (id, patch) =>
        set((s) => ({ foods: s.foods.map((f) => (f.id === id ? { ...f, ...patch } : f)) })),
      removeFood: (id) =>
        set((s) => ({
          foods: s.foods.filter((f) => f.id !== id),
          ui: { ...s.ui, hoverKey: null, selKey: null },
        })),
      addFoodFromLibrary: (key) =>
        set((s) => {
          const entry = s.foodLib.find((f) => f.key === key);
          if (!entry) return {};
          const distanceKm = dist(s.route);
          recordPlan(s, 'first_manual_plan');
          const start = Math.round(distanceKm * 0.5);
          const to = entry.cont ? Math.min(distanceKm, start + (entry.span || 18)) : start;
          const name = entry[s.ui.lang] || entry.en;
          return {
            foods: [
              ...s.foods,
              {
                id: s.nextFoodId,
                key: entry.key,
                name,
                carbs: entry.carbs,
                ml: entry.ml,
                cont: !!entry.cont,
                from: start,
                to,
              },
            ],
            nextFoodId: s.nextFoodId + 1,
          };
        }),

      addShop: () =>
        set((s) => {
          const distanceKm = dist(s.route);
          const at = nextShopAt(s.shops, distanceKm);
          return {
            shops: [...s.shops, { id: s.nextShopId, at, name: t(s.ui.lang).shopDefaultName }],
            nextShopId: s.nextShopId + 1,
          };
        }),
      // Editing a suggested stop adopts it. Autoplan guesses a kilometre; the moment the rider
      // drags it onto the place he knows is there, or gives it a name, the guess has become his
      // own note about the route — and the cleanup that clears a previous run's suggested stops
      // must not take it.
      updateShop: (id, patch) =>
        set((s) => {
          const shops = s.shops.map((x) =>
            x.id === id ? { ...x, ...patch, autoCreated: false } : x,
          );
          const { at } = patch;
          const linked = linkedRideStop(s);
          if (!linked || linked.id !== id || at === undefined || at === linked.at) return { shops };
          if (!(at > 0 && at < 100)) return {};
          return {
            shops,
            fills: s.fills.map((f) => (f.from === 0 ? { ...f, to: at } : { ...f, from: at })),
          };
        }),
      removeShop: (id) =>
        set((s) => ({
          shops: s.shops.filter((x) => x.id !== id),
          ui: { ...s.ui, hoverKey: null, dragKey: null },
        })),

      toggleCombinedFill: (fid) =>
        set((s) => ({
          combinedFillIds: s.combinedFillIds.includes(fid)
            ? s.combinedFillIds.filter((f) => f !== fid)
            : [...s.combinedFillIds, fid],
        })),
      clearCombinedFills: () => set({ combinedFillIds: [] }),

      setRatio: (n, preset) =>
        set((s) => ({ mix: { ...s.mix, ratio: clamp(n, 0.2, 10), ratioPreset: preset } })),
      setGelRatio: (n, preset) =>
        set((s) => ({ mix: { ...s.mix, gelRatio: clamp(n, 0.2, 10), gelRatioPreset: preset } })),
      setConc: (n) => set((s) => ({ mix: { ...s.mix, conc: clamp(n, 0, 100) } })),
      setSalt: (n) => set((s) => ({ mix: { ...s.mix, salt: clamp(n, 0, 10) } })),
      setCitric: (n) => set((s) => ({ mix: { ...s.mix, citric: clamp(n, 0, 10) } })),
      setCitricSource: (source) => set((s) => ({ mix: { ...s.mix, citricSource: source } })),
      setGelConc: (n) => set((s) => ({ mix: { ...s.mix, gelConc: clamp(n, 0, 100) } })),
      setGelSalt: (n) => set((s) => ({ mix: { ...s.mix, gelSalt: clamp(n, 0, 10) } })),
      setGelCitric: (n) => set((s) => ({ mix: { ...s.mix, gelCitric: clamp(n, 0, 10) } })),
      setGelCitricSource: (source) => set((s) => ({ mix: { ...s.mix, gelCitricSource: source } })),
      resetMix: () => set({ mix: { ...defaultMix } }),

      updateVessel: (gid, patch) =>
        set((s) => ({ gear: s.gear.map((g) => (g.gid === gid ? { ...g, ...patch } : g)) })),
      removeVessel: (gid) =>
        set((s) => {
          const removedFids = new Set(s.fills.filter((f) => f.gid === gid).map((f) => f.fid));
          return {
            gear: s.gear.filter((g) => g.gid !== gid),
            fills: s.fills.filter((f) => f.gid !== gid),
            combinedFillIds: s.combinedFillIds.filter((fid) => !removedFids.has(fid)),
          };
        }),
      addVessel: () =>
        set((s) => ({
          gear: [
            ...s.gear,
            {
              gid: 'g' + s.nextGid,
              name: t(s.ui.lang).newVessel,
              vol: 500,
              allowed: ['water', 'izo'],
              gelParts: 4,
            },
          ],
          nextGid: s.nextGid + 1,
        })),
      reorderVessel: (fromIndex, toIndex) =>
        set((s) => ({ gear: moveListItem(s.gear, fromIndex, toIndex) })),
      toggleVesselAllowed: (gid, content) =>
        set((s) => {
          const willRemoveFills = !!s.gear.find((g) => g.gid === gid)?.allowed.includes(content);
          const removedFids = willRemoveFills
            ? new Set(
                s.fills.filter((f) => f.gid === gid && f.content === content).map((f) => f.fid),
              )
            : null;
          return {
            gear: s.gear.map((g) => {
              if (g.gid !== gid) return g;
              const cur = g.allowed || [];
              const on = cur.includes(content);
              const next = on ? cur.filter((v) => v !== content) : [...cur, content];
              return { ...g, allowed: next.length ? next : cur };
            }),
            fills: willRemoveFills
              ? s.fills.filter((f) => !(f.gid === gid && f.content === content))
              : s.fills,
            combinedFillIds: removedFids
              ? s.combinedFillIds.filter((fid) => !removedFids.has(fid))
              : s.combinedFillIds,
          };
        }),
      setVesselGelParts: (gid, n) =>
        set((s) => ({
          gear: s.gear.map((g) =>
            g.gid === gid ? { ...g, gelParts: Math.max(1, Math.min(12, n)) } : g,
          ),
          fills: s.fills.map((f) => (f.gid === gid ? { ...f, pos: undefined } : f)),
        })),

      updateFoodLibEntry: (key, patch) =>
        set((s) => {
          const foodLib = s.foodLib.map((f) => (f.key === key ? { ...f, ...patch } : f));
          // Existing chart items were seeded from the library's `cont` at creation time and
          // never re-read it afterward — without this, editing a product's shot/steady default
          // in Settings silently stops applying to instances already placed on the chart.
          if (patch.cont === undefined) return { foodLib };
          const cont = patch.cont;
          const distanceKm = dist(s.route);
          const span = foodLib.find((f) => f.key === key)?.span || 18;
          return {
            foodLib,
            foods: s.foods.map((f) =>
              f.key === key
                ? { ...f, cont, to: cont ? Math.min(distanceKm, f.from + span) : f.from }
                : f,
            ),
          };
        }),
      removeFoodLibEntry: (key) =>
        set((s) => ({ foodLib: s.foodLib.filter((f) => f.key !== key) })),
      addFoodLibEntry: () =>
        set((s) => {
          const name = t(s.ui.lang).newFood;
          return {
            foodLib: [
              ...s.foodLib,
              {
                key: 'u' + s.nextFoodKey,
                pl: name,
                en: name,
                de: name,
                es: name,
                it: name,
                carbs: 25,
              },
            ],
            nextFoodKey: s.nextFoodKey + 1,
          };
        }),

      // Runs the engine, then hands its result to insertAutoplan — the composition R2 settled on
      // so every existing test of this action keeps passing unchanged. `options` (see
      // autoplanOptions.ts) is what the pre-flight modal collects; `autoplanInput` is what applies
      // its carriedVesselGids side (narrowing the gear the engine gets to see), `insertAutoplan`
      // is what applies its stopsMode side (below).
      applyAutoplan: (selection, removePreviousAutoStops, options = DEFAULT_AUTOPLAN_OPTIONS) =>
        get().insertAutoplan(
          autoplan(
            autoplanInput(get(), options),
            selection,
            autoplanStopRules(get(), options, removePreviousAutoStops),
          ),
          options,
          removePreviousAutoStops,
        ),

      // Wholesale-replaces fills/foods with a plan already computed — by applyAutoplan just now,
      // or by the thinking modal's worker after several better ones arrived — rather than
      // merging, mirroring loadTourDemoData's replace-not-append precedent: a plan is meant to
      // stand in for the current one, not pile onto it. Shops are the exception: surviving stops
      // are preserved and only the run's own new stops are appended. When removePreviousAutoStops
      // is true (the default — every caller but applyAutoplan's own false case wants this), stops
      // this function itself created on a prior run (tagged autoCreated) are dropped first — a
      // rider-placed stop never has that tag, and an edited one loses it (see updateShop), so
      // neither is ever touched by this cleanup.
      insertAutoplan: (
        result,
        options = DEFAULT_AUTOPLAN_OPTIONS,
        removePreviousAutoStops = true,
      ) =>
        set((s) => {
          if (result.fills.length || result.foods.length) recordPlan(s, 'first_autoplan');
          const survivingShops = removePreviousAutoStops
            ? s.shops.filter((sh) => !sh.autoCreated)
            : s.shops;
          // "Od nowa" clears the rider's own stops too, not just autoplan's prior guesses —
          // that's the whole point of the option. The other two keep them; what sets them apart
          // is decided in the engine (`autoplanStopRules`), which under 'keepOnly' adds none.
          const shopsForRun = options.stopsMode === 'clear' ? [] : survivingShops;

          let fid = s.nextFid;
          const fills: Fill[] = result.fills.map((f) => ({ ...f, fid: fid++ }));

          let foodId = s.nextFoodId;
          const foods: FoodItem[] = result.foods.map((f) => {
            const entry = s.foodLib.find((e) => e.key === f.key);
            const name = entry ? entry[s.ui.lang] || entry.en : f.key;
            return { ...f, id: foodId++, name };
          });

          if (s.preTourDoc && s.ui.tourStep === null && (fills.length || foods.length)) {
            demoResults.set(s.preTourDoc, {
              fills: new Set(fills.map((f) => f.fid)),
              foods: new Set(foods.map((f) => f.id)),
            });
          }
          let shopId = s.nextShopId;
          const defaultShopName = t(s.ui.lang).shopDefaultName;
          const newShops: ShopStop[] = result.newStops.map((sh) => ({
            ...sh,
            id: shopId++,
            name: defaultShopName,
            autoCreated: true,
          }));

          return {
            fills,
            foods,
            shops: [...shopsForRun, ...newShops],
            // Everything that named a fill by id named one of the fills just replaced: the
            // rider's "prepare these together" batch, and whatever was hovered, dragged or
            // selected. Left behind they resolve to nothing — the Recipes block for the batch
            // would simply stop rendering — so they go with the plan they belonged to.
            combinedFillIds: [],
            // `tab` is the phone's: the button sits in the shared header, so a run started from
            // Gear or Mix would otherwise announce a finished plan on a screen showing none of it.
            ui: { ...s.ui, tab: 'plan', selKey: null, hoverKey: null, dragKey: null },
            nextFid: fid,
            nextFoodId: foodId,
            nextShopId: shopId,
          };
        }),

      // Empties the rider's plan (fills, foods, shops) while leaving his setup — route,
      // gear, mix, food library — untouched, unlike importSettings, which replaces those
      // too. combinedFillIds/selKey/hoverKey/dragKey are reset the same way importSettings
      // resets them for a fills replacement: each names an id this wipes out.
      // Id counters (nextFid/nextFoodId/nextShopId) are deliberately left untouched — every
      // other remove* action in this store (removeFill, removeFood, removeShop) never
      // recycles an id after deletion, so a fresh id after clearing keeps that same guarantee.
      clearPlan: () =>
        set((s) => ({
          fills: [],
          foods: [],
          shops: [],
          combinedFillIds: [],
          preTourDoc: null,
          ui: {
            ...s.ui,
            selKey: null,
            hoverKey: null,
            dragKey: null,
            tourDemoFid: null,
            samplePreset: null,
            beforeRideMode: undefined,
          },
        })),
    }),
    {
      name: 'carbfueling',
      version: 7,
      storage: createJSONStorage(() => createDebouncedLocalStorage(400)),
      // v1 -> v2: the combine-bottles feature moved from a per-vessel "start fill only"
      // checkbox (combineStartGids: vessel ids) to a per-fill one (combinedFillIds: fill
      // ids). Map each previously-selected vessel to its own start fill's id so an
      // existing selection survives the upgrade instead of silently vanishing.
      // v2 -> v3: ratioPreset/gelRatioPreset are new required MixSettings fields. Infer them
      // once from the persisted numeric ratio/gelRatio (same mapping as presetTagFor) so a
      // rider who already had Miód/Cukier selected doesn't silently lose that label after the
      // upgrade — going forward, the tag is only ever set by an explicit preset-button click.
      // v3 -> v4: the 1.5:1 ratio preset used to have no tag of its own and fell back to
      // 'custom' (see presetTagFor) — a rider who clicked the "1.5:1" button therefore got
      // 'custom' persisted. Now that 1.5 has its own 'ratio15' tag, re-derive the tag for
      // anyone sitting at exactly 1.5 so the segmented control still highlights their choice.
      // v4 -> v5: the chart's "sum" (cumulative) y-mode was removed — fall a rider who had it
      // selected back to "rate" instead of leaving a value the type no longer allows.
      // v5 -> v6: cola in a library saved before `needsStop` existed gets its default, a stop
      // (see withColaAtStop).
      // v6 -> v7: `tourSeen` became `onboardingVersion` — a number, so a later release can open
      // the first-run setup again for riders who have already been through it (Q10). Having seen
      // the tour counts as version 1.
      migrate: (persistedState, version) => {
        const s = persistedState as
          (Partial<AppState> & { combineStartGids?: string[] }) | undefined;
        if (!s) return s;
        if (version < 2) {
          const oldGids = Array.isArray(s.combineStartGids) ? s.combineStartGids : [];
          const fills = Array.isArray(s.fills) ? s.fills : [];
          s.combinedFillIds = oldGids
            .map((gid) => startFillOf(gid, fills)?.fid)
            .filter((fid): fid is number => fid != null);
          delete s.combineStartGids;
        }
        if (version < 3 && s.mix) {
          const mix = s.mix as Partial<MixSettings>;
          if (mix.ratioPreset == null && typeof mix.ratio === 'number') {
            mix.ratioPreset = presetTagFor(mix.ratio);
          }
          if (mix.gelRatioPreset == null && typeof mix.gelRatio === 'number') {
            mix.gelRatioPreset = presetTagFor(mix.gelRatio);
          }
        }
        if (version < 4 && s.mix) {
          const mix = s.mix as Partial<MixSettings>;
          if (mix.ratio === 1.5 && mix.ratioPreset === 'custom') {
            mix.ratioPreset = 'ratio15';
          }
          if (mix.gelRatio === 1.5 && mix.gelRatioPreset === 'custom') {
            mix.gelRatioPreset = 'ratio15';
          }
        }
        if (version < 5 && s.ui && (s.ui as { yMode?: string }).yMode === 'sum') {
          (s.ui as { yMode?: string }).yMode = 'rate';
        }
        if (version < 6 && Array.isArray(s.foodLib)) {
          s.foodLib = withColaAtStop(s.foodLib);
        }
        if (version < 7 && s.ui) {
          const ui = s.ui as Partial<UiState> & { tourSeen?: boolean };
          ui.onboardingVersion = ui.tourSeen ? 1 : 0;
          delete ui.tourSeen;
        }
        return s;
      },
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<AppState> | undefined;
        // The test suite runs with `environment: 'node'` (no DOM), so `document` is
        // undefined there — this guard mirrors defaultLang()'s own `typeof navigator`
        // check above rather than requiring every test file to stub a DOM.
        // The attribute is not ours alone: Chrome's "always translate this page" rewrites it to
        // the translation's language. Accepting it unchecked would put e.g. `fr` into ui.lang,
        // which nextLangPath() then pushes into the address bar as /fr/planner/ — a URL that
        // 404s on reload — and merge's result goes straight back to localStorage, so it sticks.
        const htmlLang = pageLang();
        // A damaged save must not leave a blank page on every visit, so a list that is not a list
        // falls back to the default.
        const lists = Object.fromEntries(
          LIST_KEYS.filter((k) => !Array.isArray(persisted?.[k])).map((k) => [k, currentState[k]]),
        );
        return {
          ...currentState,
          ...persisted,
          ...lists,
          route: { ...currentState.route, ...persisted?.route },
          // Deep-merge mix so fields added after a user's data was already persisted (e.g.
          // citricSource) fall back to the current default instead of coming back undefined.
          mix: { ...currentState.mix, ...persisted?.mix },
          // Same deep-merge reasoning for ui, plus: the calculator's two HTML entries
          // (en/planner/index.html, pl/planner/index.html) seed the language via a
          // static `<html lang>` attribute, read here. That HTML-seeded value always wins
          // over whatever language was previously persisted — otherwise a returning
          // visitor's stored preference would silently override a shared /pl/planner/
          // link, defeating the point of the URL carrying the language at all.
          ui: {
            ...currentState.ui,
            ...persisted?.ui,
            beforeRideMode: persisted?.preTourDoc ? persisted.ui?.beforeRideMode : undefined,
            // autoView is derived from the viewport, not a preference — restoring it
            // makes the first paint depend on whichever device last used the app, so a
            // phone opens the desktop layout until the resize effect corrects it.
            // currentState's value has just been computed by defaultAutoView().
            autoView: currentState.ui.autoView,
            // Same reasoning for the OS color-scheme preference.
            autoTheme: currentState.ui.autoTheme,
            // Where someone happened to be looking last time is not a setting either.
            // Following the landing's "open the calculator" into a settings panel or
            // the Me tab is never what that link promised, so both start from their
            // defaults: no panel open, and the plan.
            panel: currentState.ui.panel,
            tab: currentState.ui.tab,
            // The same argument, one step stronger, for everything that gates a full-screen
            // overlay. All of these are persisted too (there is no partialize), and the
            // debounced write flushes on pagehide — so backgrounding a phone with the Mix
            // sheet open stores `mixSheet: true`, and the next visit opens on that sheet
            // instead of the plan.
            //
            // The tour is one of them now that it only ever runs on request; its sample plan and
            // the rider's own plan (preTourDoc) are document state and survive, so the sample bar
            // still offers the restore. The setup needs no saving: App opens it again for as
            // long as it has not been finished.
            tourStep: currentState.ui.tourStep,
            tourDemoFid: currentState.ui.tourDemoFid,
            directRide: false,
            distanceIntro: currentState.ui.distanceIntro,
            setupOpen: currentState.ui.setupOpen,
            mixSheet: currentState.ui.mixSheet,
            routeSheet: currentState.ui.routeSheet,
            shopSheet: currentState.ui.shopSheet,
            chartHelp: currentState.ui.chartHelp,
            // In-flight pointer state, persisted for the same reason and just as meaningless
            // once the pointer is gone: a drag interrupted by backgrounding the phone brought
            // the bar back rendered mid-drag, with nothing to clear it until the next drag.
            dragKey: currentState.ui.dragKey,
            hoverKey: currentState.ui.hoverKey,
            selKey: currentState.ui.selKey,
            scrubX: currentState.ui.scrubX,
            ...(htmlLang ? { lang: htmlLang } : {}),
          },
        };
      },
    },
  ),
);

export function isDesktopView(viewMode: ViewMode, autoView: 'desktop' | 'mobile'): boolean {
  return viewMode === 'auto' ? autoView === 'desktop' : viewMode === 'desktop';
}

export function resolveTheme(themeMode: ThemeMode, autoTheme: 'light' | 'dark'): 'light' | 'dark' {
  return themeMode === 'auto' ? autoTheme : themeMode;
}

export function shouldConfirmViewModeChange(next: ViewMode, current: ViewMode): boolean {
  return next !== 'auto' && next !== current;
}
