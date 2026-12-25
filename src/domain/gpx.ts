import type { GpxTrack } from './types';

const RESAMPLE_POINTS = 400;
const EARTH_RADIUS_KM = 6371;

/** The longest route a plan can hold: about once around the Earth. The GPX loader, the settings
 *  file and the share link all use this one number, so a route that loads can also be saved and
 *  sent. The distance field keeps its own, lower limit for typing. */
export const MAX_ROUTE_KM = 40000;

interface RawPoint {
  lat: number;
  lon: number;
  ele: number;
}

export interface GpxParseResult {
  ele: number[];
  distanceKm: number;
}

function extractPoints(xml: string, tag: 'trkpt' | 'rtept'): RawPoint[] {
  const points: RawPoint[] = [];
  // A point with nothing inside it may be written as a self-closing tag.
  const re = new RegExp(`<${tag}\\b([^>]*?)(?:/>|>([\\s\\S]*?)</${tag}>)`, 'g');
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml))) {
    const attrs = m[1];
    const body = m[2] ?? '';
    const lat = parseFloat(attrs.match(/\blat=["']([-0-9.eE]+)["']/)?.[1] ?? '');
    const lon = parseFloat(attrs.match(/\blon=["']([-0-9.eE]+)["']/)?.[1] ?? '');
    const eleMatch = body.match(/<ele>([^<]*)<\/ele>/);
    const ele = eleMatch ? parseFloat(eleMatch[1]) : NaN;
    if (Number.isFinite(lat) && Number.isFinite(lon)) points.push({ lat, lon, ele });
  }
  // A point recorded without elevation keeps the last known one; reading it as 0 m would put a
  // cliff in the profile. A track with no elevation at all is flat.
  let last = points.find((p) => Number.isFinite(p.ele))?.ele ?? 0;
  for (const p of points) {
    if (Number.isFinite(p.ele)) last = p.ele;
    else p.ele = last;
  }
  return points;
}

export function parseGpxXml(xml: string): GpxParseResult {
  const track = extractPoints(xml, 'trkpt');
  const raw = track.length ? track : extractPoints(xml, 'rtept');
  if (raw.length < 8) throw new Error('too few points');

  const rad = Math.PI / 180;
  const cum = [0];
  for (let i = 1; i < raw.length; i++) {
    const a = raw[i - 1];
    const b = raw[i];
    const dLat = (b.lat - a.lat) * rad;
    const dLon = (b.lon - a.lon) * rad;
    const h =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
    cum[i] = cum[i - 1] + 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  const total = cum[cum.length - 1];
  if (!(total > 1)) throw new Error('no distance');
  if (total > MAX_ROUTE_KM) throw new Error('too long');

  const ele: number[] = [];
  for (let i = 0; i <= RESAMPLE_POINTS; i++) {
    const target = (total * i) / RESAMPLE_POINTS;
    let j = 1;
    while (j < cum.length - 1 && cum[j] < target) j++;
    const t0 = cum[j - 1];
    const t1 = cum[j];
    const k = t1 > t0 ? (target - t0) / (t1 - t0) : 0;
    ele.push(raw[j - 1].ele + (raw[j].ele - raw[j - 1].ele) * k);
  }

  return { ele, distanceKm: total };
}

const MAX_GPX_FILE_BYTES = 20 * 1024 * 1024;

export function loadGpxFile(
  file: File,
): Promise<{ track: GpxTrack; distanceKm: number; fileName: string }> {
  return new Promise((resolve, reject) => {
    if (file.size > MAX_GPX_FILE_BYTES) {
      reject(new Error('gpx file too large'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const { ele, distanceKm } = parseGpxXml(String(reader.result));
        resolve({
          track: { id: Date.now(), ele },
          distanceKm: Math.max(5, Math.round(distanceKm)),
          fileName: file.name,
        });
      } catch (err) {
        reject(err instanceof Error ? err : new Error('gpx parse error'));
      }
    };
    reader.onerror = () => reject(new Error('gpx read error'));
    reader.readAsText(file);
  });
}
