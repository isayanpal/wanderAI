// Geometry helpers for the day route preview.
// Coordinates come from the AI itinerary (LLM generated), so everything here is defensive.

const OUTLIER_KM = 400;

// Isometric plate: a square rotated 45 degrees and squashed 2:1, drawn inside a 400x300 viewBox.
export const ISO = {
  width: 400,
  height: 300,
  originX: 200, // top vertex of the plate
  originY: 62,
  halfW: 173.2, // half the plate width
  halfH: 100, // half the plate height
  thickness: 14,
};

const MARGIN = 0.13; // keeps pins away from the plate edge (0..1 plate space)
const CLAMP = 0.07;
const MIN_PIN_GAP = 30; // screen px between pin heads

// Plate space (u east, v south, both 0..1) to screen space.
export const toScreen = (u, v) => ({
  x: ISO.originX + (u - v) * ISO.halfW,
  y: ISO.originY + (u + v) * ISO.halfH,
});

const toNumber = (value) => {
  if (typeof value === "number") return value;
  if (typeof value === "string" && value.trim() !== "") return Number(value);
  return NaN;
};

export function getPlaceCoords(place) {
  const geo =
    place?.geoCoordinates ??
    place?.geo_coordinates ??
    place?.GeoCoordinates ??
    place?.coordinates;
  if (!geo || typeof geo !== "object") return null;

  const lat = toNumber(geo.latitude ?? geo.lat);
  const lng = toNumber(geo.longitude ?? geo.lng ?? geo.lon ?? geo.long);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  if (lat === 0 && lng === 0) return null;
  return { lat, lng };
}

const toRad = (deg) => (deg * Math.PI) / 180;

function distanceKm(a, b) {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

const median = (values) => {
  const sorted = [...values].sort((x, y) => x - y);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

// Keeps only points that look plausible. With 3+ points, drops any far from the day's median.
function dropOutliers(points) {
  if (points.length < 3) return points;
  const centre = {
    lat: median(points.map((p) => p.coords.lat)),
    lng: median(points.map((p) => p.coords.lng)),
  };
  return points.filter((p) => distanceKm(centre, p.coords) <= OUTLIER_KM);
}

// Fit points into the plate (0..1 square), preserving aspect ratio, then place them in iso space.
function project(points) {
  if (points.length === 0) return [];

  const lat0 = points.reduce((sum, p) => sum + p.coords.lat, 0) / points.length;
  const lngScale = Math.cos(toRad(lat0));
  const flat = points.map((p) => ({
    ...p,
    fx: p.coords.lng * lngScale,
    fy: -p.coords.lat,
  }));

  const xs = flat.map((p) => p.fx);
  const ys = flat.map((p) => p.fy);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const spanX = Math.max(...xs) - minX;
  const spanY = Math.max(...ys) - minY;

  const inner = 1 - MARGIN * 2;
  const span = Math.max(spanX, spanY);
  const scale = span === 0 ? 0 : inner / span;

  const placed = flat.map(({ fx, fy, ...rest }) => {
    const u = MARGIN + (fx - minX) * scale + (inner - spanX * scale) / 2;
    const v = MARGIN + (fy - minY) * scale + (inner - spanY * scale) / 2;
    return { ...rest, u, v };
  });

  return separateOverlaps(placed);
}

// Places that share (or nearly share) coordinates would stack on one pin, so nudge them apart.
function separateOverlaps(points) {
  const result = [];
  points.forEach((point, i) => {
    let { u, v } = point;
    let screen = toScreen(u, v);
    const collides = () =>
      result.some(
        (other) => Math.hypot(other.x - screen.x, other.y - screen.y) < MIN_PIN_GAP
      );
    for (let attempt = 1; attempt <= 12 && collides(); attempt += 1) {
      const angle = i * 2.4 + attempt * 0.9;
      const radius = 0.12 * Math.ceil(attempt / 6);
      u = Math.min(1 - CLAMP, Math.max(CLAMP, point.u + Math.cos(angle) * radius));
      v = Math.min(1 - CLAMP, Math.max(CLAMP, point.v + Math.sin(angle) * radius));
      screen = toScreen(u, v);
    }
    result.push({ ...point, u, v, x: screen.x, y: screen.y });
  });
  return result;
}

const searchUrl = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const MAP_VIEW_W = 900;
const MAP_VIEW_H = 600;
const FIT_PADDING = 1.5;

// Web Mercator zoom at which the points' bounding box fits a typical map window.
function fitZoom(spanLat, spanLng, lat) {
  if (spanLat < 1e-4 && spanLng < 1e-4) return 14;
  const zoomLng =
    spanLng > 0
      ? Math.log2((360 * MAP_VIEW_W) / (256 * spanLng * FIT_PADDING))
      : Infinity;
  const zoomLat =
    spanLat > 0
      ? Math.log2((360 * MAP_VIEW_H * Math.cos(toRad(lat))) / (256 * spanLat * FIT_PADDING))
      : Infinity;
  return Math.min(16, Math.max(3, Math.floor(Math.min(zoomLng, zoomLat))));
}

// Plain map view (no pin) centred on, and zoomed to fit, the day's places.
function areaUrl(valid) {
  const lats = valid.map((p) => p.coords.lat);
  const lngs = valid.map((p) => p.coords.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const lat = (minLat + maxLat) / 2;
  const lng = (minLng + maxLng) / 2;
  const zoom = fitZoom(maxLat - minLat, maxLng - minLng, lat);
  return `https://www.google.com/maps/@?api=1&map_action=map&center=${lat.toFixed(5)},${lng.toFixed(5)}&zoom=${zoom}`;
}

/**
 * Builds the route preview for one day.
 * - pins keep the place's position in the day's list (index) so numbers match the list
 * - url opens Google Maps on the area covering the day's pins, falling back to a search for the trip label
 */
export function buildDayRoute(places, fallbackLabel) {
  const candidates = (Array.isArray(places) ? places : [])
    .map((place, index) => ({
      index,
      name: place?.placeName,
      coords: getPlaceCoords(place),
    }))
    .filter((p) => p.coords);

  const valid = dropOutliers(candidates);
  const pins = project(valid);

  let url = null;
  if (valid.length > 0) {
    url = areaUrl(valid);
  } else if (fallbackLabel) {
    url = searchUrl(fallbackLabel);
  }

  return { pins, hasRoute: pins.length >= 2, url };
}
