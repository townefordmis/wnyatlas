export type CommunityPoint = [number, number];
export type CommunityGeometry = { type: "Polygon"; coordinates: CommunityPoint[][] } | { type: "MultiPolygon"; coordinates: CommunityPoint[][][] };
export const polygonsOf = (geometry: CommunityGeometry) => geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
function inRing(point: CommunityPoint, ring: CommunityPoint[]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i], b = ring[j];
    if ((a[1] > point[1]) !== (b[1] > point[1]) && point[0] < (b[0] - a[0]) * (point[1] - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
  }
  return inside;
}
export function pointInCommunity(point: CommunityPoint, geometry: CommunityGeometry) {
  return polygonsOf(geometry).some((polygon) => inRing(point, polygon[0]) && !polygon.slice(1).some((hole) => inRing(point, hole)));
}
// Local equirectangular distance, suitable for short WNY boundary comparisons.
// This is an estimate to the administrative outline, never an exposure distance.
export function communityBoundaryMiles(point: CommunityPoint, geometry: CommunityGeometry) {
  const scaleX = 69.0934 * Math.cos(point[1] * Math.PI / 180), scaleY = 69.0934;
  let best = Infinity;
  for (const polygon of polygonsOf(geometry)) for (const ring of polygon) for (let i = 1; i < ring.length; i++) {
    const a = [(ring[i - 1][0] - point[0]) * scaleX, (ring[i - 1][1] - point[1]) * scaleY];
    const b = [(ring[i][0] - point[0]) * scaleX, (ring[i][1] - point[1]) * scaleY];
    const dx = b[0] - a[0], dy = b[1] - a[1], length = dx * dx + dy * dy;
    const t = length ? Math.max(0, Math.min(1, -(a[0] * dx + a[1] * dy) / length)) : 0;
    best = Math.min(best, Math.hypot(a[0] + t * dx, a[1] + t * dy));
  }
  return best;
}
export function communityBounds(geometry: CommunityGeometry): [CommunityPoint, CommunityPoint] {
  const points = polygonsOf(geometry).flat(2);
  return [[Math.min(...points.map((point) => point[0])), Math.min(...points.map((point) => point[1]))], [Math.max(...points.map((point) => point[0])), Math.max(...points.map((point) => point[1]))]];
}
