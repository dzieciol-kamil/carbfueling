import { describe, expect, test } from 'vitest';
import { parseGpxXml } from './gpx';

function trkGpx(points: { lat: number; lon: number; ele: number }[]): string {
  const body = points
    .map((p) => `<trkpt lat="${p.lat}" lon="${p.lon}"><ele>${p.ele}</ele></trkpt>`)
    .join('\n');
  return `<?xml version="1.0"?><gpx><trk><trkseg>${body}</trkseg></trk></gpx>`;
}

function linePoints(n: number) {
  return Array.from({ length: n }, (_, i) => ({ lat: 50 + i * 0.01, lon: 19, ele: 100 + i * 10 }));
}

describe('parseGpxXml', () => {
  test('refuses a track longer than a saved plan can hold', () => {
    const zigzag = (n: number) =>
      trkGpx(Array.from({ length: n }, (_, i) => ({ lat: i % 2 ? 80 : -80, lon: 19, ele: 0 })));
    // Each leg is 160 degrees of latitude, about 17 800 km.
    expect(() => parseGpxXml(zigzag(8))).toThrow('too long');
  });

  test('resamples elevation to 401 points spanning the track', () => {
    const result = parseGpxXml(trkGpx(linePoints(8)));
    expect(result.ele).toHaveLength(401);
    expect(result.ele[0]).toBeCloseTo(100, 6);
    expect(result.ele[400]).toBeCloseTo(170, 6);
    expect(result.distanceKm).toBeGreaterThan(1);
  });

  test('falls back to rtept when no trkpt is present', () => {
    const body = linePoints(8)
      .map((p) => `<rtept lat="${p.lat}" lon="${p.lon}"><ele>${p.ele}</ele></rtept>`)
      .join('\n');
    const xml = `<?xml version="1.0"?><gpx><rte>${body}</rte></gpx>`;
    const result = parseGpxXml(xml);
    expect(result.ele).toHaveLength(401);
    expect(result.ele[0]).toBeCloseTo(100, 6);
  });

  test('throws when there are too few points', () => {
    expect(() => parseGpxXml(trkGpx(linePoints(3)))).toThrow();
  });

  test('throws on malformed XML with no usable points', () => {
    expect(() => parseGpxXml('<not-gpx></not-gpx>')).toThrow();
  });

  test('parses a large degenerate file (unclosed trkpt tags) in roughly linear time', () => {
    function degenerateGpx(unclosedTags: number): string {
      const junk = '<trkpt lat="50.0" lon="19.0">'.repeat(unclosedTags);
      const valid = linePoints(8)
        .map((p) => `<trkpt lat="${p.lat}" lon="${p.lon}"><ele>${p.ele}</ele></trkpt>`)
        .join('');
      return `<?xml version="1.0"?><gpx><trk><trkseg>${junk}${valid}</trkseg></trk></gpx>`;
    }

    const small = degenerateGpx(35_000); // ~1 MB
    const large = degenerateGpx(280_000); // ~8 MB, 8x small

    parseGpxXml(small); // warm up the JIT before timing
    const t0 = performance.now();
    parseGpxXml(small);
    const smallMs = performance.now() - t0;

    const t1 = performance.now();
    parseGpxXml(large);
    const largeMs = performance.now() - t1;

    // Linear parsing scales ~8x with the input; a generous 25x ceiling still
    // catches quadratic/catastrophic-backtracking blowup (~64x) while tolerating
    // timer noise on small, sub-millisecond durations.
    expect(largeMs).toBeLessThan(Math.max(smallMs * 25, 200));
  });
});

describe('parseGpxXml on valid files written another way', () => {
  const wrap = (body: string) =>
    `<?xml version="1.0"?><gpx><trk><trkseg>${body}</trkseg></trk></gpx>`;

  test('reads points without elevation written as self-closing tags', () => {
    const xml = wrap(
      linePoints(8)
        .map((p) => `<trkpt lat="${p.lat}" lon="${p.lon}"/>`)
        .join(''),
    );
    expect(parseGpxXml(xml).distanceKm).toBeCloseTo(parseGpxXml(trkGpx(linePoints(8))).distanceKm);
  });

  test('a self-closing point does not swallow the one after it', () => {
    const [first, ...rest] = linePoints(9);
    const xml = wrap(
      `<trkpt lat="${first.lat}" lon="${first.lon}" />` +
        rest
          .map((p) => `<trkpt lat="${p.lat}" lon="${p.lon}"><ele>${p.ele}</ele></trkpt>`)
          .join(''),
    );
    expect(parseGpxXml(xml).distanceKm).toBeCloseTo(parseGpxXml(trkGpx(linePoints(9))).distanceKm);
  });

  test('reads attributes in single quotes', () => {
    const xml = trkGpx(linePoints(8)).replace(/"/g, "'");
    expect(parseGpxXml(xml)).toEqual(parseGpxXml(trkGpx(linePoints(8))));
  });

  test('a point without elevation takes the last known one instead of dropping to sea level', () => {
    const points = linePoints(10).map((p) => ({ ...p, ele: 500 }));
    const xml = trkGpx(points)
      .split('\n')
      .map((line, i) => (i === 0 || i === 5 ? line.replace(/<ele>.*<\/ele>/, '') : line))
      .join('\n');
    const { ele } = parseGpxXml(xml);
    expect(Math.min(...ele)).toBe(500);
    expect(Math.max(...ele)).toBe(500);
  });
});
