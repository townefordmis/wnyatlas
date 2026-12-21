import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import { createRequire, registerHooks } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
registerHooks({ resolve(specifier, context, next) { return next(specifier.startsWith('@/') ? pathToFileURL(path.resolve('src', specifier.slice(2) + (path.extname(specifier) ? '' : '.ts'))).href : specifier, context); }, load(url, context, next) { return url.endsWith('.json') ? { format: 'module', shortCircuit: true, source: `export default ${fs.readFileSync(fileURLToPath(url), 'utf8')};` } : next(url, context); } });
const require = createRequire(import.meta.url);
const { communities } = require('../src/data/communities.ts');
const { communityRecords, communityGeometry, findCommunity } = require('../src/lib/community-records.ts');
const { communityDiscoveryResults } = require('../src/lib/community-search.ts');
const { pointInCommunity, communityBoundaryMiles } = await import('../src/lib/community-geography.ts');
const square = { type: 'Polygon', coordinates: [[[0,0],[1,0],[1,1],[0,1],[0,0]], [[.2,.2],[.4,.2],[.4,.4],[.2,.4],[.2,.2]]] };
assert(pointInCommunity([.7,.7], square)); assert(!pointInCommunity([.3,.3], square)); assert(!pointInCommunity([2,.5], square));
assert.equal(communityBoundaryMiles([1,.5], square), 0);
assert(Math.abs(communityBoundaryMiles([1.01,.5], square) - .6909) < .002);
const multi = { type: 'MultiPolygon', coordinates: [square.coordinates, [[[2,2],[3,2],[3,3],[2,3],[2,2]]]] };
assert(pointInCommunity([2.5,2.5], multi)); assert(!pointInCommunity([1.5,1.5], multi));
assert.equal(new Set(communities.map((c) => c.id)).size, 7); assert.equal(new Set(communities.map((c) => c.slug)).size, 7);
const all = Object.fromEntries(communities.map((community) => [community.slug, communityRecords(community)]));
const within = (slug) => all[slug].within.map(({site}) => site.id);
assert(within('town-of-tonawanda').includes('tonawanda-coke')); assert(!within('city-of-tonawanda').includes('tonawanda-coke'));
assert(within('city-of-tonawanda').includes('spaulding-fibre-tonawanda')); assert(!within('town-of-tonawanda').includes('spaulding-fibre-tonawanda'));
assert(within('town-of-tonawanda').includes('5565-river-road')); assert(!within('city-of-tonawanda').includes('5565-river-road')); for (const slug of ['town-of-tonawanda','city-of-tonawanda']) { assert(!all[slug].review.some(({site}) => site.id === '5565-river-road')); assert(!within(slug).includes('booth-oil-north-tonawanda')); }
assert(within('hamburg').includes('jonnies-porta-signs')); assert(!within('hamburg').includes('bethlehem-steel'));
assert(within('lackawanna').includes('bethlehem-steel')); assert(!within('buffalo').includes('mineral-springs-road-former-mgp'));
assert(!all.buffalo.review.some(({site}) => site.id === 'mineral-springs-road-former-mgp')); assert(all.buffalo.nearby.some(({site}) => site.id === 'mineral-springs-road-former-mgp'));
assert(all.cheektowaga.shared.some(({site}) => site.id === 'scajaquada-creek'));
for (const community of communities) {
  const records = all[community.slug], seen = new Set();
  for (const group of ['within','nearby','shared','review']) for (const {site} of records[group]) { assert(!seen.has(site.id), `${site.id} duplicated between groups`); seen.add(site.id); }
  for (const item of records.within) { assert(pointInCommunity(item.site.coordinates, communityGeometry(community))); assert(item.distance >= .02); }
  for (const item of records.nearby) { assert(!pointInCommunity(item.site.coordinates, communityGeometry(community))); assert(item.distance > .02 && item.distance <= 5); }
}
assert.equal(findCommunity('not-a-community'), undefined);
for (const [query, slug] of [['Town of Tonawanda','town-of-tonawanda'], ['City of Tonawanda','city-of-tonawanda'], ['Buffalo','buffalo'], ['Hamburg','hamburg']]) { const results = communityDiscoveryResults(query).filter((result) => result.kind === 'Communities'); assert.equal(results.filter(r=>r.reason==='Exact name or verified alias').length, 1); assert.equal(results[0].href, `/communities/${slug}`); }
assert.equal(communityDiscoveryResults('Tonawanda').filter((r) => r.kind === 'Communities').length, 3);
assert.equal(communityDiscoveryResults('North Tonawanda').filter((r) => r.kind === 'Communities').length, 1);
assert(communityDiscoveryResults('C915406').some((r) => r.href === '/sites/canalside-north-aud-block'));
console.log('Community tests passed: independent geometry/hole/multipolygon and distance checks; seven distinct municipal IDs; Town/City isolation; village inclusion; shared, nearby and review separation; source conflict exclusions; exact community and existing DEC-number searches.');
console.log(JSON.stringify(Object.fromEntries(communities.map((c) => [c.slug, Object.fromEntries(Object.entries(all[c.slug]).map(([key, value]) => [key, value.length]))])), null, 2));
