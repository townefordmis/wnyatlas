export type NearbyPoint = [longitude: number, latitude: number];
export type NearbyOrigin = { coordinates: NearbyPoint; label: string; kind: "place" | "map" | "device" | "address" | "zip"; accuracyMeters?: number };
export type NearbyRadius = 1 | 5 | 10;
export const nearbyRadii: NearbyRadius[] = [1, 5, 10];
const earthMiles = 3958.7613;
const radians = Math.PI / 180;

export function validNearbyPoint(point: NearbyPoint) {
  return point.every(Number.isFinite) && Math.abs(point[0]) <= 180 && Math.abs(point[1]) <= 90;
}

export function distanceMiles(from: NearbyPoint, to: NearbyPoint) {
  if (!validNearbyPoint(from) || !validNearbyPoint(to)) throw new Error("Invalid nearby-search point");
  const lat = (to[1] - from[1]) * radians, lon = (to[0] - from[0]) * radians;
  const h = Math.sin(lat / 2) ** 2 + Math.cos(from[1] * radians) * Math.cos(to[1] * radians) * Math.sin(lon / 2) ** 2;
  return 2 * earthMiles * Math.asin(Math.sqrt(Math.min(1, Math.max(0, h))));
}

export function nearbySites<T extends { id: string; coordinates: NearbyPoint }>(sites: T[], origin: NearbyPoint, radius: NearbyRadius) {
  return sites.map((site) => ({ site, distance: distanceMiles(origin, site.coordinates) }))
    .filter((record) => record.distance <= radius + 1e-9)
    .sort((a, b) => a.distance - b.distance || a.site.id.localeCompare(b.site.id));
}

export function formatNearbyDistance(miles: number) { return miles < .1 ? "<0.1 mi" : `${miles.toFixed(1)} mi`; }

export function nearbyCircle(origin: NearbyPoint | null, radius: NearbyRadius) {
  const ring: number[][] = [];
  if (origin) {
    const lat = origin[1] * radians, lon = origin[0] * radians, arc = radius / earthMiles;
    for (let step = 0; step <= 96; step++) {
      const bearing = step / 96 * Math.PI * 2;
      const y = Math.asin(Math.sin(lat) * Math.cos(arc) + Math.cos(lat) * Math.sin(arc) * Math.cos(bearing));
      const x = lon + Math.atan2(Math.sin(bearing) * Math.sin(arc) * Math.cos(lat), Math.cos(arc) - Math.sin(lat) * Math.sin(y));
      ring.push([((x / radians + 540) % 360) - 180, y / radians]);
    }
    ring[ring.length - 1] = [...ring[0]];
  }
  return { type: "FeatureCollection" as const, features: origin ? [{ type: "Feature" as const, properties: { purpose: "Search radius, not a contamination boundary" }, geometry: { type: "Polygon" as const, coordinates: [ring] } }] : [] };
}
