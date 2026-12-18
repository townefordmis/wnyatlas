// Reproducible presentation crosswalk. Raw research and map geometry are never edited.
import './phase-two-audit.mjs';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const {featuredSites}=require('../src/data/featured-sites.ts');
const {communities}=require('../src/data/communities.ts');
const {communityRecords}=require('../src/lib/community-records.ts');
const {pointInCommunity,communityBoundaryMiles}=require('../src/lib/community-geography.ts');
const read=n=>JSON.parse(fs.readFileSync(`tmp/phase-two/census-${n}-geometry.json`));
const municipal=read('municipal').features.filter(f=>['25','43'].includes(f.properties.LSADC));
const villages=read('place').features.filter(f=>f.properties.LSADC==='47');
const counties={'003':'Allegany','009':'Cattaraugus','013':'Chautauqua','029':'Erie','037':'Genesee','063':'Niagara','073':'Orleans','121':'Wyoming'};
const source='https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Places_CouSub_ConCity_SubMCD/MapServer/';
const norm=s=>s.toLowerCase().replace(/\b(town|city|village) of\s+/g,'').replace(/\b(town|city|village)\b/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const old=JSON.parse(fs.readFileSync('tmp/phase-two/content-baseline.json')).options;
const parts=label=>label.split(/\s+(?:and|corridor)\s*|\s*[/,–]\s*/).map(norm).filter(Boolean);
const wanted=new Set(old.flatMap(o=>parts(o.label)));
const features=[...municipal,...villages].filter(f=>wanted.has(norm(f.properties.BASENAME))||communities.some(c=>c.id===f.properties.GEOID));
const catalog=features.map(f=>{
 const p=f.properties,g=communities.find(c=>c.id===p.GEOID),kind=p.LSADC==='25'?'City':p.LSADC==='43'?'Town':'Village';
 const rings=f.geometry.type==='Polygon'?f.geometry.coordinates:f.geometry.coordinates.flat();
 const points=rings.flat(),center=[points.reduce((n,p)=>n+p[0],0)/points.length,points.reduce((n,p)=>n+p[1],0)/points.length];
 // Move boundary samples slightly inward: a shared border alone is not county membership.
 const samples=points.filter((_,i)=>i%Math.max(1,Math.floor(points.length/40))===0).map(p=>[p[0]*.999+center[0]*.001,p[1]*.999+center[1]*.001]).filter(p=>pointInCommunity(p,f.geometry));
 const county=p.COUNTY?counties[p.COUNTY]:[...new Set(municipal.filter(parent=>samples.some(point=>pointInCommunity(point,parent.geometry))).map(parent=>counties[parent.properties.COUNTY]))].sort().join(' / ');
 return {id:p.GEOID,name:`${p.BASENAME} (${kind.toLowerCase()})`,baseName:p.BASENAME,kind,county:county||'Regional',guide:g?`/communities/${g.slug}`:null,source:source+(kind==='Village'?'4':'1'),aliases:old.filter(o=>parts(o.label).includes(norm(p.BASENAME))).map(o=>o.label),associations:[]};
});
for(const c of catalog){
 const guide=communities.find(g=>g.id===c.id),f=features.find(f=>f.properties.GEOID===c.id);
 if(guide){ const r=communityRecords(guide);for(const [key,status] of [['within','inside'],['shared','wider area'],['nearby','nearby'],['review','unresolved']]) for(const {site} of r[key]) c.associations.push({id:site.id,status}); }
 else for(const s of featuredSites){
  const inside=pointInCommunity(s.coordinates,f.geometry),distance=communityBoundaryMiles(s.coordinates,f.geometry);
  const candidates=parts(s.municipality),explicit=candidates.includes(norm(c.baseName))&&candidates.length>1&&!['Niagara','Tonawanda'].includes(c.baseName);
  if(distance<.02&&inside)c.associations.push({id:s.id,status:'unresolved'});
  else if(explicit)c.associations.push({id:s.id,status:'wider area'});
  else if(inside)c.associations.push({id:s.id,status:'inside'});
 }
}
const retained=catalog.filter(c=>c.guide||c.associations.length).sort((a,b)=>a.county.localeCompare(b.county)||a.baseName.localeCompare(b.baseName)||a.kind.localeCompare(b.kind));
const crosswalk=old.map(o=>{
 const tokens=parts(o.label);
 const destinations=retained.filter(c=>tokens.includes(norm(c.baseName))&&(!/^Town of /i.test(o.label)||c.kind==='Town')&&(!/^City of /i.test(o.label)||c.kind==='City'));
 const covered=new Set(destinations.flatMap(c=>c.associations.map(a=>a.id)));
 return {label:o.label,originalIds:o.ids,destinations:destinations.map(c=>c.id),legacyHref:`/communities/browse?legacy=${encodeURIComponent(o.label)}`,reviewReason:/^(Niagara|Tonawanda)( \/ Niagara River)?$/.test(o.label)?'Unqualified original wording remains unresolved; any inside association describes only the independently checked representative point.':null,unresolvedIds:o.ids.filter(id=>!covered.has(id)),addedIds:[...covered].filter(id=>!o.ids.includes(id)).sort(),missingIds:[]};
});
const data={reviewed:'2026-12-18',baseline:'3f97614ec91fab1b3595c57fe39f68fa052a696e',method:'Inside means a mapped point within the cited administrative boundary, not an entire property. Seven existing guides retain their own county/Census boundary rules, five-mile nearby lists and review queue. Explicit multi-place wording supports wider-area context only. Unresolved legacy labels remain available verbatim. Point geometry does not prove contamination or jurisdiction of a whole waterway.',communities:retained,crosswalk};
fs.writeFileSync('src/data/community-directory.json',JSON.stringify(data,null,2)+'\n');
console.log(`Crosswalk: ${old.length} legacy labels, ${retained.length} canonical choices, ${crosswalk.reduce((n,c)=>n+c.unresolvedIds.length,0)} retained unresolved memberships.`);
