import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { registerHooks,createRequire } from 'node:module';
import { pathToFileURL,fileURLToPath } from 'node:url';
registerHooks({resolve(s,c,n){return n(s.startsWith('@/')?pathToFileURL(path.resolve('src',s.slice(2)+(path.extname(s)?'':'.ts'))).href:s,c);},load(u,c,n){return u.endsWith('.json')?{format:'module',shortCircuit:true,source:`export default ${fs.readFileSync(fileURLToPath(u),'utf8')};`}:n(u,c);}});
const require=createRequire(import.meta.url),{featuredSites}=require('../src/data/featured-sites.ts'),{researchUpdates}=require('../src/data/research-updates.ts');
const options=[...new Set(featuredSites.map(s=>s.municipality))].sort().map(label=>({label,ids:featuredSites.filter(s=>s.municipality===label).map(s=>s.id)}));
const snapshot={sites:JSON.parse(JSON.stringify(featuredSites)),updates:JSON.parse(JSON.stringify(researchUpdates)),options};
fs.mkdirSync('tmp/phase-two',{recursive:true});
if(process.argv.includes('--baseline')){fs.writeFileSync('tmp/phase-two/content-baseline.json',JSON.stringify(snapshot,null,2));console.log('Original selector options:',JSON.stringify(options));}
else{const before=JSON.parse(fs.readFileSync('tmp/phase-two/content-baseline.json','utf8'));assert.deepEqual(snapshot,before,'Original research, media, update archive or location wording changed');console.log(`PASS: ${featuredSites.length} complete original records, ${researchUpdates.length} updates and ${options.length} original community result sets unchanged.`);}
const audit=featuredSites.map(s=>({id:s.id,words:s.summary.trim().split(/\s+/).length,hasIntroduction:Boolean(s.summary.trim()),hasImage:Boolean(s.image),hasSources:Boolean(s.sources?.length),reviewed:s.story?.lastReviewed??null}));
fs.writeFileSync('tmp/phase-two/introduction-media-audit.json',JSON.stringify(audit,null,2));
console.log('Introduction/media audit:',JSON.stringify({records:audit.length,missingIntroductions:audit.filter(s=>!s.hasIntroduction).length,shorterThan60Words:audit.filter(s=>s.words<60).length,withImages:audit.filter(s=>s.hasImage).length}));
for(const id of ['cherry-farm','southtowns-awtf-ash-landfill','hamburg-landfill-former-nike-launch-area','bethlehem-steel']){const s=featuredSites.find(s=>s.id===id);console.log('Pilot',JSON.stringify({id:s.id,summary:s.summary,sources:s.sources?.slice(0,4),notes:s.story?.researchNotes}));}
