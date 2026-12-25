import type {
  CitricSource,
  Content,
  Fill,
  FoodItem,
  Intensity,
  MixSettings,
  PlanState,
  RatioPreset,
  RouteInput,
  Sport,
  Vessel,
  XUnit,
} from './types';

const FLUID_ABSORPTION_CAP_ML_H = 900;

/* A rider doesn't start a ride dehydrated, so a small deficit costs nothing — that idea used to
 * live here as `HYDRATION_BUFFER_ML_PER_KG = 15`, applied as an on/off gate: below weight × 15 ml
 * of sweat loss the fluid target was zeroed and hydration reported a flat 100%. Measured, that
 * turned 1h17 of riding (100%, green) into 1h18 (0%, red) on one minute of extra ride time.
 *
 * It is gone, not moved. The tolerance it was reaching for is expressed directly by the deficit
 * limits below, in the unit the literature actually uses — 15 ml/kg *is* 1.5% of body mass — and
 * as a continuous quantity there is no line left to step over. */

/**
 * Where the marginal value of another g/h stops being worth grading on — not a flat "good" floor
 * for every rider, but a cap on how high the rider's *own* target can push that floor. §1b.2 of
 * the research doc, reading the same dose-response data COVERAGE used to cite for a flat 60 g/h
 * floor, draws the opposite design conclusion: "the app should not paint a plan red for landing at
 * 70 g/h against a 90 g/h target — the steep part of the curve is 0 to ~40 g/h." Newell et al.
 * (2018, Nutrients 10(1):37) backs the number directly: 20 g/h was not distinguishable from
 * placebo, 39 g/h already was, and 39 vs 64 g/h showed no reliable difference — so ~40 g/h is
 * where a reliable benefit starts, not where it runs out.
 *
 * `coverageStatus` grades against `min(targetGph, CARB_PLATEAU_GPH)`: a rider whose own computed
 * target sits below the plateau (a short or easy effort) only has to hit that target, not be
 * dragged up to a number the ride never asked for; a rider whose target sits above it only has to
 * clear the plateau, because the doc's own reading of Smith/Newell says the rest of that target is
 * a rounding error to the curve. 'short' is set at half that floor — for a high-target rider that
 * lands on 20 g/h, Newell's placebo-indistinguishable point exactly.
 *
 * Below 1h of riding/running this whole scale is switched off (`coverageStatus` returns
 * 'unneeded') — under roughly 45-60 min, carbs during exercise have no established performance
 * effect at all, so grading a rate against a curve that only applies to longer efforts would be
 * answering a question nobody asked.
 */
export const CARB_PLATEAU_GPH = 40;

/**
 * The shortest ride whose carb rate gets graded at all, in hours — the boundary the paragraph above
 * describes. Exported because the planner has to agree with the badge about where it sits: below it
 * the chart is grey and `coverageStatus` answers 'unneeded', so a planner still chasing
 * `CARB_PLATEAU_GPH` there would be spending the rider's food on a question the app does not ask.
 * One definition, read by `coverageStatus` and by `autoplan`'s scorer.
 */
export const CARB_GRADING_MIN_HOURS = 1;

/**
 * The same cap on a low-intensity effort. Owner, 2026-09-23: on an easy ride the carbs are easy to
 * deliver but don't have to be absorbed as aggressively, so 30 g/h already reads green there. Mid
 * and high intensity keep `CARB_PLATEAU_GPH`.
 */
export const LOW_INTENSITY_PLATEAU_GPH = 30;

/** Rider body-weight range, kg — shared by both weight sliders, `setWeight` and plan import. */
export const WEIGHT_MIN_KG = 45;
export const WEIGHT_MAX_KG = 150;

/** Clamps a body weight into the sliders' range. Files and share links keep a looser range
 *  (20–300) so an old export still loads; this is where such a weight lands. */
export function clampWeightKg(kg: number): number {
  return Math.min(WEIGHT_MAX_KG, Math.max(WEIGHT_MIN_KG, kg));
}

/** Chart reference line for typical untrained gut carb-absorption capacity, g/h. */
export const GUT_LIMIT = 60;

/**
 * Water is graded on **% of body mass**, not on % of sweat loss replaced, and this is the whole
 * shape of the hydration verdict — see `waterBalancePct` for the quantity and `hydrationStatus`
 * for the tiers.
 *
 * Two reasons the old 85/60 pair (percent of sweat loss, fixed) had to go. First, every study in
 * the field reports its findings as body-mass loss, so "2% of your mass" is a number the rider can
 * check against anything they have ever read, while "60% of sweat loss" is a number only this app
 * uses. Second, and worse: the consequence of a deficit depends on the weather. Sawka, Cheuvront &
 * Kenefick (2015, Sports Med 45(S1):51-60) found the cost negligible until skin temperature passes
 * ~27 C, then ~1.3-1.5% of performance per further degree; their own tally by environment is 0 of 2
 * studies showing harm in the cold, 4 of 7 in the moderate band, 8 of 9 above 25 C. A single fixed
 * threshold has to pick one climate, and 85/60 had quietly picked "always 30 C" — the app was
 * calling a perfectly good cold-weather plan short.
 *
 * These two anchors are the green limit at each end, interpolated linearly in between by
 * `allowedDeficitPct`. Air temperature, not skin temperature: it is what the rider tells us, and
 * the mapping between them is another model we would have to defend without better evidence.
 */
const DEFICIT_GREEN_COOL_PCT = 2.5;
const DEFICIT_GREEN_HOT_PCT = 1.2;
const DEFICIT_COOL_TEMP_C = 20;
const DEFICIT_HOT_TEMP_C = 30;

/** Width of the amber band below the green limit, in points of body mass. Red starts one full
 *  percent of body mass past "no longer ideal" — at ~3-4% the audit's evidence table turns
 *  unambiguous ("clear impairment everywhere, heat-illness risk"), and that is what red means. */
const DEFICIT_AMBER_BAND_PCT = 1.0;

/**
 * How far a plan may pour past sweat loss before the badge warns, in % of body mass.
 *
 * Drinking beyond what you sweat is the documented route to exercise-associated hyponatraemia —
 * the only failure mode in this whole domain that ends in a hospital, and the one thing the app
 * used to reward without limit. It is not a razor's edge, though: sweat rate is a model, not a
 * measurement, so a plan half a percent over is inside the model's own error bar, and only a
 * deliberate surplus should light up.
 */
export const SURPLUS_WARN_PCT = 0.5;

/** The largest fluid deficit that still reads green at `temp` (deg C), as % of body mass.
 *  Interpolates between the two anchors above and flattens outside them. */
export function allowedDeficitPct(temp: number): number {
  const t = Math.min(DEFICIT_HOT_TEMP_C, Math.max(DEFICIT_COOL_TEMP_C, temp));
  const k = (t - DEFICIT_COOL_TEMP_C) / (DEFICIT_HOT_TEMP_C - DEFICIT_COOL_TEMP_C);
  return DEFICIT_GREEN_COOL_PCT + k * (DEFICIT_GREEN_HOT_PCT - DEFICIT_GREEN_COOL_PCT);
}

export interface WaterBalanceInput {
  sweatLoss: number;
  fluidPlanned: number;
  weight: number;
}

/**
 * The plan's net water balance as a signed % of body mass: negative is a deficit, positive is a
 * surplus. This is the one number the hydration badge grades, states and colours by.
 *
 * Drunk minus sweated — which is exactly what the weigh-yourself test in the hydration FAQ
 * measures, and why body-mass loss is a usable fluid unit at all (1 ml of body water ~ 1 g).
 *
 * **Not** absorbed minus sweated, and the difference is not academic. `mlAbsorbed` is capped at
 * `FLUID_ABSORPTION_CAP_ML_H`, so above 900 ml/h of sweat an absorbed-based figure can never
 * reach balance however much the rider drinks — the badge sat at 99% and green on a plan pouring
 * 4900 ml against 2893 ml of sweat. Worse, an earlier version here read absorbed on the deficit
 * side and poured on the surplus side, which put a step the size of the whole unabsorbed volume
 * at the crossing: 4250 ml against 4436 ml of sweat read −2.0%, and one more 250 ml flask read
 * +0.1%. One numerator on both sides is what keeps 250 ml worth 250 ml everywhere on the scale.
 *
 * What this deliberately does not see is *timing*: fluid poured into the last 10 km counts the
 * same as fluid spread across the ride, even though only the second gets absorbed. That question
 * belongs to the chart's absorbed-vs-need lines and to the card's Loss/Absorbed pair, which is
 * where the gap between swallowing and absorbing is visible in millilitres.
 */
export function waterBalancePct({ sweatLoss, fluidPlanned, weight }: WaterBalanceInput): number {
  if (weight <= 0) return 0;
  return ((fluidPlanned - sweatLoss) / (weight * 1000)) * 100;
}

/**
 * Above roughly 80-90% of max effort — the app's 'high' intensity tier — blood flow shifts
 * away from the gut, lowering how much carb it can actually absorb. Same effect for both
 * sports (it is an intensity effect, not a sport one); starting-point trim, not a citation.
 */
const HIGH_INTENSITY_ABS_CAP_FACTOR = 0.88;

/**
 * How much unused absorbed carb `rateStats` lets a rider carry forward, expressed as minutes of
 * their own hourly requirement. This is the body's tolerance for uneven delivery — gut contents
 * plus the immediately available glycogen pool — and it is what stops the coverage metric from
 * grading the model's 90-second sampling seam instead of the plan. See rateStats() for the full
 * reasoning and the measurements behind this value.
 */
const COVERAGE_CARRY_MINUTES = 15;

/** `unneeded` is carb-only (see `coverageStatus`) — `hydrationStatus` never returns it. `over` is
 *  shared: water triggers it from `SURPLUS_WARN_PCT` (drinking past sweat loss), carbs from a
 *  planned rate past the rider's own gut cap (see `coverageStatus`) — two different mechanisms,
 *  same colour, because both mean "you gave the plan more than it can use." */
export type CoverageStatus = 'good' | 'partial' | 'short' | 'over' | 'unneeded';

function tier(pct: number, targetPct: number, shortPct: number): CoverageStatus {
  if (pct >= targetPct) return 'good';
  if (pct < shortPct) return 'short';
  return 'partial';
}

/**
 * The verdict on the *carb* bar, for both the desktop cards and the mobile plan list. Colours
 * differ per layout (different palettes, different backgrounds); the *thresholds behind them*
 * must not, or the same plan reads as fine on one screen and short on the other — which is
 * exactly the bug this pair of functions exists to prevent. One mechanism, two calibrations:
 * carbs and water each get their own numbers, but neither layout gets to invent its own.
 *
 * Takes the realised delivery rate (g/h — `PlanSummary.carbRateGph`) and the rider's own target
 * rate (g/h — `PlanSummary.carbTargetGph`, itself already shaped by sport, duration and intensity),
 * mirroring `hydrationStatus`'s (value, context) shape. Graded against `min(targetGph,
 * CARB_PLATEAU_GPH)` — see that constant for why a flat absolute floor and a flat percent-of-target
 * both failed live tests before this. Below 1h the rate doesn't get graded at all.
 *
 * On a low-intensity effort the cap is `LOW_INTENSITY_PLATEAU_GPH` instead.
 *
 * `plannedRateGph`/`capGph` are a second, independent pair for the overshoot check, checked first
 * and able to override even the 1h exemption: GI risk from unabsorbed CHO doesn't care whether the
 * ride is long enough for carbs to matter for performance. Deliberately not `rateGph` against a
 * cap — `rateGph` is `coveredCarbs` averaged, and `rateStats` caps `coveredCarbs` at what's needed,
 * so it structurally cannot see a rider carrying far more than that (see `carbPlannedRateGph` on
 * `PlanSummary` for why the raw planned rate is used instead — the same lesson `waterBalancePct`
 * already learned about not grading a surplus on an absorption-capped figure).
 */
export function coverageStatus(
  rateGph: number,
  hrs: number,
  plannedRateGph: number,
  capGph: number,
  targetGph: number,
  intensity: Intensity,
): CoverageStatus {
  if (plannedRateGph > capGph) return 'over';
  if (hrs < CARB_GRADING_MIN_HOURS) return 'unneeded';
  const floor = carbFloorGph(targetGph, intensity);
  return tier(rateGph, floor, floor / 2);
}

/** The rate `coverageStatus` reads green from: the rider's own target, capped at the plateau for
 *  this intensity. Exported so autoplan's scorer grades against the same number as the badge. */
export function carbFloorGph(targetGph: number, intensity: Intensity): number {
  const plateau = intensity === 'low' ? LOW_INTENSITY_PLATEAU_GPH : CARB_PLATEAU_GPH;
  return Math.min(targetGph, plateau);
}

/**
 * The verdict on the *hydration* bar. Takes the signed balance from `waterBalancePct` and the
 * ride's air temperature, not a percentage of sweat loss: unlike carbs, water is bounded on both
 * sides — too little is graded on a limit that tightens with the heat, too much is its own,
 * temperature-independent warning. See `DEFICIT_GREEN_COOL_PCT` for the evidence behind both.
 *
 * Same three colours as carbs plus the overshoot, so the desktop cards and the mobile list can
 * still share one palette while each keeps its own numbers — which is the arrangement that stops
 * a plan from reading green on one screen and short on the other.
 */
export function hydrationStatus(balancePct: number, temp: number): CoverageStatus {
  if (balancePct > SURPLUS_WARN_PCT) return 'over';
  const deficit = Math.max(0, -balancePct);
  const green = allowedDeficitPct(temp);
  if (deficit <= green) return 'good';
  return deficit <= green + DEFICIT_AMBER_BAND_PCT ? 'partial' : 'short';
}
const PROFILE_SAMPLES = 160;
const PACE_UP_K = 0.1;
const PACE_DOWN_K = 0.07;
const PACE_DOWN_FLOOR = 0.55;
const RUN_PACE_UP_K = 0.12;
const RUN_PACE_DOWN_K = 0.02;
const RUN_PACE_DOWN_FLOOR = 0.85;
const RUN_EFFORT_MIN = 0.6;
const RUN_EFFORT_MAX = 1.8;
const RUN_EFFORT_UP_K = 0.15;
const RUN_EFFORT_DOWN_K = 0.04;
const CYCLE_EFFORT_MIN = 0.32;
const CYCLE_EFFORT_MAX = 2.3;
const CYCLE_EFFORT_UP_K = 0.19;
const CYCLE_EFFORT_DOWN_K = 0.11;

const TIME_WEIGHT_PARAMS: Record<Sport, { upK: number; downK: number; floor: number }> = {
  cycling: { upK: PACE_UP_K, downK: PACE_DOWN_K, floor: PACE_DOWN_FLOOR },
  running: { upK: RUN_PACE_UP_K, downK: RUN_PACE_DOWN_K, floor: RUN_PACE_DOWN_FLOOR },
};

export function timeWeight(gradPercent: number, sport: Sport = 'cycling'): number {
  const { upK, downK, floor } = TIME_WEIGHT_PARAMS[sport];
  if (gradPercent >= 0) return 1 + gradPercent * upK;
  return Math.max(floor, 1 + gradPercent * downK);
}

const EFFORT_GRAD_PARAMS: Record<Sport, { min: number; max: number; upK: number; downK: number }> =
  {
    cycling: {
      min: CYCLE_EFFORT_MIN,
      max: CYCLE_EFFORT_MAX,
      upK: CYCLE_EFFORT_UP_K,
      downK: CYCLE_EFFORT_DOWN_K,
    },
    running: {
      min: RUN_EFFORT_MIN,
      max: RUN_EFFORT_MAX,
      upK: RUN_EFFORT_UP_K,
      downK: RUN_EFFORT_DOWN_K,
    },
  };

/** Per-sample effort multiplier from local grade — steeper climbs cost more, descents cost less,
 *  clamped to each sport's plausible range. Shared by `prof()`'s per-point effort field. */
function gradEffort(gradPercent: number, sport: Sport): number {
  const { min, max, upK, downK } = EFFORT_GRAD_PARAMS[sport];
  return Math.max(min, Math.min(max, 1 + gradPercent * (gradPercent > 0 ? upK : downK)));
}

export interface ProfilePoint {
  x: number;
  ele: number;
  grad: number;
  effort: number;
}

export interface Profile {
  pts: ProfilePoint[];
  cum: number[];
  /** Raw, unnormalized cumulative pace-weighted distance — divide by cumTime[N] for a 0-1 ratio. */
  cumTime: number[];
  N: number;
  D: number;
}

export type ActiveSource = Content | 'food' | null;

export interface Sample {
  x: number;
  intake: number;
  absorbed: number;
  gut: number;
  ml: number;
  /** Cumulative fluid that has actually cleared the stomach, capped at
   *  `FLUID_ABSORPTION_CAP_ML_H` the same way `absorbed` caps carb intake — `ml` is what was
   *  poured, this is what physiologically got through. Feeds `hydrationPct`/coverage (the *total*
   *  question: was there enough ride left for it to clear?), not `fluidRate` — see there for why. */
  mlAbsorbed: number;
  need: number;
  active: ActiveSource;
  rate: number;
  needRate: number;
  /** Actual fluid delivery rate — causally smoothed (double-pass EMA, ~6min time constant) so
   *  fill-boundary transitions ease in as a gentle S-curve instead of an instant cliff. Derived
   *  from raw `ml`, not the capped `mlAbsorbed`: unlike carbs' transporter-limited ceiling, gastric
   *  emptying is volume-proportional and ~4x individual, so there's no single physiologically
   *  correct instantaneous rate to clamp to. The chart shows the honest pour rate and colors it
   *  by how far it sits above `FLUID_ABSORPTION_CAP_ML_H` instead of asserting a hard cutoff. */
  fluidRate: number;
  /** Cumulative fluid the rider should have replaced by this point — the full sweat loss
   *  (`sweatRate × hours`, 0 below the short-ride buffer gate) distributed by effort the same way
   *  `need` is for carbs, so climbs carry more of the requirement than descents. Not discounted by
   *  `HYDRATION_TARGET_PCT` — that's a separate, more lenient tolerance the badge applies on top. */
  fluidNeed: number;
  /** Instantaneous per-step derivative of `fluidNeed` — see `fluidRate`, same reasoning. */
  fluidNeedRate: number;
}

export interface RateStats {
  /** Share of the ride's carb requirement actually met *as the ride goes*, 0-100. See rateStats(). */
  coverage: number;
  /** Grams behind `coverage` — the numerator, so the UI can print "X / target g" without
   *  reaching for a different quantity than the percentage was computed from. */
  coveredCarbs: number;
  /** The same credit, step by step along the route: at each sample `x` (km), the grams that step
   *  needed and the grams it was credited. Not shown in the app — autoplan buckets it to grade the
   *  plan's shape, because `coverage` is a whole-ride average and cannot tell "fed evenly" from
   *  "fed hard, then nothing". */
  creditSteps: { x: number; need: number; credit: number }[];
  samples: Sample[];
}

export function totalHours(route: RouteInput): number {
  if (route.mode === 'route') return route.speed > 0 ? route.distance / route.speed : 0;
  return (route.hours || 0) + (route.minutes || 0) / 60;
}

export function speedToPace(speedKmh: number): { min: number; sec: number } {
  if (speedKmh <= 0) return { min: 0, sec: 0 };
  const totalSec = Math.round(3600 / speedKmh);
  return { min: Math.floor(totalSec / 60), sec: totalSec % 60 };
}

export function paceToSpeed(min: number, sec: number): number {
  const totalSec = min * 60 + sec;
  if (totalSec <= 0) return 0;
  return Math.round((3600 / totalSec) * 1000) / 1000;
}

/** A sport's baseline pace — also what a sport switch resets `route.speed` to (see appStore's
 *  `setSport`). Lives here, not appStore.ts, so `dist()` below can share it framework-free. */
export const SPORT_DEFAULT_SPEED: Record<Sport, number> = { cycling: 28, running: 10.9 };

/**
 * Relative pace by effort tier, applied to `SPORT_DEFAULT_SPEED` for the 'time' mode's virtual
 * distance scale — same effect for both sports (a harder effort raises pace by roughly the same
 * fraction regardless of sport), not a sport-specific number. Same reasoning as
 * `HIGH_INTENSITY_ABS_CAP_FACTOR` above.
 */
const INTENSITY_SPEED_FACTOR: Record<Intensity, number> = { low: 0.85, mid: 1, high: 1.15 };

export function dist(route: RouteInput): number {
  if (route.mode === 'route') return Math.max(1, route.distance);
  const speed = SPORT_DEFAULT_SPEED[route.sport] * INTENSITY_SPEED_FACTOR[route.intensity];
  return Math.max(1, Math.round(totalHours(route) * speed));
}

type DurationTier = 'short' | 'mid' | 'long';

function durationTier(h: number): DurationTier {
  if (h < 1) return 'short';
  if (h <= 2.5) return 'mid';
  return 'long';
}

const CPH_TABLE: Record<Sport, Record<DurationTier, Record<Intensity, number>>> = {
  cycling: {
    short: { low: 30, mid: 45, high: 60 },
    mid: { low: 30, mid: 45, high: 60 },
    long: { low: 60, mid: 75, high: 90 },
  },
  running: {
    short: { low: 20, mid: 30, high: 45 },
    mid: { low: 30, mid: 45, high: 60 },
    long: { low: 45, mid: 60, high: 75 },
  },
};

export function cph(route: RouteInput): number {
  return CPH_TABLE[route.sport][durationTier(totalHours(route))][route.intensity];
}

export function sweat(route: RouteInput): number {
  const base = 380 + Math.max(0, route.temp - 15) * 42;
  const iB = route.intensity === 'high' ? 220 : route.intensity === 'low' ? 0 : 110;
  return Math.round(((base + iB) * (route.weight / 75)) / 10) * 10;
}

/**
 * Gut absorption ceiling (g/h). izo and gel can each have their own malto:fructose ratio, so
 * this blends `ratio`/`gelRatio` weighted by how much each content type actually contributes
 * to the plan's carbs (izoCarbs/gelCarbs) — a rider fuelling mostly from a low-ratio gel has a
 * lower real cap than a pure-izo plan would suggest, and vice versa.
 *
 * izoCarbs/gelCarbs default to 0 (no split known), which falls back to the izo ratio alone —
 * used by UI spots that only have `mix` in scope with no plan/fills yet to weigh (the footer's
 * absorption note, the mobile "Me" tab, and the mix-editing screen's live preview), rather than
 * pretending to know a real-world split. Call sites that do have fills/gear (samples() below,
 * the desktop/mobile charts) pass the actual carb totals for a true blended figure.
 *
 * `intensity` defaults to 'mid' (no change). At 'high', the ceiling is trimmed by
 * `HIGH_INTENSITY_ABS_CAP_FACTOR` — above roughly 80-90% of max effort, blood flow shifts away
 * from the gut — then re-floored at 45 so the trim can never push below the same practical
 * minimum the untrimmed cap already respects.
 */
export function absCap(
  mix: MixSettings,
  izoCarbs = 0,
  gelCarbs = 0,
  intensity: Intensity = 'mid',
): number {
  const rIzo = mix.ratio || 2;
  const rGel = mix.gelRatio || 2;
  const gluIzo = rIzo / (rIzo + 1);
  const gluGel = rGel / (rGel + 1);
  const total = izoCarbs + gelCarbs;
  const wGel = total > 0 ? gelCarbs / total : 0;
  const wIzo = 1 - wGel;
  const glu = wIzo * gluIzo + wGel * gluGel;
  const fru = 1 - glu;
  const cap = Math.round(Math.max(45, Math.min(95, Math.min(60 / glu, 32 / fru))));
  return intensity === 'high' ? Math.max(45, Math.round(cap * HIGH_INTENSITY_ABS_CAP_FACTOR)) : cap;
}

/** How fast a solid pre-ride meal clears the stomach at rest, g/h. Deliberately not `absCap()` —
 *  that's the intestinal transporter ceiling for carbs delivered continuously in liquid form
 *  during exercise, a different bottleneck than gastric emptying of a solid meal before the rider
 *  has even started (no mix ratio or exercise-intensity dependence applies here). A rough,
 *  order-of-magnitude figure for a mixed solid meal at rest, not a citation. */
const PRE_RIDE_DIGESTION_GPH = 20;

export function preRideGut(route: RouteInput): number {
  const preRideHours = route.preMealMinutes / 60;
  return Math.max(0, route.preMealCarbs - PRE_RIDE_DIGESTION_GPH * preRideHours);
}

/** A loaded GPX file with at least one elevation point. Without one the profile is flat: made-up
 *  climbs would move the requirement curve around for a rider who never gave us their terrain. */
export function hasGpxTrack(route: RouteInput): boolean {
  return !!route.gpxTrack && route.gpxTrack.ele.length > 0;
}

/**
 * Last profile built per route object, so `eff`/`timeAtDistance`/`distanceAtTime` stop rebuilding
 * 161 points on every single call — `samples()` alone asks for one three times per fill per sample,
 * which on a long plan is a few hundred milliseconds of pure repetition.
 *
 * Purely a cache: same inputs, same numbers. The signature guards the one case a `WeakMap` keyed on
 * the object cannot see — a route mutated in place rather than replaced, which the store never does
 * but a caller could.
 */
type ProfSig = Pick<RouteInput, 'mode' | 'distance' | 'speed' | 'hours' | 'minutes' | 'useGpx'> & {
  trackId: number | null;
  trackLen: number;
};

const profCache = new WeakMap<RouteInput, { sig: ProfSig; profile: Profile }>();

function profSig(route: RouteInput): ProfSig {
  return {
    mode: route.mode,
    distance: route.distance,
    speed: route.speed,
    hours: route.hours,
    minutes: route.minutes,
    useGpx: route.useGpx,
    trackId: route.gpxTrack ? route.gpxTrack.id : null,
    trackLen: route.gpxTrack ? route.gpxTrack.ele.length : 0,
  };
}

/** Compared field by field rather than as a joined string: `samples()` asks for the profile
 *  thousands of times per plan, and building that string was most of autoplan's running time. */
function sameProfSig(sig: ProfSig, route: RouteInput): boolean {
  return (
    sig.mode === route.mode &&
    sig.distance === route.distance &&
    sig.speed === route.speed &&
    sig.hours === route.hours &&
    sig.minutes === route.minutes &&
    sig.useGpx === route.useGpx &&
    sig.trackId === (route.gpxTrack ? route.gpxTrack.id : null) &&
    sig.trackLen === (route.gpxTrack ? route.gpxTrack.ele.length : 0)
  );
}

export function prof(route: RouteInput): Profile {
  const cached = profCache.get(route);
  if (cached && sameProfSig(cached.sig, route)) return cached.profile;
  const built = buildProf(route);
  profCache.set(route, { sig: profSig(route), profile: built });
  return built;
}

function buildProf(route: RouteInput): Profile {
  const T = route.gpxTrack;
  const D = dist(route);
  const N = PROFILE_SAMPLES;
  const pts: ProfilePoint[] = [];
  const hasTrackPoints = hasGpxTrack(route);

  for (let i = 0; i <= N; i++) {
    const f = i / N;
    if (hasTrackPoints && T) {
      const g = f * (T.ele.length - 1);
      const a = Math.floor(g);
      const b = Math.min(T.ele.length - 1, a + 1);
      pts.push({ x: D * f, ele: T.ele[a] + (T.ele[b] - T.ele[a]) * (g - a), grad: 0, effort: 1 });
      continue;
    }
    // No track — or T.ele ended up empty from corrupted/hand-edited persisted state (the zustand
    // `merge` applies persisted JSON with no shape validation) or a settings import that predates
    // the length check in settingsExport.ts, where `f * (T.ele.length - 1)` would go negative and
    // index out of bounds. Either way the honest profile is flat: effort 1 everywhere.
    pts.push({ x: D * f, ele: 0, grad: 0, effort: 1 });
  }

  for (let i = 0; i <= N; i++) {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(N, i + 1)];
    const dx = (b.x - a.x) * 1000;
    pts[i].grad = dx > 0 ? ((b.ele - a.ele) / dx) * 100 : 0;
    pts[i].effort = route.useGpx ? gradEffort(pts[i].grad, route.sport) : 1;
  }

  const cum = [0];
  for (let i = 1; i <= N; i++) cum[i] = cum[i - 1] + (pts[i].effort + pts[i - 1].effort) / 2;

  const cumTime = [0];
  for (let i = 1; i <= N; i++) {
    const wA = route.useGpx ? timeWeight(pts[i - 1].grad, route.sport) : 1;
    const wB = route.useGpx ? timeWeight(pts[i].grad, route.sport) : 1;
    cumTime[i] = cumTime[i - 1] + (pts[i].x - pts[i - 1].x) * ((wA + wB) / 2);
  }

  return { pts, cum, cumTime, N, D };
}

export function eff(route: RouteInput, x: number): number {
  const P = prof(route);
  const f = Math.max(0, Math.min(1, x / P.D)) * P.N;
  const i = Math.floor(f);
  if (i >= P.N) return P.cum[P.N];
  return P.cum[i] + (P.cum[i + 1] - P.cum[i]) * (f - i);
}

export function timeAtDistance(route: RouteInput, km: number): number {
  const P = prof(route);
  const total = P.cumTime[P.N] || 1;
  const f = Math.max(0, Math.min(1, km / P.D)) * P.N;
  const i = Math.floor(f);
  const raw =
    i >= P.N ? P.cumTime[P.N] : P.cumTime[i] + (P.cumTime[i + 1] - P.cumTime[i]) * (f - i);
  return (raw / total) * totalHours(route);
}

export function distanceAtTime(route: RouteInput, hours: number): number {
  const P = prof(route);
  const total = P.cumTime[P.N] || 1;
  const totHrs = totalHours(route);
  const targetRaw = totHrs > 0 ? (hours / totHrs) * total : 0;
  if (targetRaw <= 0) return 0;
  if (targetRaw >= total) return P.D;
  let i = 0;
  while (i < P.N && P.cumTime[i + 1] < targetRaw) i++;
  const segSpan = P.cumTime[i + 1] - P.cumTime[i] || 1;
  const segFrac = (targetRaw - P.cumTime[i]) / segSpan;
  return P.pts[i].x + (P.pts[i + 1].x - P.pts[i].x) * segFrac;
}

function effTotal(route: RouteInput): number {
  const P = prof(route);
  return P.cum[P.N] || 1;
}

export function findVessel(gid: string, gear: Vessel[]): Vessel | undefined {
  return gear.find((g) => g.gid === gid);
}

export function volOf(fill: Fill, gear: Vessel[]): number {
  const v = findVessel(fill.gid, gear);
  return v ? v.vol : 0;
}

export function carbsFill(fill: Fill, gear: Vessel[], mix: MixSettings): number {
  if (fill.content === 'water') return 0;
  return (volOf(fill, gear) / 100) * (fill.content === 'gel' ? mix.gelConc : mix.conc);
}

export function mixSplit(carbsG: number, ratio: number): { malto: number; fructose: number } {
  const r = ratio || 2;
  return { malto: (carbsG * r) / (r + 1), fructose: carbsG / (r + 1) };
}

export function presetTagFor(r: number): RatioPreset {
  if (r === 2) return 'iso';
  if (r === 1) return 'sugar';
  if (r === 0.8) return 'honey';
  if (r === 1.2) return 'ratio15';
  return 'custom';
}

/**
 * Which of `presets` (if any) the current ratio/preset pair points at — both must match, since
 * `preset` disambiguates a numerically-coincidental custom entry from an actual preset pick (see
 * RatioPreset's doc comment). Returns -1 when neither, meaning the free-entry "custom" slot is
 * the one selected. Shared by desktop MixPanel.tsx and mobile MobileMix.tsx so their ratio
 * pickers can't drift apart on which segment lights up.
 */
export function ratioPresetIndex(
  value: number,
  preset: RatioPreset,
  presets: readonly number[],
): number {
  return presets.findIndex((r) => value === r && preset === presetTagFor(r));
}

// Honey is roughly 80% carbohydrate by weight — the rest is mostly water, plus trace
// minerals and enzymes. A rough real-world ballpark (varies ~76-83% by floral source
// and moisture content), not a lab figure — enough to turn "73g of carbs from honey"
// into "that's about 91g of honey to weigh into the bottle," which is the number a
// rider actually needs at the kitchen scale. Sugar (sucrose) needs no such conversion —
// it's ≈100% carbohydrate — so this helper is honey-specific.
const HONEY_CARB_FRACTION = 0.8;

export function honeyGramsFromCarbs(carbsG: number): number {
  return carbsG / HONEY_CARB_FRACTION;
}

export type FruitSpecies = 'lemon' | 'lime';

// Approximate citric-acid concentration of fresh juice (g per ml), used only to turn a
// citric-acid-equivalent gram figure into a practical "squeeze this much juice" amount for the
// lemon/lime sources. Citric acid powder is ~100% citric acid, so it needs no conversion. These
// are rough real-world ballparks (lemon ~5% w/v, lime ~6% w/v, lime being slightly more acidic),
// not a precise nutritional reference — good enough for a recipe card, not a lab.
const JUICE_CITRIC_YIELD_G_PER_ML: Record<FruitSpecies, number> = {
  lemon: 0.05,
  lime: 0.06,
};

// Roughly how much juice one whole average fruit yields — again a kitchen-table ballpark
// (fruit size varies a lot), not a lab figure, just enough to turn "you need ~20ml of lemon
// juice" into "that's about 1/2 a lemon" for the whole-fruit sources.
const JUICE_ML_PER_WHOLE_FRUIT: Record<FruitSpecies, number> = {
  lemon: 45,
  lime: 30,
};

const FRUIT_SPECIES_OF: Record<Exclude<CitricSource, 'citric'>, FruitSpecies> = {
  lemon: 'lemon',
  lemonJuice: 'lemon',
  lime: 'lime',
  limeJuice: 'lime',
};

export interface CitricAmount {
  amount: number;
  /** 'g' for citric acid powder, 'ml' for bottled/squeezed juice, 'fruit' for a fraction of one whole fruit. */
  unit: 'g' | 'ml' | 'fruit';
}

/**
 * Converts a citric-acid-equivalent gram amount into the practical amount/unit for the given
 * source: grams for plain citric acid, ml of juice for the juice sources, or a raw (unrounded)
 * fraction of one whole fruit for the whole-fruit sources — e.g. 0.0889, not "rounded to the
 * nearest quarter". This is the single source of truth for "how much fruit this grams value
 * represents"; callers that want a clean kitchen-friendly quarter fraction for display (recipe
 * cards) should round via `fmtFruitFraction`/`fmtFruitFractionPct` at the point they format it,
 * not here — baking that rounding in here previously meant small, perfectly real settings (e.g.
 * the default 0.2g/100ml citric, which is ~8.9% of a lemon) collapsed to 0 before ever reaching
 * the editable settings-panel percentage display.
 */
export function citricAmount(gramsCitricAcid: number, source: CitricSource): CitricAmount {
  if (source === 'citric') return { amount: gramsCitricAcid, unit: 'g' };
  const species = FRUIT_SPECIES_OF[source];
  const yieldPerMl = JUICE_CITRIC_YIELD_G_PER_ML[species];
  const ml = yieldPerMl > 0 ? gramsCitricAcid / yieldPerMl : 0;
  if (source === 'lemonJuice' || source === 'limeJuice') return { amount: ml, unit: 'ml' };
  const mlPerFruit = JUICE_ML_PER_WHOLE_FRUIT[species];
  const fraction = mlPerFruit > 0 ? ml / mlPerFruit : 0;
  return { amount: fraction, unit: 'fruit' };
}

/**
 * Inverse of `citricAmount`: converts a practical amount (grams of powder, ml of juice, or a
 * fraction of one whole fruit) for the given source back into the citric-acid-equivalent grams
 * that `MixSettings.citric`/`gelCitric` store internally. Used by the mix-settings editor so the
 * input can be shown/edited in whichever unit matches the selected source while the underlying
 * stored value stays grams. Exact for all sources including the whole-fruit ones now that
 * `citricAmount` returns the raw unrounded fraction — round-tripping any fraction (quarter-aligned
 * or not) through `citricAmount`/`citricGramsFromAmount` reproduces the original grams exactly.
 */
export function citricGramsFromAmount(amount: number, source: CitricSource): number {
  if (source === 'citric') return amount;
  const species = FRUIT_SPECIES_OF[source];
  const yieldPerMl = JUICE_CITRIC_YIELD_G_PER_ML[species];
  if (source === 'lemonJuice' || source === 'limeJuice') return amount * yieldPerMl;
  const mlPerFruit = JUICE_ML_PER_WHOLE_FRUIT[species];
  return amount * mlPerFruit * yieldPerMl;
}

/**
 * The whole-fruit citric source stores/computes in a 0-1 fraction-of-one-fruit unit (see
 * `citricAmount`/`citricGramsFromAmount` above, which stay in that unit deliberately — the
 * grams<->fraction math doesn't change here). This pair of helpers is a presentation-layer-only
 * rescale so settings inputs (desktop's `MixPanel.tsx`, mobile's `MobileMix.tsx`) read and edit
 * a percentage (0-100+, e.g. "50" for half a fruit) instead of a raw fraction (e.g. "0.5") —
 * matching the ml-of-juice input's directly usable scale. The 'ml'/'g' units pass through
 * unchanged.
 */
export function citricDisplayAmount(amount: number, unit: CitricAmount['unit']): number {
  return unit === 'fruit' ? amount * 100 : amount;
}

export function citricAmountFromDisplay(displayValue: number, unit: CitricAmount['unit']): number {
  return unit === 'fruit' ? displayValue / 100 : displayValue;
}

const FRACTION_TEXT: Record<number, string> = { 0.25: '1/4', 0.5: '1/2', 0.75: '3/4' };

/**
 * Formats a fraction-of-a-fruit amount as a compact numeral, rounding to the nearest quarter
 * itself (0 → "0", 0.25 → "1/4", 1 → "1", 1.25 → "1 1/4") — `citricAmount` now hands back the raw,
 * unrounded fraction (e.g. 0.089), so this is the only place that quantizes it to a clean
 * kitchen-friendly quarter for display; a raw fraction under 1/8 (e.g. 0.089) rounds down to "0".
 *
 * This used to render fractional amounts with unicode fraction glyphs (¼ ½ ¾), but those glyphs
 * render nearly invisible/thin in several fonts used by the app, so they're spelled out as plain
 * ASCII text instead. Kept deliberately compact (no percentage) — see `fmtFruitFractionPct` for
 * the recipe-card display that adds a percentage alongside this numeral.
 */
export function fmtFruitFraction(n: number): string {
  if (n <= 0) return '0';
  const whole = Math.floor(n + 1e-9);
  const frac = Math.round((n - whole) * 4) / 4;
  const fracText = FRACTION_TEXT[frac];
  if (!fracText) return String(whole);
  return whole === 0 ? fracText : `${whole} ${fracText}`;
}

/**
 * Recipe-card display for a whole-fruit citric amount: `fmtFruitFraction`'s ASCII numeral, plus a
 * percentage in parentheses when the amount is under one whole fruit, e.g. 0.75 → "3/4 (75%)".
 * The percentage only reads intuitively as "fraction of one fruit" below 1 — past that point the
 * mixed-number fraction alone already communicates the quantity clearly, and tacking on a
 * percentage there (e.g. "6 3/4 (675%)") looks like noise or a typo rather than useful info. So
 * amounts at or above 1 whole fruit skip it entirely: 1 → "1", 1.25 → "1 1/4", 6.75 → "6 3/4".
 */
export function fmtFruitFractionPct(n: number): string {
  const numeral = fmtFruitFraction(n);
  const hasFraction = n > 0 && n < 1 && numeral !== '0';
  return hasFraction ? `${numeral} (${Math.round(n * 100)}%)` : numeral;
}

export function partsOf(fill: Fill, gear: Vessel[]): number {
  if (fill.content !== 'gel') return 1;
  const v = findVessel(fill.gid, gear);
  return Math.max(1, Math.round((v && v.gelParts) || 1));
}

export function partPos(fill: Fill, k: number, gear: Vessel[]): number {
  const n = partsOf(fill, gear);
  if (n <= 1) return fill.from;
  const even = fill.from + ((fill.to - fill.from) * k) / (n - 1);
  if (!fill.pos || fill.pos.length !== n || fill.pos[k] == null) return even;
  return Math.max(fill.from, Math.min(fill.to, fill.pos[k]));
}

export function partArray(fill: Fill, gear: Vessel[]): number[] {
  const n = partsOf(fill, gear);
  const arr: number[] = [];
  for (let k = 0; k < n; k++) arr.push(partPos(fill, k, gear));
  return arr;
}

/**
 * How much of `fill` has been taken by `x`, as a function of `x` and `eff(route, x)` — everything
 * that does not depend on `x` worked out once. `samples()` asks this once per fill per sample, and
 * repeating the two endpoint `eff` lookups (and `x`'s own, once per fill) there was most of
 * autoplan's running time. `fracFill` is the same answer for a single `x`, so there is one
 * definition.
 */
function fillProgress(
  fill: Fill,
  gear: Vessel[],
  route: RouteInput,
): (x: number, effX: number) => number {
  const n = partsOf(fill, gear);
  if (n > 1) {
    const parts = partArray(fill, gear);
    return (x) => {
      let c = 0;
      for (const p of parts) if (x >= p) c++;
      return c / n;
    };
  }
  if (fill.to <= fill.from) return (x) => (x >= fill.from ? 1 : 0);
  const a = eff(route, fill.from);
  const b = eff(route, fill.to);
  if (b <= a) return (x) => (x >= fill.from ? 1 : 0);
  return (_x, effX) => Math.max(0, Math.min(1, (effX - a) / (b - a)));
}

export function fracFill(fill: Fill, x: number, gear: Vessel[], route: RouteInput): number {
  return fillProgress(fill, gear, route)(x, eff(route, x));
}

/** `fillProgress` for a product. */
function foodProgress(food: FoodItem, route: RouteInput): (x: number, effX: number) => number {
  if (!food.cont || food.to <= food.from) return (x) => (x >= food.from ? 1 : 0);
  const a = eff(route, food.from);
  const b = eff(route, food.to);
  if (b <= a) return (x) => (x >= food.from ? 1 : 0);
  return (_x, effX) => Math.max(0, Math.min(1, (effX - a) / (b - a)));
}

export function fracFood(food: FoodItem, x: number, route: RouteInput): number {
  return foodProgress(food, route)(x, eff(route, x));
}

/**
 * One step of the stomach-buffer model shared by carbs and fluid: whatever arrived since last
 * step (`cum - prevCum`) joins the backlog, then at most `capPerStep` of that backlog clears this
 * step — the rest waits for a later step (or never clears, if the ride ends first). The very
 * first step only accumulates; nothing has cleared yet for anything to compare against.
 */
function stepStomachBuffer(
  prevBuf: number,
  prevCum: number,
  cum: number,
  capPerStep: number,
  isFirstStep: boolean,
): [buf: number, took: number] {
  const buf = prevBuf + Math.max(0, cum - prevCum);
  if (isFirstStep) return [buf, 0];
  const took = Math.min(buf, capPerStep);
  return [buf - took, took];
}

export function samples(state: PlanState): Sample[] {
  const { route, mix, gear, fills, foods } = state;
  const D = dist(route);
  const hrs = totalHours(route);
  const target = hrs * cph(route);
  const N = PROFILE_SAMPLES;
  const tot = effTotal(route);
  const izoCarbs = fills
    .filter((f) => f.content === 'izo')
    .reduce((a, f) => a + carbsFill(f, gear, mix), 0);
  const gelCarbs = fills
    .filter((f) => f.content === 'gel')
    .reduce((a, f) => a + carbsFill(f, gear, mix), 0);
  const cap = absCap(mix, izoCarbs, gelCarbs, route.intensity);
  // Assumes equal time per equal-distance sample (flat-pace approximation); the chart's
  // time axis is now terrain-aware (see timeAtDistance) but this absorption model is not — a
  // known, deliberate scope boundary, not an oversight.
  const dt = hrs / N;
  const sweatRate = sweat(route);

  const sweatLoss = sweatRate * hrs;
  // This is about the *target* (need) line, not delivery: unlike carbs, fluid has no
  // enzyme-limited transporter stage on top of the stomach — the gut buffer added below models
  // the stomach's own gastric-emptying rate cap (fluid can back up there too), but nothing further
  // downstream slows it in stages the way carb digestion does, so there's no physiological basis
  // for a time-varying "ramp" in what's *needed*. Real hydration guidance is stated as a flat rate
  // (ml/h) anyway, so the target is one constant rate for the whole ride.
  //
  // The total behind that flat rate is the full, undiscounted sweat loss (100%), with no tolerance
  // of any kind subtracted. The chart's job is to show the honest physiological target; deciding
  // "is this still good enough" belongs to the badge (`hydrationStatus`), which applies the
  // temperature-dependent deficit limit on top. An earlier version discounted the target here and
  // made the chart say "you're above the line" while the badge read 79% and amber for the same
  // plan — confirmed on a real reproduction; using the true 100% total instead means falling
  // short of it always shows up as the actual line dipping below the target, honestly.
  //
  // A short ride now gets a real (small) target line where it used to get a flat zero, because the
  // buffer gate that produced that zero is gone — see the note where the constant used to live.
  // The badge stays green there on its own merits: an hour of sweat is well inside the deficit
  // every climate tolerates.
  const totalFluidNeed = sweatLoss;
  const out: Sample[] = [];
  let gut = preRideGut(route);
  let absorbed = 0;
  let prevIn = 0;
  let fluidGut = 0;
  let mlAbsorbed = 0;
  let prevMl = 0;

  // What each fill and product contributes depends on `x` only through its progress; the rest is
  // the same at every sample, so it is worked out once here rather than 161 times.
  const fillTerms = fills.map((f) => ({
    f,
    carbs: carbsFill(f, gear, mix),
    vol: volOf(f, gear),
    progress: fillProgress(f, gear, route),
  }));
  const foodTerms = foods.map((fd) => ({ fd, progress: foodProgress(fd, route) }));

  for (let i = 0; i <= N; i++) {
    const x = (D * i) / N;
    const effX = eff(route, x);
    let intake = 0;
    let ml = 0;
    let rateAtX = 0;
    let active: ActiveSource = null;

    fillTerms.forEach(({ f, carbs, vol, progress }) => {
      const p = progress(x, effX);
      intake += carbs * p;
      if (f.content !== 'gel') ml += vol * p;
      if (x >= f.from - D * 0.004 && x <= f.to + D * 0.004) {
        const r = carbs / Math.max(0.1, f.to - f.from);
        if (r > rateAtX) {
          rateAtX = r;
          active = f.content;
        }
      }
    });

    foodTerms.forEach(({ fd, progress }) => {
      const p = progress(x, effX);
      intake += fd.carbs * p;
      ml += (fd.ml || 0) * p;
      if (x >= fd.from - D * 0.004 && x <= fd.to + D * 0.004) {
        const r = fd.carbs / Math.max(0.1, fd.to - fd.from);
        if (r > rateAtX) {
          rateAtX = r;
          active = 'food';
        }
      }
    });

    let took: number;
    [gut, took] = stepStomachBuffer(gut, prevIn, intake, cap * dt, i === 0);
    absorbed += took;
    prevIn = intake;

    // Same gut-buffer treatment as carbs above: the stomach can only pass fluid on to the gut at
    // FLUID_ABSORPTION_CAP_ML_H, so pouring faster than that doesn't get absorbed any faster — it
    // backs up in the stomach and comes through once the drinking rate drops back below the cap
    // (or, if the ride ends first, never counts at all).
    [fluidGut, took] = stepStomachBuffer(
      fluidGut,
      prevMl,
      ml,
      FLUID_ABSORPTION_CAP_ML_H * dt,
      i === 0,
    );
    mlAbsorbed += took;
    prevMl = ml;

    out.push({
      x,
      intake,
      absorbed,
      gut,
      ml,
      mlAbsorbed,
      need: target * (effX / tot),
      active,
      rate: 0,
      needRate: 0,
      fluidRate: 0,
      fluidNeed: totalFluidNeed * (effX / tot),
      fluidNeedRate: 0,
    });
  }

  // Exponential moving average (time constant ~30 min) instead of a fixed
  // backward window: a boxcar window has a hard trailing edge, so any past
  // intake spike falling out of it produces a fake bump with no current
  // cause. EMA decays past events smoothly, so it can't ring like that.
  const tau = 0.5;
  const alpha = dt > 0 ? 1 - Math.exp(-dt / tau) : 1;

  // Seed the EMA by simulating the pre-ride meal's own digestion (same cap,
  // same dt) back to when it was eaten, so the rate right at the start line
  // reflects how recently digestion actually caught up — continuous in
  // preMealCarbs, instead of preRideGut()'s single leftover-or-not value.
  let rateEma = 0;
  if (dt > 0) {
    let gutPre = route.preMealCarbs;
    const preSteps = Math.max(0, Math.round(route.preMealMinutes / 60 / dt));
    for (let k = 0; k < preSteps; k++) {
      const take = Math.min(gutPre, cap * dt);
      gutPre -= take;
      rateEma += alpha * (take / dt - rateEma);
    }
  }

  let needRateEma = 0;
  for (let i = 0; i <= N; i++) {
    // A zero-duration ride has no interval to take a rate over — rates stay 0, as in
    // causalSmoothRate below, instead of 0/0.
    if (i > 0 && dt > 0) {
      rateEma += alpha * ((out[i].absorbed - out[i - 1].absorbed) / dt - rateEma);
      needRateEma += alpha * ((out[i].need - out[i - 1].need) / dt - needRateEma);
    }
    out[i].rate = rateEma;
    out[i].needRate = needRateEma;
  }

  // fluidRate and fluidNeedRate deliberately skip the long (~30min) EMA above: `rate`/`needRate`
  // smooth real carb events (eating, gut digestion) that genuinely lag behind intake by that much
  // — water has no equivalent physiology, and `ml`/`fluidNeed` are both already smooth,
  // deterministic curves, so the long filter only added a fake "warm-up" curve at the start of the
  // ride with no physiological meaning (confirmed on a real deployed preview). But a *plain* raw
  // derivative isn't right either: it turns every fill boundary (a bottle running out, a new one
  // starting) into a perfectly vertical cliff, which looks broken even though the underlying event
  // is real (confirmed on the same preview, zoomed into one bottle's start/end).
  //
  // A *symmetric* (forward+backward averaged) filter was tried and rejected: it eases the curve
  // downward slightly *before* the fill boundary too, which is simply wrong — the bottle is still
  // full and being drunk right up to the boundary, so the rate must not start dropping until the
  // fill actually ends. It has to stay strictly causal (never react before the event happens).
  //
  // But a *single* forward-only EMA isn't quite right either: its steepest change lands
  // immediately at the very first step after the boundary, then eases off — an exponential decay,
  // not a rounded onset, so the top of the transition still reads as a small cliff. The fix is a
  // *cascaded* EMA — the same short filter applied twice in sequence, still 100% causal (each pass
  // only ever looks backward), but its step response starts at zero slope and eases into the
  // steepest part in the middle, then eases out — a proper S-curve onset instead of an instant jump.
  const fluidTau = 0.1; // ~6 minutes
  const fluidAlpha = dt > 0 ? 1 - Math.exp(-dt / fluidTau) : 1;
  function causalSmoothRate(cumulative: number[]): number[] {
    const n = cumulative.length;
    if (n < 2 || dt <= 0) return cumulative.map(() => 0);
    const raw = new Array<number>(n).fill(0);
    for (let i = 1; i < n; i++) raw[i] = (cumulative[i] - cumulative[i - 1]) / dt;

    // Index 0 has no interval behind it, so two different things land on it and they have to be
    // told apart. The *continuous* rate at the start of the ride is `raw[1]`, and using it as the
    // filter's resting state is what keeps a bottle poured from km 0 reading its full rate from the
    // first pixel instead of ramping up through a warm-up curve that means nothing (see above).
    // `cumulative[0]` is the other thing: fluid already swallowed at the start line — a bolus with
    // no interval to spread across. `fracFood` puts a product at `from = 0` wholly into sample 0,
    // so a cola drunk on the line used to disappear from this curve altogether: every later
    // difference is zero, and a resting state copied from `raw[1]` looks straight past it. It was
    // in `ml`, in the totals and in the rider's stomach, and only the rate chart pretended
    // otherwise. So it enters here as an impulse riding on the resting rate, which is exactly how
    // the same cola drunk a kilometre later enters at its own index — and the two now draw the
    // same bump.
    const resting = raw[1];
    raw[0] = resting + cumulative[0] / dt;

    // Both passes start *at* the resting rate and filter index 0 like any other, so with nothing at
    // the origin (`cumulative[0] === 0`, every ride that does not start with a swallow) the first
    // step is a no-op and the output is unchanged.
    const pass1 = new Array<number>(n);
    let ema = resting;
    for (let i = 0; i < n; i++) {
      ema += fluidAlpha * (raw[i] - ema);
      pass1[i] = ema;
    }

    const pass2 = new Array<number>(n);
    ema = resting;
    for (let i = 0; i < n; i++) {
      ema += fluidAlpha * (pass1[i] - ema);
      pass2[i] = ema;
    }

    return pass2;
  }

  const fluidRates = causalSmoothRate(out.map((p) => p.ml));
  const fluidNeedRates = causalSmoothRate(out.map((p) => p.fluidNeed));
  out.forEach((p, i) => {
    p.fluidRate = fluidRates[i];
    p.fluidNeedRate = fluidNeedRates[i];
  });

  return out;
}

/**
 * Coverage: of everything the ride demanded, how much did the rider actually have on board *at
 * the time it was demanded*. Each step credits what arrived (plus whatever recent surplus is
 * still carried) against what that step required, so carbs that show up when the need is long
 * past earn nothing — a plan cannot be back-loaded into a good score.
 *
 * Two things this deliberately does NOT do, both of which it used to:
 *
 * 1. It no longer integrates the EMA-smoothed `rate`/`needRate` pair. Those two exist to draw
 *    readable *curves*; as the basis for a *total* they were wrong twice over. The need EMA lags
 *    ~30 min, so its integral fell ~37 g short of a 241 g requirement and quietly shrank the
 *    denominator by ~18%. And the intake EMA is seeded with the pre-ride meal digesting before
 *    the start line (see samples()), which leaked into the numerator — an empty plan with an
 *    80 g pre-ride meal reported 35% covered while carrying literally nothing.
 * 2. It no longer divides by anything but the honest full requirement, so the result is bounded
 *    at 100 and can be read as a plain percentage of `target`.
 *
 * ## Why the surplus carries forward instead of expiring each step
 *
 * A step is `hrs/160` — about 90 seconds. Settling up that often, with no carry, does not measure
 * the plan at all; it measures the model's own internal seam. `need` is distributed by *effort per
 * distance* (a climb demands more per km), while this absorption model still assumes uniform time
 * per distance step (the flat-pace approximation documented in samples()). So on a climb step
 * `Δneed` alone can exceed what the gut can physically pass in 90 s (`absCap × dt`), and a strict
 * per-step `min()` burns that difference permanently through no fault of the plan. Measured on a
 * 100 km route with 4 × ±300 m rollers, that made coverage a constant of the elevation profile
 * with the plan factored out entirely: 300 g, 600 g and 1200 g of carbs all scored exactly 80%,
 * so green was unreachable no matter what the rider carried.
 *
 * Carrying a bounded surplus fixes that without going soft on timing. The bound is the point: an
 * *unlimited* carry would collapse to the plain sum ratio (any early surplus could pay for any
 * later need, and front-loading everything into hour one would score a perfect 100%). Capping it
 * at `COVERAGE_CARRY_MINUTES` of requirement says what the physiology says — the gut and the
 * immediately available glycogen pool absorb short-term unevenness, and nothing beyond that.
 *
 * The carry *damps* that seam rather than removing it, so the achievable ceiling still depends on
 * terrain. Measured with 10x the required carbs, so the plan can never be the limiter: flat and
 * any uniform-gradient climb reach 100, rolling 150-300 m reaches 97-99, a realistic alpine day
 * 93, two big cols 88. It degrades from there — a single sustained 2500-5000 m climb-and-descent
 * inside a 4 h ride tops out at 79-75, i.e. green becomes unreachable again. That combination is
 * physically implausible at the speeds involved, and longer rides recover on their own (the same
 * 2000 m climb reads 82 over 100 km and 94 over 200 km), so it is logged as a known limit rather
 * than fixed here. Removing it for real means dropping the flat-pace approximation in samples()
 * and making `dt` terrain-aware, which changes the chart too.
 */
export function rateStats(state: PlanState): RateStats {
  const S = samples(state);
  const hrs = totalHours(state.route);
  const target = hrs * cph(state.route);
  const carryCap = (cph(state.route) * COVERAGE_CARRY_MINUTES) / 60;
  let covered = 0;
  let surplus = 0;
  const creditSteps: { x: number; need: number; credit: number }[] = [];

  S.forEach((p, i) => {
    if (i > 0) {
      const available = p.absorbed - S[i - 1].absorbed + surplus;
      const need = p.need - S[i - 1].need;
      const credited = Math.min(available, need);
      covered += credited;
      surplus = Math.min(carryCap, available - credited);
      creditSteps.push({ x: p.x, need, credit: credited });
    }
  });

  return {
    // A ride that demands nothing is covered by definition — the same call hydrationPct makes for
    // zero sweat loss, rather than painting a red 0% on a plan with nothing to cover.
    //
    // Note this also covers "no ride entered yet": the store's default route is distance 0 /
    // speed 0, so a fresh install shows a green 100% here (desktop used to show 0% — mobile
    // already showed 100%, and unifying had to pick one). Kept deliberately, as the rider's call.
    //
    // Worth knowing what does and doesn't soften it, because the two layouts differ: mobile
    // prints a self-cancelling "0 / 0 g" right under the number, but the desktop card prints
    // "Requirement 0g" and "Planned 0 g" as two separate figures, alongside a recovery range
    // computed from body weight — so on desktop the green 100% is the loudest thing on an
    // otherwise empty plan. That is the weaker of the two cases; if this ever stops feeling
    // right, desktop is where it will show first.
    coverage: target > 0 ? Math.round((covered / target) * 100) : 100,
    coveredCarbs: covered,
    creditSteps,
    samples: S,
  };
}

type NumericSampleKey = {
  [K in keyof Sample]: Sample[K] extends number ? K : never;
}[keyof Sample];

export function valueAt(S: Sample[], D: number, x: number, key: NumericSampleKey): number {
  const N = S.length - 1;
  const f = Math.max(0, Math.min(1, x / D)) * N;
  const i = Math.min(N - 1, Math.floor(f));
  const a = S[i][key];
  const b = S[i + 1][key];
  return a + (b - a) * (f - i);
}

export function fmtHM(h: number): string {
  const m = Math.round(h * 60);
  return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0');
}

function xu(route: RouteInput, xUnit: XUnit): XUnit | 'time' {
  return route.mode === 'time' ? 'time' : xUnit;
}

export function fmtX(km: number, withUnit: boolean, route: RouteInput, xUnit: XUnit): string {
  if (xu(route, xUnit) === 'km') return Math.round(km) + (withUnit ? ' km' : '');
  return fmtHM(timeAtDistance(route, km)) + (withUnit ? ' h' : '');
}

export function rangeLabel(
  a: number,
  b: number,
  point: boolean,
  route: RouteInput,
  xUnit: XUnit,
): string {
  if (point) return fmtX(a, true, route, xUnit);
  return fmtX(a, false, route, xUnit) + '–' + fmtX(b, true, route, xUnit);
}

export interface PlanSummary {
  target: number;
  izoCarbs: number;
  gelCarbs: number;
  foodCarbs: number;
  /** `izoCarbs + gelCarbs + foodCarbs` plus any pre-ride meal still undigested at the start line
   *  (see `preRideGut`) — not the raw pre-meal figure, which mostly digests before clipping in.
   *  Everything downstream that grades or displays "what's planned" (the Planned line,
   *  `carbPlannedRateGph`, the overshoot check) reads this, so it has to include what actually
   *  rides into the ride, not just what's on the bike. */
  totalCarbs: number;
  fluidPlanned: number;
  sweatLoss: number;
  /** Sweat loss actually replaced, as a percentage — the bar's headline figure. Purely a
   *  *display* number: what the badge grades, and what decides its colour, is `waterBalancePct`.
   *  Capped by absorption, so on a hot ride it cannot reach 100 whatever the rider pours. */
  hydrationPct: number;
  /** Signed net water balance as % of body mass — see `waterBalancePct`. */
  waterBalancePct: number;
  coverage: number;
  /** Grams counted toward `coverage` — pair this with `target` when showing the ratio in grams.
   *  Not the same as `absorbedTotal`, which ignores whether a gram arrived when it was needed. */
  coveredCarbs: number;
  /** See `RateStats.creditSteps` — autoplan's shape input, not shown in the app. */
  creditSteps: { x: number; need: number; credit: number }[];
  /** Highest the gut's carb backlog gets over the ride, in grams — `planExtras().gutPeak.g`, read
   *  off the same samples so autoplan can rank on it without simulating the ride twice. */
  gutPeakG: number;
  /** `coveredCarbs` averaged over the ride — the number `coverageStatus` actually grades and
   *  colours the badge from. Deliberately not `totalCarbs / hrs`: that would drift from the badge
   *  on a plan whose timing doesn't match its need (front-loaded carbs, a big pre-ride meal), and
   *  showing a rate next to a colour it doesn't explain is worse than showing no rate at all. */
  carbRateGph: number;
  /** `totalCarbs` averaged over the ride — uncapped by need, unlike `carbRateGph`, so it's the one
   *  that can actually exceed `carbAbsCapGph` and drive `coverageStatus`'s 'over' tier. */
  carbPlannedRateGph: number;
  /** `target / hrs` — the rider's own need, as a rate. What `coverageStatus` caps at
   *  `CARB_PLATEAU_GPH` before grading `carbRateGph` against it. */
  carbTargetGph: number;
  /** The rider's own gut ceiling for this mix/intensity — `absCap()`, in g/h. What
   *  `carbPlannedRateGph` is checked against for overshoot. */
  carbAbsCapGph: number;
  absorbedTotal: number;
  /** Fluid that actually cleared the stomach over the whole ride, capped at
   *  `FLUID_ABSORPTION_CAP_ML_H` — what `hydrationPct` is based on. Not the same as `fluidPlanned`,
   *  which is the raw volume poured and can be higher if it was poured faster than the gut can
   *  pass it on. */
  fluidAbsorbedTotal: number;
}

export function planSummary(state: PlanState): PlanSummary {
  const { route, mix, gear, fills, foods } = state;
  const hrs = totalHours(route);
  const target = hrs * cph(route);

  const izoCarbs = fills
    .filter((f) => f.content === 'izo')
    .reduce((a, f) => a + carbsFill(f, gear, mix), 0);
  const gelCarbs = fills
    .filter((f) => f.content === 'gel')
    .reduce((a, f) => a + carbsFill(f, gear, mix), 0);
  const foodCarbs = foods.reduce((a, f) => a + f.carbs, 0);
  const cap = absCap(mix, izoCarbs, gelCarbs, route.intensity);
  // Not the raw preMealCarbs: what actually rides into the ride is whatever's still undigested at
  // the start line (see preRideGut) — the rest was breakfast, already gone before clipping in.
  // absorbedTotal/coveredCarbs have credited this same residual all along; totalCarbs used to miss
  // it, so a plan carrying nothing on the bike could still look empty while scoring on it anyway.
  const preMealResidual = preRideGut(route);
  const totalCarbs = izoCarbs + gelCarbs + foodCarbs + preMealResidual;

  const fluidPlanned =
    fills.filter((f) => f.content !== 'gel').reduce((a, f) => a + volOf(f, gear), 0) +
    foods.reduce((a, f) => a + (f.ml || 0), 0);
  const sweatLoss = Math.round(sweat(route) * hrs);
  // A ride that costs no sweat is covered by definition; every other ride gets the plain ratio.
  // This used to answer a flat 100 below the short-ride buffer gate, which is how a minute of
  // extra ride time flipped the badge from 100% and green to 0% and red — the tolerance now lives
  // in `hydrationStatus`, where it can be continuous, so nothing here needs to lie.
  const { coverage, coveredCarbs, creditSteps, samples: S } = rateStats(state);
  const fluidAbsorbedTotal = S[S.length - 1].mlAbsorbed;
  const hydrationPct = sweatLoss > 0 ? Math.round((fluidAbsorbedTotal / sweatLoss) * 100) : 100;

  return {
    target,
    izoCarbs,
    gelCarbs,
    foodCarbs,
    totalCarbs,
    fluidPlanned,
    sweatLoss,
    hydrationPct,
    waterBalancePct: waterBalancePct({ sweatLoss, fluidPlanned, weight: route.weight }),
    coverage,
    coveredCarbs,
    creditSteps,
    gutPeakG: S.reduce((m, p) => Math.max(m, p.gut), 0),
    carbRateGph: hrs > 0 ? coveredCarbs / hrs : 0,
    carbPlannedRateGph: hrs > 0 ? totalCarbs / hrs : 0,
    carbTargetGph: hrs > 0 ? cph(route) : 0,
    carbAbsCapGph: cap,
    absorbedTotal: S[S.length - 1].absorbed,
    fluidAbsorbedTotal,
  };
}

export interface RecoveryCarbs {
  min: number;
  max: number;
}

const RECOVERY_CARBS_MIN_G_PER_KG = 1.0;
const RECOVERY_CARBS_MAX_G_PER_KG = 1.2;

/**
 * Recommended carbs to eat in the first ~30 min after finishing a ride, per
 * common sports-nutrition guidance of 1.0–1.2 g/kg body weight. Shown as a
 * range (not a single midpoint) since the source guidance itself is a range
 * and rounding to one number would imply false precision.
 */
export function recoveryCarbs(weightKg: number): RecoveryCarbs {
  return {
    min: Math.round(weightKg * RECOVERY_CARBS_MIN_G_PER_KG),
    max: Math.round(weightKg * RECOVERY_CARBS_MAX_G_PER_KG),
  };
}

export interface PlanExtras {
  gutPeak: { g: number; x: number };
  refillTotal: number;
  gelPortions: number;
}

export function planExtras(state: PlanState): PlanExtras {
  const { gear, fills } = state;
  const { samples: S } = rateStats(state);

  let gutPeak = { g: 0, x: 0 };
  S.forEach((p) => {
    if (p.gut > gutPeak.g) gutPeak = { g: p.gut, x: p.x };
  });

  const refillTotal = gear.reduce(
    (a, g) => a + Math.max(0, fills.filter((f) => f.gid === g.gid).length - 1),
    0,
  );
  const gelPortions = fills
    .filter((f) => f.content === 'gel')
    .reduce((a, f) => a + partsOf(f, gear), 0);

  return { gutPeak, refillTotal, gelPortions };
}

export { FLUID_ABSORPTION_CAP_ML_H };
