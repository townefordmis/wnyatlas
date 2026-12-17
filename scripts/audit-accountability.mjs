import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { createRequire, registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
registerHooks({ resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) specifier = pathToFileURL(path.join(root, "src", `${specifier.slice(2)}.ts`)).href;
  return nextResolve(specifier, context);
} });
const require = createRequire(import.meta.url);
const { accountabilityStories: stories } = require("../src/data/accountability.ts");
const { epaRemovalStories } = require("../src/data/epa-removal-accountability.ts");
const { epaRemovalLocations } = require("../src/data/epa-removal-locations.ts");
const { enforcementActions } = require("../src/data/enforcement-actions.ts");
const { featuredSites } = require("../src/data/featured-sites.ts");
const { deepHistoryFeatures } = require("../src/data/deep-history-features.ts");
const { trails } = require("../src/data/trails.ts");
const { researchUpdates } = require("../src/data/research-updates.ts");
const { matchesAccountability, overlapsEventDates } = require("../src/lib/accountability-search.ts");
const siteIds = new Set(featuredSites.map((site) => site.id));
assert.equal(new Set(stories.map((story) => story.id)).size, stories.length, "Duplicate accountability slug");
for (const story of stories) {
  for (const field of ["id", "title", "eventDate", "publishedDate", "checkedDate", "summary", "outcome", "response"]) assert(story[field], `${story.id}: missing ${field}`);
  for (const field of ["eventDate", "publishedDate", "checkedDate"]) assert((field === "publishedDate" && story[field] === "Undated") || /^\d{4}(-\d{2})?(-\d{2})?$/.test(story[field]), `${story.id}: invalid ${field}`);
  assert(story.sources.length > 0 && story.sections.length > 0, `${story.id}: missing evidence`);
  for (const source of story.sources) assert.equal(new URL(source.url).protocol, "https:", `${story.id}: source URL`);
  for (const id of story.siteIds) assert(siteIds.has(id), `${story.id}: unknown linked place ${id}`);
  for (const section of [...story.sections, ...story.timeline]) {
    assert(section.sourceIndexes.length > 0, `${story.id}: uncited section`);
    for (const index of section.sourceIndexes) assert(story.sources[index], `${story.id}: invalid citation ${index}`);
  }
  if (story.upcoming) assert(story.upcoming.date > story.checkedDate, "Scheduled date must be later than its stated verification date");
}
const love = stories.find((story) => story.id === "love-canal-disclosure");
assert.equal(love.documents.length, 2);
assert(love.documents.every((document) => document.access.includes("full text unverified")));
assert.equal(stories.find((story) => story.id === "kensington-asbestos").people.length, 9);
assert(stories.find((story) => story.id === "highland-false-statement").outcome.includes("pending"));
assert(!enforcementActions.find((action) => action.name === "Love Canal cost recovery").amount.includes("+ interest"));
assert.equal(enforcementActions.find((action) => action.name === "Buffalo Municipal Housing Authority").type, "Waived penalty");
assert(matchesAccountability(love, "Love Canal withheld"));
assert(matchesAccountability(stories.find((story) => story.id === "kensington-asbestos"), "Henry Hawkins"));
assert(!matchesAccountability(love, "zzqwrongname"));
assert.equal(epaRemovalStories.length, 10);
assert.equal(epaRemovalLocations.length, 10);
for (const location of epaRemovalLocations) {
  const site = featuredSites.find((site) => site.id === location.id);
  assert(site, `Missing mapped removal site: ${location.id}`);
  assert.deepEqual(site.coordinates, location.coordinates);
  assert(epaRemovalStories.find((story) => story.id === location.id).siteIds.includes(location.id));
}
assert.equal(new Set(epaRemovalStories.map((story) => story.sources[0].url)).size, 10, "EPA profiles must be unique");
for (const query of ["932163", "NYN000201735", "Oxidental", "Hazorb", "NYB5059683", "NYC200400091", "1698 Genesee", "MID096963194"]) assert(epaRemovalStories.some((story) => matchesAccountability(story, query)), `Missing EPA record search: ${query}`);
assert.equal(epaRemovalStories.find((story) => story.id === "21st-street-asbestos").money.length, 1, "Do not double count the settlement");
assert(overlapsEventDates("2021-10", "2021-10-30", "2021-11-01"), "Month-only dates must overlap a partial-month search");
assert(!overlapsEventDates("2021-10", "2021-11-01", ""));

if (process.argv.includes("--write-coverage")) {
  const terms = /\b(?:convict\w*|sentenc\w*|indict\w*|prosecut\w*|lawsuit|penalt\w*|fines?|conceal\w*|withheld|negligen\w*|fraud|whistleblow\w*|warn\w*|complaint\w*|violat\w*|settlement|consent order|court|notice|advisory|hearing|deadline)\b/gi;
  function screen(kind, id, value, linkedSiteIds = []) {
    const text = JSON.stringify(value);
    return { kind, id, textSha256: createHash("sha256").update(text).digest("hex"), matchedTerms: [...new Set((text.match(terms) ?? []).map((term) => term.toLowerCase()))],
      linkedAccountability: stories.filter((story) => linkedSiteIds.some((siteId) => story.siteIds.includes(siteId))).map((story) => story.id),
      review: "Existing Atlas text screened for leads. External primary-source review is documented for linked accountability stories only; no clean bill is inferred for other records." };
  }
  const records = [
    ...featuredSites.map((site) => screen("Place", site.id, site, [site.id])),
    ...Object.entries(deepHistoryFeatures).map(([id, feature]) => screen("Expanded history", id, feature, [id])),
    ...trails.map((trail) => screen("Trail", trail.id ?? trail.slug, trail)),
    ...researchUpdates.map((update, index) => screen("Update", `${index}:${update.href}`, update)),
  ];
  const appRoot = path.join(root, "src/app");
  for (const relative of fs.readdirSync(appRoot, { recursive: true }).filter((file) => /(^|[\\/])page\.tsx$/.test(file))) records.push(screen("Route source", relative.replaceAll("\\", "/"), fs.readFileSync(path.join(appRoot, relative), "utf8")));
  fs.writeFileSync(path.join(root, "research/accountability-coverage-2026-12-17.json"), JSON.stringify({ checked: "2026-12-17", method: "Automated existing-text and news screening, followed by targeted external verification; not an exhaustive investigation of all regional events", counts: { places: featuredSites.length, expandedHistories: Object.keys(deepHistoryFeatures).length, trails: trails.length, updates: researchUpdates.length, routeSources: records.filter((record) => record.kind === "Route source").length, accountabilityStories: stories.length }, records }, null, 2) + "\n");
}
console.log(`Accountability audit passed: ${stories.length} stories; ${new Set(stories.flatMap((story) => story.counties)).size} counties; citations, place links, outcomes, amounts and search/date checks valid.`);
