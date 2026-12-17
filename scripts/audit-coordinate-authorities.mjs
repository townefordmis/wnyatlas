import fs from "node:fs";
import { extractCoordinateRecords } from "./lib/coordinate-records.mjs";

const coordinateReviews = JSON.parse(fs.readFileSync(new URL("../src/data/coordinate-reviews.json", import.meta.url), "utf8"));

const sourceFiles = [
  "../src/data/epa-removal-locations.ts",
  "../src/data/featured-sites.ts",
  "../src/data/gap-audit-sites.ts",
  "../src/data/research-candidate-additions.ts",
  "../src/data/paint-industry-sites.ts",
  "../src/data/pratt-letchworth-site.ts",
  "../src/data/dry-cleaning-sites.ts",
  "../src/data/amherst-cleanup-sites.ts",
  "../src/data/cayuga-island-site.ts",
  "../src/data/little-valley-site.ts",
  "../src/data/sinclair-refinery-site.ts",
  "../src/data/regional-waste-network-sites.ts",
  "../src/data/erie-cayuga-expansion.ts",
  "../src/data/cayuga-creek-disposal-sites.ts",
  "../src/data/waterway-hubs.ts",
  "../src/data/historic-cleanup-expansion.ts",
  "../src/data/county-expansion-2026.ts",
];

const sites = sourceFiles.flatMap((file) => extractCoordinateRecords(
  fs.readFileSync(new URL(file, import.meta.url), "utf8"), file,
));

for (const [id, review] of Object.entries(coordinateReviews)) {
  const site = sites.find((s) => s.id === id);
  if (!site || !review.reason || !review.sourceUrl || !review.reviewed) throw new Error(`Incomplete coordinate review: ${id}`);
  if (site.longitude !== review.coordinates[0] || site.latitude !== review.coordinates[1]) throw new Error(`Coordinate review is stale: ${id}`);
}

const decCodes = [...new Set([...sites.flatMap((site) => site.decCodes), ...Object.values(coordinateReviews).flatMap((r) => r.kind === "dec-site" ? [r.siteCode] : [])])];
const endpoint =
  "https://services6.arcgis.com/DZHaqZm9cxOD4CWM/ArcGIS/rest/services/" +
  "Remediation_Sites/FeatureServer/1/query";

const features = [];
for (let index = 0; index < decCodes.length; index += 40) {
  const batch = decCodes.slice(index, index + 40);
  const where = encodeURIComponent(
    `SITECODE IN (${batch.map((code) => `'${code}'`).join(",")})`,
  );
  const url =
    `${endpoint}?where=${where}` +
    "&outFields=SITECODE,SITENAME,ADDRESS1,LOCALITY,COUNTY,METHOD" +
    "&returnGeometry=true&outSR=4326&f=json";
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`DEC coordinate request failed: ${response.status}`);
  }
  const payload = await response.json();
  if (payload.error) {
    throw new Error(`DEC coordinate request failed: ${payload.error.message}`);
  }
  features.push(...payload.features);
}

const officialByCode = new Map(
  features.map((feature) => [
    feature.attributes.SITECODE?.toUpperCase(),
    feature,
  ]),
);

// Some entries cite combined reports or closely related parcels whose document
// folder number is not the cleanup record represented by the atlas marker.
const coordinateSiteCodes = new Map([
  ["pratt-lambert-scajaquada", "915251"],
  ["salamanca-former-mgp", "905035"],
  ["former-jamestown-city-landfill", "907009"],
  ["alltift-landfill-ramco-steel", "915054"],
]);

// These entries intentionally map a related river feature or operating
// facility rather than the centroid of the DEC record cited for context.
const sourceContextOnly = new Set([
  "pettit-flume-durez-outfall",
  "gill-creek-chemical-corridor",
  "dupont-yerkes",
  "fmc-peroxychem-evonik-tonawanda",
  "bethlehem-steel",
]);

function distanceMeters(from, to) {
  const radians = (degrees) => (degrees * Math.PI) / 180;
  const earthRadius = 6_371_000;
  const latitudeDelta = radians(to.latitude - from.latitude);
  const longitudeDelta = radians(to.longitude - from.longitude);
  const a =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(radians(from.latitude)) *
      Math.cos(radians(to.latitude)) *
      Math.sin(longitudeDelta / 2) ** 2;
  return 2 * earthRadius * Math.asin(Math.sqrt(a));
}

const comparisons = [];
for (const site of sites) {
  const review = coordinateReviews[site.id];
  if (review?.kind === "context") {
    console.log(`Reviewed context marker | ${site.id} | ${review.reason}`);
    continue;
  }
  const comparisonCodes = review?.kind === "dec-site"
    ? [review.siteCode]
    : coordinateSiteCodes.has(site.id)
    ? [coordinateSiteCodes.get(site.id)]
    : site.decCodes.slice(0, 1);
  for (const code of comparisonCodes) {
    const official = officialByCode.get(code);
    if (!official?.geometry) {
      if (review?.kind === "dec-site") throw new Error(`Reviewed authority point missing: ${site.id} / ${code}`);
      continue;
    }

    comparisons.push({
      site,
      code,
      official,
      distance: distanceMeters(site, {
        longitude: official.geometry.x,
        latitude: official.geometry.y,
      }),
    });
  }
}

const discrepancies = comparisons
  .filter(
    (comparison) =>
      comparison.distance > 250 && !sourceContextOnly.has(comparison.site.id),
  )
  .sort((a, b) => b.distance - a.distance);

console.log(
  `Compared ${new Set(comparisons.map(({ site }) => site.id)).size} atlas places ` +
    `with ${comparisons.length} official NYSDEC site records.`,
);
const contextIds = new Set(Object.entries(coordinateReviews).filter(([, r]) => r.kind === "context").map(([id]) => id));
console.log(`${contextIds.size} contextual markers have documented separate location reviews.`);
console.log(
  `${sites.length - new Set(comparisons.map(({ site }) => site.id)).size - contextIds.size} places ` +
    "require a non-DEC or manual location check.",
);
if (process.argv.includes("--list-manual")) {
  const comparedIds = new Set(comparisons.map(({ site }) => site.id));
  for (const site of sites.filter(({ id }) => !comparedIds.has(id) && !contextIds.has(id))) {
    console.log(
      `manual | ${site.id} | ${site.longitude},${site.latitude}`,
    );
  }
}

if (discrepancies.length === 0) {
  console.log("No DEC coordinate differences greater than 250 meters.");
} else {
  console.log(
    `${discrepancies.length} DEC coordinate differences exceed 250 meters:`,
  );
  for (const { site, code, official, distance } of discrepancies) {
    console.log(
      [
        site.id,
        code,
        `${Math.round(distance)}m`,
        `atlas=${site.longitude},${site.latitude}`,
        `DEC=${official.geometry.x},${official.geometry.y}`,
        `method=${official.attributes.METHOD ?? "not stated"}`,
      ].join(" | "),
    );
  }
  process.exitCode = 1;
}
