import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {publicPage} from './archive-html.mjs';
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT_MODULE??'playwright');
const base=process.env.ATLAS_URL??'http://127.0.0.1:3130',out=process.env.RIVER_ROAD_OUTPUT??'.tmp/river-road-release/browser';
fs.mkdirSync(out,{recursive:true});
const caseId='financial-tonawanda-coke-oil-spill-prevention-settlement';
const targets=['/sites/ashland-tank-75','/sites/riverview-industrial-center-5335','/sites/4630-river-road','/sites/roblin-steel-tonawanda','/sites/tonawanda-coke','/accountability/'+caseId];
const browser=await chromium.launch({executablePath:process.env.EDGE_PATH,headless:true,args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
 const context=await browser.newContext({viewport:{width:1363,height:936},hasTouch:true,reducedMotion:'reduce'});
 await context.route(/counterapi|google-analytics|googletagmanager/,route=>route.abort());
 const page=await context.newPage(),errors=[],pages=[],layouts=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('console',message=>{if(/hydration|hydrated|Minified React error/i.test(message.text()))errors.push(message.text());});
 for (const width of [1363,390]) for (const path of targets) {
  await page.setViewportSize({width,height:width>1000?936:844});
  assert.equal((await page.goto(base+path)).status(),200,path);
  assert.equal(await page.locator('h1:visible').count(),1,path);
  assert.equal(await page.locator('.preview-banner').count(),0);
  assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'index, follow');
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://www.wnyatlas.com'+path);
  assert(await page.locator('meta[property="og:image"]').getAttribute('content'));
  assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),path+' overflow');
  assert.equal(await page.locator('.explore-next-grid>a').count(),2,path+' Explore next');
  const html=await page.content();
  if(width===1363)pages.push({path,...publicPage(html)});
  if(path.startsWith('/sites/')){
   const sources=page.locator('a[href="#sources"]:visible').first();
   if(await sources.count()) await sources.tap(); else await page.goto(base+path+'#sources');
   await page.locator('#sources').waitFor({state:'visible'});
  }
  if(width===390&&['/sites/ashland-tank-75','/sites/4630-river-road'].includes(path)){
   await page.goto(base+path);await page.screenshot({path:out+'/'+path.split('/').at(-1)+'-mobile.png'});
  }
  layouts.push({path,width});
 }
 const queries=[['915008B','place:ashland-tank-75'],['4625 River Road','place:ashland-tank-75'],['5335 River Road','place:riverview-industrial-center-5335'],['915225','place:riverview-industrial-center-5335'],['C915258','place:4630-river-road'],['4630 River Road','place:4630-river-road'],['Envirotek II','place:roblin-steel-tonawanda'],['Tonawanda Coke oil-spill prevention settlement','accountability:'+caseId]];
 for(const[q,id]of queries){const response=await context.request.get(base+'/api/search?q='+encodeURIComponent(q)+'&limit=50');assert.equal(response.status(),200);const result=await response.json();assert.equal(result.results[0]?.id,id,q+' first match');}
 await page.goto(base+'/communities/town-of-tonawanda');
 for(const id of ['ashland-tank-75','riverview-industrial-center-5335','4630-river-road'])assert.equal(await page.locator(`#local-records [data-site-id="${id}"]`).count(),1,id+' Town membership');
 await page.goto(base+'/groups');assert.equal(await page.locator('.archive-group-card').count(),12);
 await page.goto(base+'/#map');await page.locator('#atlas-search').waitFor();
 for(const [q,label] of [['915008B','Tank 75'],['5335 River Road','Riverview'],['C915258','4630']]){await page.locator('#atlas-search').fill(q);await page.waitForFunction(label=>document.querySelectorAll('.map-site-list button').length===1&&document.querySelector('.map-site-list')?.textContent.includes(label),label);}
 await page.goto(base+'/enforcement');assert.match(await page.locator('main').innerText(),/Tonawanda Coke oil-spill prevention settlement/);
 assert.match(await page.locator('main').innerText(),/\$40,000/);
 const plain=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}}),nojs=await plain.newPage();
 for(const path of targets.slice(0,3)){assert.equal((await nojs.goto(base+path)).status(),200);assert.equal(await nojs.locator('h1').count(),1);assert(await nojs.locator('#sources a').count()>=3);}
 await plain.close();
 // Editorial queue notes are preserved by the source test; the UI intentionally filters them.
 if(process.env.RIVER_ROAD_BASELINE){const old=JSON.parse(fs.readFileSync(process.env.RIVER_ROAD_BASELINE,'utf8'));for(const id of ['tonawanda-coke','roblin-steel-tonawanda']){const record=old.records.find(r=>r.key==='place:'+id).value,current=pages.find(p=>p.path==='/sites/'+id),texts=new Set(current.sections.map(s=>s.text)),hrefs=new Set(current.links.map(l=>l.href));for(const field of['background','documentedImpacts','cleanupAndControls','presentDay'])for(const text of record.story[field])assert(texts.has(text),id+' lost '+text.slice(0,60));for(const source of record.sources)assert(hrefs.has(source.url),id+' lost source');}}
 assert.deepEqual(errors,[]);
 fs.writeFileSync(out+'/checks.json',JSON.stringify({base,layouts,searchQueries:queries.length,pages:targets,groups:12,sourceLinks:true,townMembership:true,mapSearch:true,noScript:true,pageErrors:errors,result:'passed'},null,2));
 console.log('PASS six published records, twelve desktop/mobile layouts, eight ID/address/alias searches, map filters, Town guide, twelve groups, sharing metadata, sources, original narratives and no-script records.');
}finally{await browser.close();}
