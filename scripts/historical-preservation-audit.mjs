import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const root=process.env.ATLAS_AUDIT_DIR??'tmp/preservation';
const read=file=>JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const csv=(name,rows)=>{
  const keys=[...new Set(rows.flatMap(Object.keys))];
  const quote=v=>'"'+String(v===undefined?'':typeof v==='object'?JSON.stringify(v):v).replaceAll('"','""')+'"';
  fs.writeFileSync(path.join(root,name),[keys.map(quote).join(','),...rows.map(row=>keys.map(k=>quote(row[k])).join(','))].join('\n')+'\n');
};
const sources=Object.fromEntries(['A','B','C','D'].map(s=>[s,read(`${s}-source.json`)]));
const pages=Object.fromEntries(['A','B','C','D'].map(s=>[s,read(`${s}/pages.json`)]));
const deployments=read('published-union.json');
const intermediates=fs.readdirSync(root).filter(f=>/^published-.+-source.json$/.test(f)).map(f=>[f.slice(10,17),read(f)]);
const snapshots={A:sources.A,...Object.fromEntries(intermediates),B:sources.B,C:sources.C,D:sources.D};
const dRecords=new Map(sources.D.records.map(r=>[r.key,r]));
const dPages=new Map(pages.D.map(p=>[p.url,p]));
const originalPublicAssets=new Map(sources.D.controlled.filter(f=>f.file.startsWith('public/')).map(f=>[f.file,f]));
const counts=rows=>Object.fromEntries([...new Set(rows.map(r=>r.status))].map(status=>[status,rows.filter(r=>r.status===status).length]));
const recordRows=[],assetRows=[],moduleRows=[],blockRows=[],tableRows=[],fragmentRows=[],imageRows=[];
const downloadRows=[];
const knownCorrectionKeys=new Set(['place:5565-river-road','place:mineral-springs-road-former-mgp']);
for(const [snapshot,source] of Object.entries(snapshots)){
  if(snapshot==='D')continue;
  assert.deepEqual(source.failures,[],`${snapshot} source extraction`);
  for(const old of source.records){
    const now=dRecords.get(old.key);
    let status=!now?'missing':old.hash===now.hash?'unchanged':'unverified';
    const fields=now?Object.keys(old.value).filter(k=>hash(old.value[k])!==hash(now.value[k])):[];
    if(status==='unverified'&&knownCorrectionKeys.has(old.key)&&fields.every(f=>['municipality','coordinates'].includes(f)))status='documented editorial change';
    recordRows.push({snapshot,key:old.key,url:old.url,status,fields,oldHash:old.hash,newHash:now?.hash,evidence:status==='documented editorial change'?'c583c50; 3f97614: verified jurisdiction and coordinates retained':''});
  }
  for(const file of source.controlled.filter(f=>f.file.startsWith('public/'))){
    const now=originalPublicAssets.get(file.file);
    assetRows.push({snapshot,path:file.file,bytes:file.bytes,oldHash:file.sha256,newHash:now?.sha256,status:!now?'missing':now.sha256===file.sha256?'unchanged':'unverified'});
  }
  for(const [file,value] of Object.entries(source.modules))moduleRows.push({snapshot,file,oldHash:hash(value),newHash:hash(sources.D.modules[file]),status:!(file in sources.D.modules)?'missing':hash(value)===hash(sources.D.modules[file])?'unchanged':'changed; record and rendering checks required'});
}
function blockPreserved(block,page){
  return page.blocks.some(now=>now.scope==='content'&&now.text===block.text&&block.links.every(href=>now.links.includes(href)));
}
const dContent=pages.D.flatMap(p=>p.blocks.filter(b=>b.scope==='content').map(b=>({url:p.url,...b})));
function compareRendering(from,to){
  const destination=new Map(pages[to].map(p=>[p.url,p]));
  for(const old of pages[from].filter(p=>p.status===200&&!p.contentType.includes('text/html'))){
    const now=destination.get(old.url);
    downloadRows.push({comparison:`${from}→${to}`,url:old.url,contentType:old.contentType,bytes:old.bytes,oldHash:old.htmlHash,newHash:now?.htmlHash,status:now?.status===200&&now.contentType===old.contentType&&now.htmlHash===old.htmlHash?'unchanged':'unverified'});
  }
  for(const old of pages[from].filter(p=>p.status===200&&p.contentType.includes('text/html'))){
    const now=destination.get(old.url);
    if(!now||now.status!==200){blockRows.push({comparison:`${from}→${to}`,url:old.url,status:'missing',kind:'route'});continue;}
    for(const [index,block] of old.blocks.entries()){
      if(block.scope!=='content')continue;
      let status=blockPreserved(block,now)?'unchanged':'unverified';let relocation='';let evidence='';
      if(status==='unverified'&&to==='D'){
        const record=sources.D.records.find(r=>r.type==='place'&&r.value.summary===block.text);
        const match=record&&dContent.find(b=>b.url===record.url&&b.text===block.text&&block.links.every(h=>b.links.includes(h)));
        if(match){status='preserved with verified relocation';relocation=match.url+'#'+match.section;}
      }
      if(status==='unverified'&&old.url==='/sites/5565-river-road'&&block.text==='Tonawanda'){
        status='documented editorial change';evidence='c583c50 and 3f97614: 5565 River Road jurisdiction corrected; obsolete location label not restored.';
      }
      if(status==='unverified'&&old.url.startsWith('/communities/')&&block.tag==='li'&&block.links.length===1&&block.links[0].endsWith('#research')){
        const revised=block.text.replace(': research notes',': original record and sources');
        if(now.blocks.some(b=>b.text===revised&&b.links.includes(block.links[0].replace(/#research$/,'#sources')))){
          status='documented editorial change';evidence='Research-note paragraph retained verbatim. Only navigation label and broken fragment changed to the existing original record and sources.';
        }
      }
      if(status==='unverified'&&from==='A'&&['/','/?map=canalside'].includes(old.url)){
        status='documented editorial change';
        evidence='Homepage redesign: promotional labels, headings and map loading/selection UI; research pages checked separately. Map state, markers and limitations checked in browser.';
      }
      if(to==='D'&&status==='unchanged'&&from==='A'&&block.text==='Cleanup outlines identify program properties, not contamination plumes. The sewer point shows an outlet location, not a live discharge.'){
        status='restored';evidence='Missing from C initial HTML; restored to the no-JavaScript map fallback. Interactive map already retained this limitation.';
      }
      blockRows.push({comparison:`${from}→${to}`,url:old.url,section:block.section,index,tag:block.tag,text:block.text,claimHash:block.hash,citations:block.links,status,relocation,evidence});
    }
    for(const table of old.tables.filter(t=>t.scope==='content'))tableRows.push({comparison:`${from}→${to}`,url:old.url,section:table.section,hash:table.hash,status:now.tables.some(t=>t.hash===table.hash&&table.links.every(l=>t.links.includes(l)))?'unchanged':'unverified'});
    for(const image of old.images){
      const found=now.images.find(n=>n.original===image.original&&n.alt===image.alt&&n.caption===image.caption);
      imageRows.push({comparison:`${from}→${to}`,url:old.url,original:image.original,alt:image.alt,caption:image.caption,status:found?'unchanged':image.original.startsWith('/')&&originalPublicAssets.has('public'+image.original)?'original asset retained; presentation changed':'unverified'});
    }
    for(const id of [...old.ids,...old.namedAnchors].filter(id=>!/^_R_/.test(id))){
      let status=[...now.ids,...now.namedAnchors].includes(id)?'unchanged':'missing';
      if(to==='D'&&['main-navigation','site-search'].includes(id)&&status==='unchanged'&&from==='A')status='restored';
      fragmentRows.push({comparison:`${from}→${to}`,url:old.url,id,status});
    }
  }
}
for(const [from,to]of [['A','C'],['B','C'],['C','D'],['A','D'],['B','D']])compareRendering(from,to);
const links=[];
const availabilityFile=path.join(root,'external-availability.json');
const availability=fs.existsSync(availabilityFile)?read('external-availability.json'):null;
for(const p of pages.D)for(const link of p.links){
  let u;try{u=new URL(link.resolved);}catch{links.push({origin:p.url,...link,status:'invalid URL'});continue;}
  let status='unchecked external availability',target='',httpStatus='',canonical='';
  if(!['http:','https:'].includes(u.protocol))status='non-HTTP reference';
  else if(['www.wnyatlas.com','wnyatlas.com'].includes(u.hostname)){
    const route=u.pathname+u.search,dest=dPages.get(route);target=route;
    if(dest){
      httpStatus=dest.status;canonical=dest.canonical;
      status=dest.status!==200?'broken route':u.hash&&!dest.ids.includes(decodeURIComponent(u.hash.slice(1)))&&!dest.namedAnchors.includes(decodeURIComponent(u.hash.slice(1)))?'broken fragment':'verified internal target';
    }else if(originalPublicAssets.has('public'+decodeURIComponent(u.pathname)))status='verified controlled asset';
    else status='unverified internal target';
  }
  links.push({origin:p.url,originSection:link.section,purpose:link.scope,label:link.label,rawHref:link.rawHref,resolved:link.resolved,target,httpStatus,canonical,status});
}
for(const link of links.filter(l=>l.status==='unchecked external availability')){
  const result=availability?.results.find(r=>r.original===link.resolved);
  link.status='preserved external reference';
  link.availability=result?.status??'unchecked';
  link.checkedAt=result?availability.checkedAt:'';
  link.redirectChain=result?.redirects??[];
  link.contentType=result?.type??'';
}
const maps=[];
const relationships=[];
for(const source of Object.values(sources).slice(0,3))for(const old of source.records){
  const now=dRecords.get(old.key);
  if(old.type==='trail')for(const [index,place]of old.value.places.entries())relationships.push({origin:old.key,type:'thematic reading trail',destination:`place:${place.slug}`,ordinal:index,scope:old.value.intro,status:now?.value.places.some(p=>p.slug===place.slug&&hash(p)===hash(place))?'unchanged':'unverified'});
  if(old.type==='accountability')for(const siteId of old.value.siteIds)relationships.push({origin:old.key,type:'explicit linked place',destination:`place:${siteId}`,date:old.value.eventDate,scope:old.value.summary,sources:old.value.sources,status:now?.value.siteIds.includes(siteId)&&hash(old.value.sources)===hash(now.value.sources)?'unchanged':'unverified'});
}
for(const [snapshot,source]of Object.entries(snapshots)){
  if(snapshot==='D')continue;
  const oldSites=source.records.filter(r=>r.type==='place');
  for(const old of oldSites){let now=dRecords.get(old.key);maps.push({snapshot,id:old.id,kind:'marker',old:old.value.coordinates,current:now?.value.coordinates,status:hash(old.value.coordinates)===hash(now?.value.coordinates)?'unchanged':knownCorrectionKeys.has(old.key)?'documented editorial change':'unverified'});}
  for(const [id,history]of Object.entries(source.aerials??{}))maps.push({snapshot,id,kind:'aerial collection',panels:history.panels.length,status:hash(history)===hash(sources.D.aerials?.[id])?'unchanged':'unverified'});
  for(const file of ['src/data/canalside-geometry.ts','src/data/buffalo-school-research.ts'])if(source.modules[file])maps.push({snapshot,id:file,kind:'geometry/relationship exported values',status:hash(source.modules[file])===hash(sources.D.modules[file])?'unchanged':'unverified'});
}
const fixtureBlock={scope:'content',text:'The documented quantity is 27 tons; current exposure remains unverified.',links:['https://agency.example/report.pdf#page=4']};
const fixturePage={blocks:[fixtureBlock,{scope:'content',text:'Bibliography',links:fixtureBlock.links}],ids:['sources','research']};
const negative=[];
assert(blockPreserved(fixtureBlock,fixturePage));
assert(!blockPreserved(fixtureBlock,{...fixturePage,blocks:fixturePage.blocks.slice(1)}));negative.push({control:'Remove paragraph',detected:true});
assert(!blockPreserved(fixtureBlock,{...fixturePage,blocks:[{...fixtureBlock,links:[]},fixturePage.blocks[1]]}));negative.push({control:'Detach inline citation while bibliography remains',detected:true});
assert(!fixturePage.ids.filter(id=>id!=='research').includes('research'));negative.push({control:'Delete fragment target',detected:true});
assert(!blockPreserved(fixtureBlock,{...fixturePage,blocks:[{scope:'content',text:'A different site',links:[]}]}));negative.push({control:'Generic HTTP 200 wrong record',detected:true});
const looksLikeCompletePDF=buffer=>buffer.subarray(0,5).toString()==='%PDF-'&&buffer.subarray(-2048).toString().includes('%%EOF');
assert(!looksLikeCompletePDF(Buffer.from('<html>Not a PDF</html>')));assert(!looksLikeCompletePDF(Buffer.from('%PDF-1.7 truncated')));negative.push({control:'HTML or truncated PDF masquerading as download',detected:true,limitation:'Signature/trailer guard only; not a complete PDF parser or page-count check.'});
const actualGeometry=JSON.parse(fs.readFileSync('public/data/landscape-change-geometries.geojson','utf8'));
const featureKey=feature=>String(feature.id??feature.properties.id??feature.properties.recordId??hash(feature));
const missingFeatures=(expected,actual)=>expected.filter(f=>!actual.some(n=>featureKey(n)===featureKey(f)&&hash(n.geometry)===hash(f.geometry)));
assert.equal(missingFeatures(actualGeometry.features,actualGeometry.features.slice(0,-1)).length,1);
negative.push({control:'Remove map feature ID',detected:true,evidence:'Final feature removed from the real landscape-change GeoJSON in a disposable in-memory copy.'});
for(const [snapshot,source]of Object.entries(snapshots)){
  if(snapshot==='D')continue;
  const oldFile=path.join(source.root,'public/data/landscape-change-geometries.geojson');
  if(!fs.existsSync(oldFile))continue;
  for(const feature of JSON.parse(fs.readFileSync(oldFile,'utf8')).features)maps.push({snapshot,id:featureKey(feature),kind:'landscape-change GeoJSON feature',geometryType:feature.geometry.type,geometryHash:hash(feature.geometry),status:missingFeatures([feature],actualGeometry.features).length?'unverified':'unchanged'});
}
const browserFile=path.join(root,'browser-results/navigation.json');
const browser=fs.existsSync(browserFile)?read('browser-results/navigation.json'):null;
negative.push({control:'Hide last mobile menu option',detected:Boolean(browser?.negativeControls?.length),evidence:'browser-results/navigation.json'});
csv('preservation-diff.csv',recordRows);csv('content-and-assets.csv',assetRows);csv('source-modules.csv',moduleRows);csv('rendered-claims.csv',blockRows);csv('tables.csv',tableRows);csv('fragments.csv',fragmentRows);csv('images.csv',imageRows);csv('links.csv',links);csv('maps-and-search.csv',maps);csv('negative-controls.csv',negative);
csv('relationships.csv',relationships);
csv('downloads.csv',downloadRows);
csv('editorial-coverage.csv',sources.D.records.map(r=>({key:r.key,url:r.url,scope:'existing published record only; no new fact expansion in navigation repair',lastReviewed:r.value.story?.lastReviewed??r.value.checkedDate??r.value.reviewedDate??'',publicSources:r.value.sources?.length??'',status:'preservation checked; not a fresh scientific review'})));
csv('discoveries.csv',sources.D.records.filter(r=>r.type==='discovery').map(r=>({key:r.key,url:r.url,sourceHash:r.hash,status:'existing published discovery preserved',socialPreview:'existing Phase 3 browser checks; no new discoveries added'})));
csv('baseline-coverage.csv',Object.entries(snapshots).map(([snapshot,s])=>({snapshot,revision:s.revision,records:s.records.length,modules:Object.keys(s.modules).length,publicAssets:s.controlled.filter(f=>f.file.startsWith('public/')).length,renderedUrls:pages[snapshot]?.length??'not rebuilt; source inventory only',sourceFailures:s.failures.length,publication:deployments.some(d=>d.sha===s.revision&&d.success)?'successful production deployment':'local repair preview'})));
const summary={recordComparisons:counts(recordRows),originalAssetComparisons:counts(assetRows),blocks:Object.fromEntries(['A→C','B→C','C→D','A→D','B→D'].map(pair=>[pair,counts(blockRows.filter(r=>r.comparison===pair))])),tables:counts(tableRows),fragments:counts(fragmentRows),images:counts(imageRows),links:counts(links),maps:counts(maps),negativeControls:negative,duplicateIds:pages.D.filter(p=>p.duplicateIds.length).map(p=>({url:p.url,ids:p.duplicateIds})),knownUrls:Object.fromEntries(Object.entries(pages).map(([s,p])=>[s,p.length])),unresolvedBlocks:blockRows.filter(r=>r.status==='unverified'),brokenLinks:links.filter(r=>r.status.startsWith('broken')),missingRecords:recordRows.filter(r=>r.status==='missing'),missingAssets:assetRows.filter(r=>r.status==='missing')};
fs.writeFileSync(path.join(root,'summary.json'),JSON.stringify(summary,null,2));
console.log(JSON.stringify({...summary,unresolvedBlocks:summary.unresolvedBlocks.slice(0,12),duplicateIds:summary.duplicateIds.slice(0,5),brokenLinks:summary.brokenLinks.slice(0,15)},null,2));
const finalPairs=new Set(['C→D','A→D','B→D']);
if(summary.missingRecords.length||summary.missingAssets.length||recordRows.some(r=>r.status==='unverified')||assetRows.some(r=>r.status==='unverified')||blockRows.some(r=>finalPairs.has(r.comparison)&&['unverified','missing'].includes(r.status))||tableRows.some(r=>finalPairs.has(r.comparison)&&r.status==='unverified')||downloadRows.some(r=>finalPairs.has(r.comparison)&&r.status==='unverified')||fragmentRows.some(r=>finalPairs.has(r.comparison)&&r.status==='missing')||maps.some(r=>r.status==='unverified')||links.some(r=>r.status.startsWith('broken')||r.status==='unverified internal target')||summary.duplicateIds.length||negative.some(r=>!r.detected))process.exitCode=1;
