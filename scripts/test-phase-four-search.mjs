import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import {createRequire,registerHooks} from 'node:module';
import {pathToFileURL,fileURLToPath} from 'node:url';
registerHooks({resolve(specifier,context,next){return next(specifier.startsWith('@/')?pathToFileURL(path.resolve('src',specifier.slice(2)+(path.extname(specifier)?'':'.ts'))).href:specifier,context);},load(url,context,next){return url.endsWith('.json')?{format:'module',shortCircuit:true,source:`export default ${fs.readFileSync(fileURLToPath(url),'utf8')};`}:next(url,context);}});
const require=createRequire(import.meta.url);
const {communityDiscoveryResults:search}=require('../src/lib/community-search.ts');
const {buffaloSchoolCampuses}=require('../src/data/buffalo-school-research.ts');
const waterfront=buffaloSchoolCampuses.find(c=>c.schools.some(s=>s.name.includes('WATERFRONT')));
const tapestry=buffaloSchoolCampuses.find(c=>c.schools.some(s=>s.name.includes('TAPESTRY')));
const cases=[['Waterfront School',waterfront],['Waterfront Elementary',waterfront],['Waterfront Elementary School',waterfront],['Tapestry',tapestry],['Tapestry Charter School',tapestry]];
for(const [query,campus]of cases){assert(campus,'Verified campus fixture');const results=search(query);assert.equal(results[0]?.href,`/schools/${campus.id}`,`${query} must open the published campus history first, rather than a neighboring cleanup property`);}
assert(search('C915279').some(r=>r.href==='/sites/1827-fillmore-former-quarry'));
assert(!search('182 Fillmore Ave').some(r=>r.href==='/sites/1827-fillmore-former-quarry'&&r.reason==='Exact address'));
console.log('PASS Phase 4 critical search: five school names, verified cleanup ID, and incorrect house-number protection.');
