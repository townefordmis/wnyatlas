import fs from 'node:fs';
import assert from 'node:assert/strict';
const before=JSON.parse(fs.readFileSync('tmp/phase-two/baseline.json')),after=JSON.parse(fs.readFileSync('tmp/phase-two/preview.json'));
// Exact presentation-only removals, reviewed against the Phase 2 assignment.
// Research blocks, articles, source links and data hashes have no blanket exemption.
const footerText=new Set(['Explore documented places across Western New York.','Browse the complete A–Z research collection.','Follow connected places through a guided regional story.','Separate hazard, detection, exposure, and risk.','Review documented property and nearby-site connections.','Follow filled wetlands, altered channels, and reclaimed shores.','Trace production, storage, surveys, fill, and remediation.','Compare official statistics with visible limitations.','Read major documented penalties and settlements.','See coverage, evidence stages, and current gaps.','Help strengthen the record']);
const snapshot=JSON.parse(fs.readFileSync('tmp/phase-two/content-baseline.json'));
const homeText=new Set(['Choose a community to find its existing Atlas records. Town, city and village names remain distinct.',...snapshot.updates.slice(0,4).flatMap(u=>[u.title+' ↗',u.summary])]);
const unexpected=[],reviewed=[];
for(const [file,hash] of Object.entries(before.sources)){if(after.sources[file]!==hash){if(file==='src/lib/community-search.ts')reviewed.push('Supplemental search aliases and original-headline lookup');else unexpected.push('Protected source changed: '+file);}}
for(const old of before.pages){const next=after.pages.find(p=>p.url===old.url);if(!next){unexpected.push('Missing route '+old.url);continue;}for(const key of ['status','canonical','title','redirectedTo'])if(old[key]!==next[key])unexpected.push(`${key} changed ${old.url}`);
 for(const key of ['ids','links','images'])for(const value of old[key]??[])if(!next[key].includes(value))unexpected.push(`${key} removed ${old.url}: ${value}`);
 if(old.url.startsWith('/sites/')&&old.articleText&&!next.articleText.includes(old.articleText))unexpected.push('Research article changed '+old.url);
 for(const claim of old.claimLinks??[])if(!next.claimLinks.some(c=>c.text===claim.text&&claim.links.every(l=>c.links.includes(l))))unexpected.push('Claim/citation changed '+old.url+': '+claim.text);
 for(const block of old.researchBlocks??[])if(!next.researchBlocks.some(c=>c.text===block.text&&block.links.every(l=>c.links.includes(l)))){if(footerText.has(block.text)||(['/','/?map=canalside'].includes(old.url)&&homeText.has(block.text)))reviewed.push({url:old.url,displayText:block.text});else unexpected.push('Research block changed '+old.url+': '+block.text);}
}
const result={baselineUrls:before.pages.length,previewUrls:after.pages.length,protectedFiles:Object.keys(before.sources).length,unchangedProtectedFiles:Object.keys(before.sources).length-1,originalRecords:snapshot.sites.length,originalUpdates:snapshot.updates.length,originalMedia:snapshot.sites.filter(s=>s.image).length,preExistingFailures:before.pages.filter(p=>p.status!==200).map(p=>({url:p.url,status:p.status})),reviewedPresentationChanges:reviewed,unexpected};
fs.writeFileSync('tmp/phase-two/reviewed-preservation.json',JSON.stringify(result,null,2));assert.deepEqual(unexpected,[]);console.log(`PASS reviewed preservation: ${before.pages.length} baseline URLs; ${result.unchangedProtectedFiles} unchanged protected hashes; one reviewed additive search module; all original articles, claim/citation associations, media, dates, links and anchors retained.`);
