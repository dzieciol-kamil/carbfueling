import { DISTANCE_PRESETS } from '../domain/distancePresets';
import { t, type Lang } from '../i18n/strings';
import { appHref } from '../urls';

export default function DistanceLinks({ lang }: { lang: Lang }) {
  const label = t(lang).distanceExamples;
  return (
    <nav aria-label={label} style={{ fontSize: 14, fontWeight: 600 }}>
      {label}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 8,
          marginTop: 10,
        }}
      >
        {DISTANCE_PRESETS.filter((p) => p.langs.includes(lang)).map((p) => (
          <a
            key={p.slug}
            href={appHref(lang) + p.slug + '/'}
            style={{
              borderRadius: 999,
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              color: 'inherit',
              padding: '10px 12px',
              whiteSpace: 'nowrap',
            }}
          >
            {p.display} {p.unit}
          </a>
        ))}
      </div>
    </nav>
  );
}
