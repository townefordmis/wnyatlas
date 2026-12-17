import assert from "node:assert/strict";
import { createRequire, registerHooks } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      specifier = pathToFileURL(path.join(root, "src", `${specifier.slice(2)}.ts`)).href;
    }
    return nextResolve(specifier, context);
  },
});
const require = createRequire(import.meta.url);
const { featuredSites } = require("../src/data/featured-sites.ts");
const { matchesSiteSearch } = require("../src/lib/site-search.ts");
const matches = (query) => featuredSites.filter((site) => matchesSiteSearch(site, query)).map((site) => site.id);

for (const [id, queries] of [
  ["niagara-highway-garage", ["932163", "NYN000201735", "Niagara Town Garage", "7105 Lockport Road"]],
  ["hazsorb", ["Hazorb", "NYSFN0204191", "1731 College Avenue"]],
  ["lorrain-buffalo-pesticide", ["NY0001249986", "667 Norfolk Avenue"]],
  ["hopkins-avenue-abandoned-trailer", ["915131", "NY0002021889", "666 Tifft Street"]],
  ["leslie-street-asbestos-dump", ["NYC200400091", "Buffalo Plate Glass", "1698 Genesee Street"]],
  ["booth-oil-north-tonawanda", ["932100", "Booth Oil Company", "75 Robinson Street", "76 Robinson Street"]],
  ["spaulding-fibre-tonawanda", ["E915050", "915050", "Spaulding Fiber", "Spaulding Fibre", "Spaulding Composites", "Spauldite"]],
  ["cherry-farm", ["915063", "Niagara Mohawk Cherry Farm"]],
  ["niacet-niagara-falls", ["C932172", "v00373", "DEC # C 932172", "NYSDEC Site No. V00373", "Niacet Chemicals"]],
  ["prestolite-arcade", ["961009", "Leece Neville", "Cemetery Creek", "prestolite wyoming"]],
  ["837-bailey-jj-auto-parts", ["C915298", "C915298A", "J&J Auto Parts", "J & J Auto Parts", "J and J Auto Parts", "JJ Auto Parts", "Peru Place"]],
]) {
  for (const query of queries) assert.deepEqual(matches(query), [id], query);
}
assert.deepEqual(matches("C915406"), ["canalside-north-aud-block"], "Existing DEC source links remain searchable");
assert.deepEqual(matches("c999999"), [], "Unknown identifiers must not return unrelated sites");
assert.deepEqual(matches("not a real factory xyzxyz"), []);
assert.equal(matches("  ").length, featuredSites.length, "An empty search preserves all places");
assert(matches("PFOA").length > 0, "PFAS compound search remains available");
console.log("Search checks passed: DEC programs, formatted identifiers, aliases, county terms, existing records and empty/unknown queries.");
