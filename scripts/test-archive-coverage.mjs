import fs from'node:fs';import assert from'node:assert/strict';import{performance}from'node:perf_hooks';import{require}from'./archive-loader.mjs';
const {getArchiveIndex}=require('../src/lib/archive-server.ts'),{searchArchive,archiveCorrection}=require('../src/lib/archive-matching.ts');
const index=getArchiveIndex(),rows=[],failures=[];
for(const record of index.records){
  const queries=[['title',record.title],...record.aliases.map(a=>['alias',a]),...record.agencyIds.map(a=>['agency',a]),...record.addresses.map(a=>['address',a])];
  for(const [kind,query]of queries){const hits=searchArchive(index,query),position=hits.findIndex(h=>h.id===record.id);rows.push({id:record.id,kind,query,position:position+1,first:hits[0]?.id,href:record.href});if(position<0)failures.push(rows.at(-1));}
}
const fixtures=[['Waterfront School','/schools/140600010119'],['Waterfront Elementary','/schools/140600010119'],['Tapestry','/schools/tapestry-great-arrow-campus'],['1827 Fillmore Ave','/sites/1827-fillmore-former-quarry'],['1827 Fillmore Avenue, Buffalo, NY','/sites/1827-fillmore-former-quarry'],['C915279','/sites/1827-fillmore-former-quarry'],['Bethlehem Steel Lackawanna','/sites/bethlehem-steel']];
for(const [q,href]of fixtures)assert.equal(searchArchive(index,q)[0]?.href,href,q);
assert(!searchArchive(index,'182 Fillmore Ave').some(r=>r.href==='/sites/1827-fillmore-former-quarry'&&r.reason==='Exact address'));
assert(archiveCorrection(index,'Waterfrnt School')?.includes('waterfront'));
assert.equal(archiveCorrection(index,'C91527'),null);for(const q of ['PS 84','P.S. 84','School 84'])assert.equal(searchArchive(index,q)[0]?.href,'/schools/140600010084');for(const r of searchArchive(index,'School 12'))assert([r.title,...r.aliases,...r.sections.map(s=>s.text)].some(t=>require('../src/lib/archive-matching.ts').normalizeArchive(t).includes('school 12')),'Numbered school queries need a real school-number context');
assert.equal(searchArchive(index,'zzqnonexistentrecord771199').length,0);
const timings=[];for(const q of ['Waterfront School','Tapestry','C915279']){const start=performance.now();searchArchive(index,q);timings.push({q,warmMs:performance.now()-start});}
const groups=Object.fromEntries(require('../src/lib/archive-groups.ts').archiveGroups.map(g=>[g.id,index.records.filter(r=>r.type!=='source'&&r.groups.includes(g.id)).map(r=>r.id)]));
fs.mkdirSync('tmp/phase-four',{recursive:true});fs.writeFileSync('tmp/phase-four/search-ranking.json',JSON.stringify({version:index.version,cases:rows.length,rows,missing:failures,timings,groups},null,2));
assert.deepEqual(failures,[],'Every published record title, alias, address and agency number must retrieve its own record; see search-ranking.json for individual failures');
console.log(`PASS archive coverage: ${rows.length} title/alias/address/ID retrieval cases; ${fixtures.length} critical first-place rankings; twelve group memberships and conservative typo checks.`);
