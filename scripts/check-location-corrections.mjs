import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire, registerHooks } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
registerHooks({ resolve(specifier, context, next) { return next(specifier.startsWith('@/') ? pathToFileURL(path.resolve('src',specifier.slice(2)+(path.extname(specifier)?'':'.ts'))).href:specifier,context); }, load(url,context,next) { return url.endsWith('.json')?{format:'module',shortCircuit:true,source:`export default ${fs.readFileSync(fileURLToPath(url),'utf8')};`}:next(url,context); } });
const require = createRequire(import.meta.url);
const { featuredSites }=require('../src/data/featured-sites.ts');
const { communities }=require('../src/data/communities.ts');
const { communityRecords,communityGeometry }=require('../src/lib/community-records.ts');
const { pointInCommunity }=require('../src/lib/community-geography.ts');
const directory='tmp/location-fixes';
const membership=Object.fromEntries(communities.map((c)=>[c.slug,Object.fromEntries(Object.entries(communityRecords(c)).map(([group,records])=>[group,records.map(({site})=>site.id)]))]));
if(process.argv.includes('--baseline')) { fs.writeFileSync(`${directory}/baseline-sites.json`,JSON.stringify(featuredSites,null,2)); fs.writeFileSync(`${directory}/baseline-membership.json`,JSON.stringify(membership,null,2)); fs.copyFileSync('src/data/community-boundaries.json',`${directory}/baseline-community-boundaries.json`); console.log('Location correction baseline captured.'); }
else {
 const before=JSON.parse(fs.readFileSync(`${directory}/baseline-sites.json`,'utf8'));
 const changed=[];
 for(const old of before) { const next=featuredSites.find((s)=>s.id===old.id); assert(next,`Missing ${old.id}`); const a=structuredClone(old), b=JSON.parse(JSON.stringify(next)); if(['5565-river-road','mineral-springs-road-former-mgp'].includes(old.id)) { assert.notDeepEqual(a.coordinates,b.coordinates); delete a.coordinates;delete b.coordinates; if(old.id==='5565-river-road'){assert.equal(b.municipality,'Town of Tonawanda'); b.municipality=a.municipality;} assert.deepEqual(b.sources.slice(0,a.sources.length),a.sources); b.sources=b.sources.slice(0,a.sources.length); changed.push(old.id); } assert.deepEqual(b,a,`Unintended research change: ${old.id}`); }
 assert.equal(featuredSites.length,before.length); assert.equal(changed.length,2);
 const read=(name)=>JSON.parse(fs.readFileSync(`${directory}/${name}.json`,'utf8').replace(/^\uFEFF/,''));
 const dec=read('dec-boundaries'), town=communities.find((c)=>c.slug==='town-of-tonawanda'),city=communities.find((c)=>c.slug==='city-of-tonawanda');
 for(const [id,code,parcel] of [['5565-river-road','915239','river-parcel'],['mineral-springs-road-former-mgp','V00195','mineral-parcel']]){const site=featuredSites.find((s)=>s.id===id);assert(pointInCommunity(site.coordinates,dec.features.find((f)=>f.properties.SITECODE===code).geometry)); assert(pointInCommunity(site.coordinates,read(parcel).features[0].geometry));}
 const river=featuredSites.find((s)=>s.id==='5565-river-road'), mineral=featuredSites.find((s)=>s.id==='mineral-springs-road-former-mgp');
 assert(pointInCommunity(river.coordinates,communityGeometry(town)));assert(!pointInCommunity(river.coordinates,communityGeometry(city)));assert(pointInCommunity(mineral.coordinates,read('west-seneca-boundary').features[0].geometry));
 assert(membership['town-of-tonawanda'].within.includes(river.id));assert(!membership['city-of-tonawanda'].within.includes(river.id));
 for(const slug of ['buffalo','town-of-tonawanda','city-of-tonawanda']) for(const id of [river.id,mineral.id]) assert(!membership[slug].review.includes(id));
 const oldBounds=read('baseline-community-boundaries'), newBounds=JSON.parse(fs.readFileSync('src/data/community-boundaries.json','utf8'));
 for(const old of oldBounds.features.filter((f)=>!['3602975000','3602974166'].includes(f.properties.geoid)))assert.deepEqual(newBounds.features.find((f)=>f.properties.geoid===old.properties.geoid),old);
 fs.writeFileSync(`${directory}/corrected-membership.json`,JSON.stringify(membership,null,2));
 const prior=read('baseline-membership'); for(const slug of Object.keys(membership)) for(const group of ['within','review','shared']) { const added=membership[slug][group].filter((id)=>!prior[slug][group].includes(id)), removed=prior[slug][group].filter((id)=>!membership[slug][group].includes(id)); if(added.length||removed.length) console.log('Membership change',JSON.stringify({slug,group,added,removed})); }
 console.log(`Location correction checks passed: ${before.length} original records retained; only two authorized locations, one municipal label and appended sources changed; DEC footprint, county parcel and municipal containment verified.`);
 console.log(JSON.stringify(Object.fromEntries(Object.entries(membership).map(([slug,groups])=>[slug,Object.fromEntries(Object.entries(groups).map(([group,ids])=>[group,ids.length]))])),null,2));
}
