import assert from "node:assert/strict";
import { distanceMiles, nearbySites, nearbyCircle, formatNearbyDistance, validNearbyPoint } from "../src/lib/nearby-search.ts";

assert.equal(distanceMiles([-78.8, 42.9], [-78.8, 42.9]), 0);
assert(Math.abs(distanceMiles([0, 0], [1, 0]) - 69.0934) < .001, "One equatorial degree should be about 69.09 miles");
assert(Math.abs(distanceMiles([179.9, 0], [-179.9, 0]) - 13.8187) < .001, "Antimeridian must take the short route");
assert(Number.isFinite(distanceMiles([0, 0], [180, 0])));
assert(!validNearbyPoint([NaN, 40])); assert(!validNearbyPoint([-78, 91]));
assert.throws(() => distanceMiles([Infinity, 0], [0, 0]));
const atMiles = (miles) => [miles / 3958.7613 * 180 / Math.PI, 0];
const sites = [{ id: "far", coordinates: atMiles(6) }, { id: "edge", coordinates: atMiles(5) }, { id: "near", coordinates: atMiles(.4) }, { id: "same", coordinates: [0, 0] }];
assert.deepEqual(nearbySites(sites, [0, 0], 1).map((record) => record.site.id), ["same", "near"]);
assert.deepEqual(nearbySites(sites, [0, 0], 5).map((record) => record.site.id), ["same", "near", "edge"]);
assert.equal(nearbySites(sites, [0, 0], 10).length, 4);
assert.deepEqual(nearbySites(sites, [20, 20], 1), []);
for (const radius of [1, 5, 10]) {
  const origin = [-78.8345, 42.8474];
  const ring = nearbyCircle(origin, radius).features[0].geometry.coordinates[0];
  assert.deepEqual(ring[0], ring.at(-1), "Radius ring must close exactly");
  for (const point of ring) assert(Math.abs(distanceMiles(origin, point) - radius) < 1e-7, "Circle points must be at the selected distance");
}
assert.equal(nearbyCircle(null, 5).features.length, 0);
assert.equal(formatNearbyDistance(.03), "<0.1 mi");
assert.equal(formatNearbyDistance(1.256), "1.3 mi");
console.log("Nearby tests passed: independent distance reference, zero/edge/empty searches, nearest ordering, antimeridian, invalid coordinates and geodesic radius geometry.");
