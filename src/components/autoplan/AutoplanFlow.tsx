import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { replaces } from '../../domain/autoplan/run';
import type { AutoplanMessage } from '../../domain/autoplan/run';
import type { Score } from '../../domain/autoplan/score';
import type { FoodSelectionEntry } from '../../domain/autoplan/types';
import { totalHours } from '../../domain/fuel';
import type { RouteInput } from '../../domain/types';
import { t } from '../../i18n/strings';
import { autoplanInput, autoplanStopRules, useAppStore } from '../../store/appStore';
import { planHistory } from '../../store/planHistory';
import { WandIcon } from '../ui/planIcons';
import { DEFAULT_AUTOPLAN_OPTIONS, type AutoplanOptions } from './autoplanOptions';
import { AutoplanPreflightModal } from './AutoplanPreflightModal';
import { AutoplanThinkingModal } from './AutoplanThinkingModal';

type Phase = 'idle' | 'preflight' | 'thinking' | 'appliedNote';

/** Owner's hard stop (2026-09-24): after this the search ends as if it had finished on its own —
 *  the best plan so far stays on the chart. The 194 km pacing kit is ~89M points at a few hundred
 *  a second per worker, so it would not. */
export const THINKING_LIMIT_MS = 5 * 60_000;

/** More workers than this stops paying for the memory and start-up each one costs. */
const MAX_WORKERS = 8;

/**
 * How many workers share a run (each searches its own share of the space — see `Share` in
 * exhaustive.ts): one per core the browser reports, less one left to the page, which keeps the
 * thinking window's animation smooth. A browser that does not say gets one, as before.
 */
export function workerCount(cores: number | undefined): number {
  return Math.max(1, Math.min(MAX_WORKERS, (cores ?? 2) - 1));
}

/** Where the thinking modal lands once the run ends — by `done`, the time limit, a worker error or
 *  Cancel. With no plan posted yet (Cancel during the climb) the chart is untouched, so there is
 *  nothing to announce. `gate` is part of the contract but doesn't change the answer today: the
 *  applied note itself picks its short-ride wording from the gate at render time. */
export function finishPhase(received: boolean, _gate: 'shortRide' | 'ready'): Phase {
  return received ? 'appliedNote' : 'idle';
}

/** How much longer the modal stays up so it never flashes: at least one second in total. */
export function holdMs(startedAt: number, now: number): number {
  return Math.max(0, 1000 - (now - startedAt));
}

/** A soft green — the carb and hydration badges' own "good" — so the one button that plans for the
 *  rider stands out from the plain ones around it. */
const ACCENT_BORDER = '1px solid color-mix(in srgb, var(--status-good-fg) 35%, transparent)';

const desktopButtonStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 7,
  border: ACCENT_BORDER,
  background: 'var(--status-good-bg)',
  borderRadius: 999,
  padding: '7px 12px',
  fontFamily: 'Archivo, sans-serif',
  fontSize: 12,
  fontWeight: 600,
  color: 'var(--status-good-fg)',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};

const mobileButtonStyle: CSSProperties = {
  border: ACCENT_BORDER,
  borderRadius: 999,
  padding: '6px 11px',
  fontFamily: 'Archivo, sans-serif',
  fontSize: 11,
  fontWeight: 600,
  color: 'var(--status-good-fg)',
  background: 'var(--status-good-bg)',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};

/** Nothing to plan yet: the button stays put and says why instead of disappearing on the rider. */
const disabledStyle: CSSProperties = { opacity: 0.45, cursor: 'default' };

function noteStyle(variant: 'desktop' | 'mobile'): CSSProperties {
  return {
    position: 'fixed',
    left: '50%',
    // Mobile's bottom tab bar (MobileApp.tsx) sits below the content in normal
    // flow, not as a fixed overlay — clear it explicitly so the toast doesn't
    // cover its icons.
    bottom: variant === 'mobile' ? 76 : 20,
    transform: 'translateX(-50%)',
    zIndex: 210,
    // Without a width, `left: 50%` leaves the note only the right half of the screen to fit in.
    width: 'max-content',
    maxWidth: 'calc(100vw - 28px)',
    background: 'var(--selected-bg)',
    color: 'var(--on-brand)',
    borderRadius: 12,
    padding: '10px 14px',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    fontSize: 12.5,
    boxShadow: '0 14px 34px rgba(0,0,0,0.28)',
    overflow: 'hidden',
  };
}

/** How long the applied note stays up on its own. */
const APPLIED_NOTE_MS = 8000;

/**
 * A thin light strip along the note's top edge that runs out right to left, then closes it: it
 * draws the eye to a note at the bottom of the screen that was easy to miss, and saves the click
 * on OK. `paused` holds it while the note is hovered or focused, so nobody is cut off mid-read.
 */
function CountdownBar({
  durationMs,
  paused,
  onDone,
}: {
  durationMs: number;
  paused: boolean;
  onDone: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const anim = useRef<Animation | null>(null);
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const a = el.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], {
      duration: durationMs,
      easing: 'linear',
      fill: 'forwards',
    });
    anim.current = a;
    a.finished.then(
      () => done.current(),
      () => {},
    );
    return () => a.cancel();
  }, [durationMs]);
  useEffect(() => {
    if (paused) anim.current?.pause();
    else anim.current?.play();
  }, [paused]);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'absolute',
        // One pixel in from the edge, so it doesn't melt into the page behind the note.
        top: 1,
        left: 0,
        right: 0,
        height: 3,
        background: 'rgba(255,255,255,0.85)',
        transformOrigin: 'left',
      }}
    />
  );
}

/**
 * Whether there is a ride here to plan at all.
 *
 * `totalHours` answers 0 for a route nobody has finished describing — a distance without a speed,
 * a clock with nothing on it — and the app starts every session that way. That zero is "unknown",
 * not "under an hour", and the two want opposite answers: one waits for the rider, the other plans
 * water and calls it a day.
 */
export function autoplanGate(route: RouteInput): 'noDuration' | 'shortRide' | 'ready' {
  const hours = totalHours(route);
  if (hours <= 0) return 'noDuration';
  return hours < 1 ? 'shortRide' : 'ready';
}

/**
 * Whether a second run has something of the rider's to destroy — drives the pre-flight modal's
 * inline "this replaces your plan" note, not a separate confirmation step.
 *
 * The stops from the last run count too — they are the part he is likeliest to have kept, being
 * real stops on his map. Read only the fills and foods and a rider who cleared those by hand gets
 * no note and loses his stops without being told. His own stops raise no question: nothing ever
 * removes those on their account.
 */
export function needsReplaceConfirm(plan: {
  fills: unknown[];
  foods: unknown[];
  shops: { autoCreated?: boolean }[];
}): boolean {
  return (
    plan.fills.length > 0 ||
    plan.foods.length > 0 ||
    plan.shops.some((sh) => sh.autoCreated === true)
  );
}

/** What a caller-drawn trigger gets (see `renderTrigger`): the action, whether it can run yet and
 *  why not, and the autoplan button's own green look for the variant. */
export type AutoplanTrigger = {
  start: () => void;
  disabled: boolean;
  title?: string;
  style: CSSProperties;
};

/**
 * `renderTrigger` replaces the button with one the caller draws — the phone's "Plan" menu, whose
 * first item starts a run — while the modals and the run itself stay here.
 */
export function AutoplanFlow({
  variant,
  renderTrigger,
}: {
  variant: 'desktop' | 'mobile';
  renderTrigger?: (trigger: AutoplanTrigger) => ReactNode;
}) {
  const lang = useAppStore((s) => s.ui.lang);
  const route = useAppStore((s) => s.route);
  const fills = useAppStore((s) => s.fills);
  const foods = useAppStore((s) => s.foods);
  const foodLib = useAppStore((s) => s.foodLib);
  const gear = useAppStore((s) => s.gear);
  const shops = useAppStore((s) => s.shops);
  const insertAutoplan = useAppStore((s) => s.insertAutoplan);
  const openPanel = useAppStore((s) => s.openPanel);
  const setTab = useAppStore((s) => s.setTab);
  const strings = t(lang);
  const [phase, setPhase] = useState<Phase>('idle');
  // Hover or keyboard focus on the applied note holds its countdown.
  const [noteHeld, setNoteHeld] = useState(false);
  useEffect(() => {
    if (phase !== 'appliedNote') setNoteHeld(false);
  }, [phase]);
  const gate = autoplanGate(route);

  // One run at a time. `runId` is bumped whenever a run ends (done, limit, error, Cancel,
  // unmount), so anything its workers or timers still deliver afterwards is recognised and ignored.
  const runId = useRef(0);
  const workers = useRef<Worker[]>([]);
  const limitTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const holdingHistory = useRef(false);
  const received = useRef(false);

  // Cancel's own setPhase (below) must be the last word on phase — a hold timer armed by a
  // `finish()` that raced it can't be left to fire later and overwrite that with `appliedNote`.
  function stopWorker() {
    // A run is one step of the plan's history however many plans it inserts (planHistory.ts).
    if (holdingHistory.current) {
      holdingHistory.current = false;
      planHistory.release();
    }
    runId.current++;
    workers.current.forEach((w) => w.terminate());
    workers.current = [];
    clearTimeout(limitTimer.current);
    clearTimeout(holdTimer.current);
  }

  useEffect(() => stopWorker, []);

  function run(selection: FoodSelectionEntry[], options: AutoplanOptions) {
    const runGate = gate === 'shortRide' ? 'shortRide' : 'ready';
    stopWorker();
    planHistory.hold();
    holdingHistory.current = true;
    const id = runId.current;
    const startedAt = performance.now();
    received.current = false;

    // Done, the time limit and a worker failure all end the same way: the best plan so far
    // stays, and the modal holds for its minimum second. onerror/onmessageerror cover what
    // runAutoplan's own `finally` can't — e.g. the worker module failing to load at all.
    const finish = () => {
      if (runId.current !== id) return;
      stopWorker();
      holdTimer.current = setTimeout(
        () => setPhase(finishPhase(received.current, runGate)),
        holdMs(startedAt, performance.now()),
      );
    };

    // Each worker searches its own share and posts what beats its own best; `replaces` keeps only
    // what beats the plan already on the chart, so the run ends on the plan a single worker would
    // have. The run is done when the last of them is.
    const count = workerCount(navigator.hardwareConcurrency);
    let running = count;
    let shown: { score: Score; order: number } | null = null;
    const onMessage = (e: MessageEvent<AutoplanMessage>) => {
      if (runId.current !== id) return;
      if (e.data.type === 'plan') {
        if (!replaces(e.data, shown)) return;
        shown = e.data;
        insertAutoplan(e.data.result, options);
        received.current = true;
      } else if (--running === 0) {
        finish();
      }
    };
    workers.current = Array.from({ length: count }, () => {
      const w = new Worker(new URL('../../domain/autoplan/autoplan.worker.ts', import.meta.url), {
        type: 'module',
      });
      w.onmessage = onMessage;
      w.onerror = finish;
      w.onmessageerror = finish;
      return w;
    });
    limitTimer.current = setTimeout(finish, THINKING_LIMIT_MS);

    setPhase('thinking');
    const now = useAppStore.getState();
    const input = {
      state: autoplanInput(now, options),
      selection,
      rules: autoplanStopRules(now, options),
    };
    workers.current.forEach((w, index) => w.postMessage({ ...input, share: { index, count } }));
  }

  function cancelThinking() {
    // No minimum hold here: the rider asked to stop, so the modal goes at once.
    stopWorker();
    setPhase(finishPhase(received.current, gate === 'shortRide' ? 'shortRide' : 'ready'));
  }

  function handleTrigger() {
    // The button sits behind the thinking overlay but isn't visually disabled while it runs, so a
    // keyboard user tabbing past it could otherwise fire a second run mid-flight.
    if (phase === 'thinking') return;
    if (gate === 'shortRide') {
      // Nothing here to ask about: carbs never enter a plan this short (autoplanGate), so the
      // pre-flight screen would only cover blocks that don't apply. A previous run's own stops
      // are always replaced — see autoplanOptions.ts — the rider's own stops are never touched.
      run([], DEFAULT_AUTOPLAN_OPTIONS);
      return;
    }
    setPhase('preflight');
  }

  function openGear() {
    setPhase('idle');
    if (variant === 'desktop') openPanel('gear');
    else setTab('gear');
  }

  function openFood() {
    setPhase('idle');
    if (variant === 'desktop') openPanel('food');
    else setTab('food');
  }

  const baseStyle = variant === 'desktop' ? desktopButtonStyle : mobileButtonStyle;
  const disabledTitle = gate === 'noDuration' ? strings.autoplanNeedsDuration : undefined;

  return (
    <>
      {renderTrigger ? (
        renderTrigger({
          start: handleTrigger,
          disabled: gate === 'noDuration',
          title: disabledTitle,
          style: baseStyle,
        })
      ) : (
        <button
          type="button"
          onClick={handleTrigger}
          disabled={gate === 'noDuration'}
          title={disabledTitle}
          style={gate === 'noDuration' ? { ...baseStyle, ...disabledStyle } : baseStyle}
        >
          {variant === 'desktop' && <WandIcon />}
          <span>{strings.autoplanButton} (beta)</span>
        </button>
      )}

      {phase === 'preflight' && (
        <AutoplanPreflightModal
          variant={variant}
          route={route}
          gear={gear}
          shops={shops}
          foodLib={foodLib}
          lang={lang}
          showReplaceNote={needsReplaceConfirm({ fills, foods, shops })}
          onOpenGear={openGear}
          onOpenFood={openFood}
          onCancel={() => setPhase('idle')}
          onConfirm={(selection, options) => {
            // Previous-run stops are always replaced now — re-running is what that means (see
            // autoplanOptions.ts). Only the rider's own stops are governed by options.stopsMode.
            run(selection, options);
          }}
        />
      )}

      {phase === 'thinking' && (
        <AutoplanThinkingModal lang={lang} sport={route.sport} onCancel={cancelThinking} />
      )}

      {phase === 'appliedNote' && (
        <div
          role="status"
          style={noteStyle(variant)}
          onPointerEnter={() => setNoteHeld(true)}
          onPointerLeave={() => setNoteHeld(false)}
          onFocus={() => setNoteHeld(true)}
          onBlur={() => setNoteHeld(false)}
        >
          <CountdownBar
            durationMs={APPLIED_NOTE_MS}
            paused={noteHeld}
            onDone={() => setPhase('idle')}
          />
          <span>
            {gate === 'shortRide' ? strings.autoplanShortRideNote : strings.autoplanAppliedNote}
          </span>
          <button
            onClick={() => setPhase('idle')}
            style={{
              border: 'none',
              background: 'rgba(255,255,255,0.16)',
              color: 'var(--on-brand)',
              borderRadius: 8,
              padding: '5px 10px',
              fontSize: 11,
              fontWeight: 700,
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            {strings.autoplanAppliedDismiss}
          </button>
        </div>
      )}
    </>
  );
}
