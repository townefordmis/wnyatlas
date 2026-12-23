import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {require} from './archive-loader.mjs';

const directory=process.argv[2]??'.tmp/river-road-release';
const before=JSON.parse(fs.readFileSync(directory+'/before-source.json','utf8'));
const after=JSON.parse(fs.readFileSync(directory+'/after-source.json','utf8'));
const current=new Map(after.records.map(record=>[record.key,record]));
const changed=new Set(['place:tonawanda-coke','place:roblin-steel-tonawanda']);
function retained(old,value,path='') {
  if (path.endsWith('.lastReviewed')) {assert.equal(value,'December 23, 2026');return;}
  if (typeof old==='string'&&path.endsWith('.summary')) {assert(value.startsWith(old),path);return;}
  if (Array.isArray(old)) {
    let offset=0;
    for (const item of old) {
      const position=value.findIndex((candidate,index)=>index>=offset&&JSON.stringify(candidate)===JSON.stringify(item));
      assert(position>=0,'Original array item lost: '+path);
      offset=position+1;
    }
    return;
  }
  if (old&&typeof old==='object') {for(const [key,item]of Object.entries(old))retained(item,value[key],path+'.'+key);return;}
  assert.deepEqual(value,old,path);
}
for (const record of before.records) {
  const now=current.get(record.key);assert(now,'Missing original record '+record.key);
  if (changed.has(record.key)) retained(record.value,now.value,record.key);
  else assert.deepEqual(now.value,record.value,record.key+' changed unexpectedly');
}
assert.equal(after.records.length-before.records.length,9);
assert.deepEqual(after.aerials,before.aerials);
const allowed=new Set(['src/data/accountability.ts','src/data/coordinate-reviews.json','src/data/deep-history-features.ts','src/data/enforcement-actions.ts','src/data/featured-sites.ts','src/data/gap-audit-sites.ts','src/data/historic-cleanup-expansion.ts','src/data/research-updates.ts','src/data/site-stories.ts','src/data/explore-next-links.json','src/data/explore-next-curated.json']);
const hashes=new Map(after.controlled.map(file=>[file.file,file.sha256]));
for (const file of before.controlled) if(!allowed.has(file.file)) assert.equal(hashes.get(file.file),file.sha256,file.file);
for (const file of ['src/data/explore-next-links.json','src/data/explore-next-curated.json','src/data/coordinate-reviews.json']) {
  const old=JSON.parse(execFileSync('git',['show',before.revision+':'+file],{encoding:'utf8'}));
  const now=JSON.parse(fs.readFileSync(file,'utf8'));
  for (const [key,value]of Object.entries(old)) assert.deepEqual(now[key],value,file+' '+key);
}
const oldFeatures=before.modules['src/data/deep-history-features.ts'].deepHistoryFeatures;
const newFeatures=after.modules['src/data/deep-history-features.ts'].deepHistoryFeatures;
for (const [id,value] of Object.entries(oldFeatures)) {
  if (id==='tonawanda-coke') retained(value,newFeatures[id],id);
  else assert.deepEqual(newFeatures[id],value,id+' feature changed');
}
const {featuredSites}=require('../src/data/featured-sites.ts');
const {communityRecords,communityGeometry}=require('../src/lib/community-records.ts');
const {communities}=require('../src/data/communities.ts');
const {pointInCommunity}=require('../src/lib/community-geography.ts');
const {enforcementActions}=require('../src/data/enforcement-actions.ts');
const {accountabilityStories}=require('../src/data/accountability.ts');
const points=JSON.parse(fs.readFileSync(directory+'/points.json','utf8')).features;
const boundaries=JSON.parse(fs.readFileSync(directory+'/boundaries.json','utf8')).features;
const mapping={'ashland-tank-75':'915008B','riverview-industrial-center-5335':'915225','4630-river-road':'C915258'};
const town=communities.find(c=>c.slug==='town-of-tonawanda'),city=communities.find(c=>c.slug==='city-of-tonawanda');
const townIds=new Set(communityRecords(town).within.map(record=>record.site.id));
assert.equal(featuredSites.length,238);
assert.equal(new Set(featuredSites.map(site=>site.id)).size,238);
for (const [id,code]of Object.entries(mapping)) {
  const site=featuredSites.find(site=>site.id===id),official=points.find(feature=>feature.attributes.SITECODE===code);
  assert(site&&official,id);
  assert.deepEqual(site.coordinates,[official.geometry.x,official.geometry.y],id+' official point');
  assert(pointInCommunity(site.coordinates,communityGeometry(town))&&!pointInCommunity(site.coordinates,communityGeometry(city)),id+' jurisdiction');
  assert(townIds.has(id),id+' community membership');
  const polygon=boundaries.find(feature=>feature.properties.SITECODE===code);
  if(polygon) assert(pointInCommunity(site.coordinates,polygon.geometry),id+' DEC boundary');
  assert(site.decSiteNumbers.includes(code));
  assert(site.story.background.length&&site.story.cleanupAndControls.length&&site.sources.length>=3);
}
const action=enforcementActions.find(action=>action.name==='Tonawanda Coke oil-spill prevention settlement');
assert.equal(action.numericAmount,40000);
assert.equal(action.year,1999);
assert.equal(action.relatedSiteId,'tonawanda-coke');
const financial=accountabilityStories.find(story=>story.id==='financial-tonawanda-coke-oil-spill-prevention-settlement');
assert.equal(financial.eventDate,'1999-01-21');
assert.equal(financial.checkedDate,'2026-12-23');
assert(financial.sources[0].url===action.source.url);
console.log(`PASS ${before.records.length} original records retained; 3 new sites, 1 distinct financial case and 5 updates; official points/jurisdictions; original sources, assets, aerials and Explore next preserved.`);
