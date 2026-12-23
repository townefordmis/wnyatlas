import fs from 'node:fs';import assert from 'node:assert/strict';
const dir=process.argv[2]??'.tmp/5335-focused';
const before=JSON.parse(fs.readFileSync(dir+'/before-source.json','utf8')),after=JSON.parse(fs.readFileSync(dir+'/after-source.json','utf8'));
const current=new Map(after.records.map(r=>[r.key,r.value]));
function retained(old,now,path){
 if(typeof old==='string'&&(/\.(summary|updateNote)$/.test(path))){assert(now.startsWith(old),path);return;}
 if(Array.isArray(old)){let offset=0;for(const item of old){const i=now.findIndex((v,i)=>i>=offset&&JSON.stringify(v)===JSON.stringify(item));assert(i>=0,'Original item lost: '+path);offset=i+1;}return;}
 if(old&&typeof old==='object'){for(const[k,v]of Object.entries(old))retained(v,now[k],path+'.'+k);return;}
 assert.deepEqual(now,old,path);
}
for(const r of before.records){if(r.key==='place:riverview-industrial-center-5335')retained(r.value,current.get(r.key),r.key);else assert.deepEqual(current.get(r.key),r.value,'Changed original '+r.key);}
assert.equal(after.records.length,before.records.length+1);
assert.equal(after.records.filter(r=>r.type==='place').length,239);
assert.deepEqual(after.aerials,before.aerials);assert.deepEqual(after.failures,[]);
for(const old of before.controlled)if(!['src/data/gap-audit-sites.ts','src/data/research-updates.ts'].includes(old.file))assert.equal(after.controlled.find(f=>f.file===old.file)?.sha256,old.sha256,old.file);
const old=before.records.find(r=>r.key==='place:riverview-industrial-center-5335').value,now=current.get('place:riverview-industrial-center-5335');
assert.deepEqual(now.coordinates,old.coordinates);assert.deepEqual(now.decSiteNumbers,['915225']);assert.equal(new Set(now.aliases).size,now.aliases.length);assert.equal(now.sources.length,old.sources.length+6);
assert(now.story.timeline.findIndex(e=>e.period==='December 17, 2009')<now.story.timeline.findIndex(e=>e.period==='March–April 2010'),'Grant must precede 2010 follow-up');
const originalRows=JSON.parse(fs.readFileSync(dir+'/official-narratives.json','utf8'));
for(const n of ['1109400','0902367','8907712']){assert.equal(originalRows[n].Address1.trim().toLowerCase(),'5335 river road');assert.equal(originalRows[n].County.trim(),'Erie');}
assert.equal(originalRows['1109400'].CloseDate.slice(0,10),'2013-02-22');
console.log('PASS: all 319 original records retained; only canonical 5335 expanded; original paragraphs, source order, marker, DEC identity, assets, groups and related links preserved.');
