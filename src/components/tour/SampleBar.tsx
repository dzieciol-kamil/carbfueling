import { useEffect, type CSSProperties } from 'react';
import { track } from '../../conversions';
import { shouldOpenSetup } from '../onboarding/onboardingFlow';
import { t } from '../../i18n/strings';
import { useAppStore } from '../../store/appStore';
import { tourGhostBtn, tourPrimaryBtn } from './tourStyles';

/**
 * Shown while the tour's sample plan stands in for the rider's own (plan 2.2), so it is never
 * mistaken for theirs, and so "Restore my plan" is still there after Skip or "Keep exploring".
 */
export function SampleBar({ style }: { style?: CSSProperties }) {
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
      !shouldOpenSetup(s.ui.onboardingVersion) &&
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
      <span>{strings.sampleBarText}</span>
      <span style={{ display: 'flex', gap: 8 }}>
        <button type="button" onClick={dismissSample} style={tourGhostBtn}>
          {strings.sampleBarKeep}
        </button>
        <button type="button" onClick={restorePreTourPlan} style={tourPrimaryBtn}>
          {strings.tourRestore}
        </button>
      </span>
    </div>
  );
}
