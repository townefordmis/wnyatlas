import assert from "node:assert/strict";
import { canalsideBoundaryUrl, canalsideOutfallUrl, canalsideOutfallCoordinates, canalsideSiteBounds } from "../src/data/canalside-geometry.ts";

const read = async (url) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200, url);
  const data = await response.json();
  assert.equal(data.type, "FeatureCollection");
  return data.features;
};
const [boundaries, outfalls, notification] = await Promise.all([
  read(canalsideBoundaryUrl), read(canalsideOutfallUrl),
  read("https://maps.buffalosewer.org/server/rest/services/BSA_Website/CSOPublicNotification_Reader/FeatureServer/0/query?where=CSO%3D%27CSO%20017%27&outFields=CSO,LocationDescription&outSR=4326&f=geojson"),
]);
assert.equal(boundaries.length, 2);
assert.deepEqual(boundaries.map((f) => f.properties.SITECODE).sort(), ["C915347", "C915406"]);
const ids = { C915406: "canalside-north-aud-block", C915347: "canalside-heritage-point" };
const areas = { C915406: 1.870, C915347: 0.491 };
for (const feature of boundaries) {
  assert.equal(feature.geometry.type, "Polygon");
  const ring = feature.geometry.coordinates[0];
  assert(ring.length >= 4);
  assert.deepEqual(ring[0], ring.at(-1), "ring must be closed");
  const bounds = canalsideSiteBounds[ids[feature.properties.SITECODE]];
  for (const point of ring) {
    assert(point.every(Number.isFinite));
    assert(point[0] >= bounds[0][0] - 0.0001 && point[0] <= bounds[1][0] + 0.0001);
    assert(point[1] >= bounds[0][1] - 0.0001 && point[1] <= bounds[1][1] + 0.0001);
  }
  const latitude = ring.reduce((sum, p) => sum + p[1], 0) / ring.length;
  const projected = ring.map(([x, y]) => [(x - ring[0][0]) * 111320 * Math.cos(latitude * Math.PI / 180), (y - ring[0][1]) * 111320]);
  const area = Math.abs(projected.slice(1).reduce((sum, p, i) => sum + projected[i][0] * p[1] - p[0] * projected[i][1], 0)) / 2 / 4046.8564224;
  // Published GIS is not the legal survey; retain the discrepancy, reject a gross mismatch.
  assert(Math.abs(area - areas[feature.properties.SITECODE]) / areas[feature.properties.SITECODE] < 0.05);
  console.log(`${feature.properties.SITECODE}: closed agency polygon, approximately ${area.toFixed(3)} GIS acres; document ${areas[feature.properties.SITECODE]} acres`);
}
assert.equal(outfalls.length, 1);
assert.equal(outfalls[0].properties.CSOID, "017");
assert.equal(outfalls[0].geometry.type, "Point");
assert.equal(outfalls[0].properties.GPSstatus, "1 - Manually Digitized");
const point = outfalls[0].geometry.coordinates;
assert(Math.hypot(point[0] - canalsideOutfallCoordinates[0], point[1] - canalsideOutfallCoordinates[1]) < 0.00001);
assert.equal(notification.length, 1);
const other = notification[0].geometry.coordinates;
const meters = Math.hypot((point[0] - other[0]) * 111320 * Math.cos(point[1] * Math.PI / 180), (point[1] - other[1]) * 111320);
assert(meters < 5, "BSA location sources must agree within five meters");
console.log(`CSO 017: agency outlet point confirmed; independent BSA layer differs by ${meters.toFixed(2)} m. No live discharge status inferred.`);
