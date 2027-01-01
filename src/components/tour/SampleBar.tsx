import { useEffect, type CSSProperties } from 'react';
import { carbsFill, preRideGut, totalHours } from '../../domain/fuel';
import { track } from '../../conversions';
import { shouldOpenSetup } from '../onboarding/onboardingFlow';
import { t } from '../../i18n/strings';
import { linkedRideStop, useAppStore } from '../../store/appStore';
import { tourGhostBtn, tourPrimaryBtn } from './tourStyles';

/**
 * Shown while the tour's sample plan stands in for the rider's own (plan 2.2), so it is never
 * mistaken for theirs, and so "Restore my plan" is still there after Skip or "Keep exploring".
 */
export function SampleBar({ style }: { style?: CSSProperties }) {
  const startingFresh = useAppStore(
    (s) =>
      s.ui.directRide &&
      s.preTourDoc &&
      !s.preTourDoc.fills.length &&
      !s.preTourDoc.foods.length &&
      !s.preTourDoc.shops.length &&
      !totalHours(s.preTourDoc.route),
  );
  const breakdown = useAppStore((s) => {
    if (!s.ui.directRide || !s.preTourDoc) return null;
    const packed =
      s.fills.reduce((g, f) => g + carbsFill(f, s.gear, s.mix), 0) +
      s.foods.reduce((g, f) => g + f.carbs, 0);
    return t(s.ui.lang)
      .rideCarbs.replace('{packed}', String(Math.round(packed)))
      .replace('{meal}', String(Math.round(preRideGut(s.route))));
  });
  const stop = useAppStore(linkedRideStop);
  const updateShop = useAppStore((s) => s.updateShop);
  const active = useAppStore((s) => s.preTourDoc !== null && s.ui.tourStep === null);
  const lang = useAppStore((s) => s.ui.lang);
  const restorePreTourPlan = useAppStore((s) => s.restorePreTourPlan);
  const dismissSample = useAppStore((s) => s.dismissSample);
  // The setup dialog opens on a delay after the welcome or tour closes.
  // Wait for that decision, and for a foreground tab, before counting exposure.
  const exposed = useAppStore(
    (s) =>
      // Saving setup accepts the sample (clearing preTourDoc) but leaves its plan visible.
      (s.preTourDoc !== null || s.ui.tourDemoFid !== null) &&
      s.ui.tourStep === null &&
      !s.ui.distanceIntro &&
      !s.ui.setupOpen &&
      (s.ui.directRide || !shouldOpenSetup(s.ui.onboardingVersion)) &&
      !s.ui.panel &&
      !s.ui.routeSheet,
  );
  useEffect(() => {
    if (!exposed) return;
    const visible = () => {
      if (document.visibilityState === 'visible') track('sample_visible');
    };
    const frame = requestAnimationFrame(visible);
    document.addEventListener('visibilitychange', visible);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', visible);
    };
  }, [exposed]);
  if (!active) return null;
  const strings = t(lang);

  return (
    <div
      role="status"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 10,
        width: '100%',
        boxSizing: 'border-box',
        padding: '9px 12px',
        borderRadius: 12,
        background: 'var(--status-partial-bg)',
        border: '1px solid var(--border)',
        fontSize: 12.5,
        fontWeight: 600,
        ...style,
      }}
    >
      <span>
        {strings.sampleBarText}
        {breakdown && (
          <>
            <br />
            {breakdown}
          </>
        )}
      </span>
      {stop && (
        <label style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          {strings.rideRefill}
          <select
            style={tourGhostBtn}
            value={stop.at}
            onChange={(e) => updateShop(stop.id, { at: Number(e.target.value) })}
          >
            {[...new Set([30, 40, 50, 60, 70, stop.at])]
              .sort((a, b) => a - b)
              .map((km) => (
                <option key={km} value={km}>
                  {km} km
                </option>
              ))}
          </select>
        </label>
      )}
      <span style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button type="button" onClick={dismissSample} style={tourGhostBtn}>
          {strings.sampleBarKeep}
        </button>
        <button type="button" onClick={restorePreTourPlan} style={tourPrimaryBtn}>
          {startingFresh ? strings.rideStartOwn : strings.tourRestore}
        </button>
      </span>
    </div>
  );
}
