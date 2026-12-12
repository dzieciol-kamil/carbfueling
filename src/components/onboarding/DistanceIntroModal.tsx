import { useEffect, useRef } from 'react';
import { distanceTotals, presetForPath } from '../../domain/distancePresets';
import { t } from '../../i18n/strings';
import { distanceCopy } from '../../landing/distanceCopy';
import { useAppStore } from '../../store/appStore';
import { tourGhostBtn, tourPrimaryBtn } from '../tour/tourStyles';

/**
 * The welcome on a distance page (`/planner/100km/`): what the sample plan below is and is not.
 * Its headline and totals come from `distanceCopy`, the same function that writes them into the
 * page's static HTML, so a search result and this modal quote identical numbers.
 */
export function DistanceIntroModal() {
  const open = useAppStore((s) => s.ui.distanceIntro);
  const lang = useAppStore((s) => s.ui.lang);
  const close = useAppStore((s) => s.closeDistanceIntro);
  const startTour = useAppStore((s) => s.startTour);
  const preset = presetForPath(location.pathname);
  const primary = useRef<HTMLButtonElement>(null);
  const shown = open && preset !== null;

  // Keyboard users land on the way in, and Escape is the way out.
  useEffect(() => {
    if (!shown) return;
    primary.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shown, close]);

  if (!shown || !preset) return null;
  const strings = t(lang);
  const { h1, summary } = distanceCopy(lang, preset, distanceTotals(preset));
  const bodyStyle = { margin: 0, fontSize: 13, lineHeight: 1.55, color: 'var(--ink-soft)' };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        onClick={close}
        style={{ position: 'absolute', inset: 0, background: 'rgba(18,20,18,0.55)' }}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="distance-intro-title"
        style={{
          position: 'relative',
          width: 400,
          maxWidth: 'calc(100vw - 28px)',
          maxHeight: 'calc(100vh - 28px)',
          overflowY: 'auto',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 14,
          padding: '18px 20px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.22)',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          boxSizing: 'border-box',
        }}
      >
        <h1 id="distance-intro-title" style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
          {h1}
        </h1>
        <p style={{ ...bodyStyle, fontWeight: 600, color: 'var(--ink)' }}>{summary}</p>
        <p style={bodyStyle}>{strings.distanceBody1}</p>
        <p style={bodyStyle}>{strings.distanceBody2}</p>
        <p style={bodyStyle}>{strings.distanceBody3}</p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 8 }}>
          <button
            onClick={() => {
              close();
              startTour();
            }}
            style={tourGhostBtn}
          >
            {strings.distanceStartTour}
          </button>
          <button ref={primary} onClick={close} style={tourPrimaryBtn}>
            {strings.distanceToPlanner}
          </button>
        </div>
      </div>
    </div>
  );
}
