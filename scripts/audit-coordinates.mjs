import fs from "node:fs";

const source = [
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
]
  .map((path) => fs.readFileSync(new URL(path, import.meta.url), "utf8"))
  .join("\n");
const connectionSource = fs.readFileSync(
  new URL("../src/data/site-connections.ts", import.meta.url),
  "utf8",
);

const sitePattern =
  /id: "([^"]+)"[\s\S]*?name: "([^"]+)"[\s\S]*?coordinates:\s*\[\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)\s*,?\s*\]/g;
const sites = [...source.matchAll(sitePattern)].map((match) => ({
  id: match[1],
  name: match[2],
  longitude: Number(match[3]),
  latitude: Number(match[4]),
}));

const issues = [];
const coordinateOwners = new Map();
const siteIds = new Set(sites.map((site) => site.id));

for (const site of sites) {
  if (
    site.longitude < -79.9 ||
    site.longitude > -77.85 ||
    site.latitude < 41.9 ||
    site.latitude > 43.7
  ) {
    issues.push(`${site.name}: coordinate falls outside the WNY review bounds`);
  }

  const key = `${site.longitude},${site.latitude}`;
  const existingOwner = coordinateOwners.get(key);
  if (existingOwner) {
    issues.push(
      `${site.name}: shares an exact coordinate with ${existingOwner} (${key})`,
    );
  } else {
    coordinateOwners.set(key, site.name);
  }
}

const connectedSiteIds = [
  ...connectionSource.matchAll(/siteId: "([^"]+)"/g),
].map((match) => match[1]);

for (const siteId of connectedSiteIds) {
  if (!siteIds.has(siteId)) {
    issues.push(`Connection group references unknown site ID: ${siteId}`);
  }
}

console.log(`Checked ${sites.length} site coordinates.`);
console.log(`Checked ${connectedSiteIds.length} connection memberships.`);

const expectedSiteCount = [...source.matchAll(/\bcoordinates:\s*\[/g)].length;
if (sites.length !== expectedSiteCount) {
  issues.push(
    `Expected ${expectedSiteCount} coordinate records but found ${sites.length}`,
  );
}

if (issues.length > 0) {
  console.error(issues.map((issue) => `- ${issue}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log("No out-of-region or duplicate-coordinate issues found.");
}
