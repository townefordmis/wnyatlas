import './phase-two-audit.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
const require=createRequire(import.meta.url),{featuredSites}=require('../src/data/featured-sites.ts'),{communities}=require('../src/data/communities.ts'),{communityRecords}=require('../src/lib/community-records.ts');
const directory=JSON.parse(fs.readFileSync('src/data/community-directory.json'));
const {pointInCommunity,communityBoundaryMiles}=require('../src/lib/community-geography.ts');
const official=['municipal','place'].flatMap(n=>JSON.parse(fs.readFileSync(`tmp/phase-two/census-${n}-geometry.json`)).features);
for(const c of directory.communities.filter(c=>!c.guide)){const polygon=official.find(f=>f.properties.GEOID===c.id);assert(polygon,c.id);for(const a of c.associations.filter(a=>a.status==='inside')){const s=featuredSites.find(s=>s.id===a.id);assert(pointInCommunity(s.coordinates,polygon.geometry),`${c.id}/${s.id} outside`);assert(communityBoundaryMiles(s.coordinates,polygon.geometry)>=.02,`${c.id}/${s.id} at boundary`);}}
const baseline=JSON.parse(fs.readFileSync('tmp/phase-two/content-baseline.json'));
assert.equal(new Set(directory.communities.map(c=>c.id)).size,directory.communities.length);
const diffs=[];
for(const old of baseline.options){
 const cross=directory.crosswalk.find(c=>c.label===old.label);assert(cross,old.label);assert.deepEqual(cross.originalIds,old.ids);
 const ids=new Set([...cross.destinations.flatMap(id=>{const c=directory.communities.find(c=>c.id===id);assert(c,id);return c.associations.map(a=>a.id);}),...cross.unresolvedIds]);
 const missing=old.ids.filter(id=>!ids.has(id));assert.deepEqual(missing,[],old.label);
 const added=[...ids].filter(id=>!old.ids.includes(id)).sort();assert.deepEqual(added,cross.addedIds);
 diffs.push({label:old.label,missing,added,unresolved:cross.unresolvedIds});
}
const guideCounts={};for(const g of communities){const r=communityRecords(g),c=directory.communities.find(c=>c.id===g.id);guideCounts[g.slug]=Object.fromEntries(Object.entries(r).map(([k,v])=>[k,v.length]));for(const [key,status] of [['within','inside'],['shared','wider area'],['nearby','nearby'],['review','unresolved']])assert.deepEqual(c.associations.filter(a=>a.status===status).map(a=>a.id).sort(),r[key].map(a=>a.site.id).sort());}
const {eligibleFacts,dailyFactIndex,westernNewYorkDay}=require('../src/lib/daily-facts.ts'),{atlasFacts}=require('../src/data/atlas-facts.ts');
const day='2026-12-18',fact=atlasFacts[0];
assert.equal(eligibleFacts([],day).length,0);assert.equal(dailyFactIndex(0,day),-1);assert.equal(eligibleFacts(atlasFacts,day).length,1);assert.equal(dailyFactIndex(1,day),0);
for(const changed of [{status:'withdrawn'},{status:'draft'},{sourceStatus:'withdrawn'},{expires:'2026-12-17'},{reviewed:'2026-12-19'}])assert.equal(eligibleFacts([{...fact,...changed}],day).length,0);
const before=westernNewYorkDay(new Date('2026-12-19T04:59:59Z')),after=westernNewYorkDay(new Date('2026-12-19T05:00:00Z'));assert.equal(before,'2026-12-18');assert.equal(after,'2026-12-19');assert.notEqual(dailyFactIndex(3,before),dailyFactIndex(3,after));assert.equal(dailyFactIndex(3,before),dailyFactIndex(3,before));
assert.equal(westernNewYorkDay(new Date('2027-07-02T03:59:59Z')),'2027-07-01');assert.equal(westernNewYorkDay(new Date('2027-07-02T04:00:00Z')),'2027-07-02');
for(const f of atlasFacts){const site=featuredSites.find(s=>s.id===f.recordId);assert(site);assert(site.sources.some(s=>s.url===f.sourceUrl));assert.equal(createHash('sha256').update(JSON.stringify(site)).digest('hex'),f.recordRevision);}
const {homeUpdates,updateAnchor}=require('../src/data/home-updates.ts');assert.equal(homeUpdates.length,3);assert.equal(homeUpdates[1].originals.length,2);assert.equal(homeUpdates[1].href,'/accountability?topic=EPA+removal+records#records');assert.equal(new Set(baseline.updates.map(updateAnchor)).size,baseline.updates.length);
const {readingIntroductions}=require('../src/data/reading-introductions.ts');for(const [id,intro] of Object.entries(readingIntroductions)){const site=featuredSites.find(s=>s.id===id),words=intro.paragraphs.map(p=>p.text).join(' ').split(/\s+/).length;assert(words>=60&&words<=90,`${id}: ${words}`);for(const p of intro.paragraphs)for(const index of p.sourceIndexes)assert(site.sources[index]);}
fs.writeFileSync('tmp/phase-two/unit-results.json',JSON.stringify({legacyOptions:baseline.options.length,canonicalChoices:directory.communities.length,guideCounts,crosswalk:diffs,tests:'Research equality; crosswalk union and added IDs; guide identity; daily fact eligibility/withdrawal/expiry; winter/summer midnight; citation/revision; archive anchors; introduction lengths and citations all passed'},null,2));
console.log(`PASS Phase 2: ${baseline.options.length} legacy crosswalks, ${directory.communities.length} canonical choices, all seven guides, daily facts and editorial/archive checks.`);
