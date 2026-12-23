import fs from 'node:fs';import assert from 'node:assert/strict';import {createRequire} from 'node:module';import {publicPage} from './archive-html.mjs';
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT_MODULE??'playwright');
const base=process.env.ATLAS_URL??'http://127.0.0.1:3130',out=process.env.ATLAS_CHECK_OUTPUT??'.tmp/5335-focused/browser';fs.mkdirSync(out,{recursive:true});
const id='riverview-industrial-center-5335',path='/sites/'+id;
const baseline=JSON.parse(fs.readFileSync('.tmp/5335-focused/before-source.json','utf8')).records.find(r=>r.key==='place:'+id).value;
const browser=await chromium.launch({executablePath:process.env.EDGE_PATH,headless:true,args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const context=await browser.newContext({viewport:{width:1363,height:936},reducedMotion:'reduce'});await context.route(/counterapi|google-analytics|googletagmanager/,r=>r.abort());
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(/hydration|hydrated|Minified React error/i.test(m.text()))errors.push(m.text());});
 let image;
 for(const width of [1363,390]){
  await page.setViewportSize({width,height:width===390?844:936});assert.equal((await page.goto(base+path)).status(),200);
  assert.equal(await page.locator('h1:visible').count(),1);assert.equal(await page.locator('.preview-banner').count(),0);
  assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'index, follow');assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://www.wnyatlas.com'+path);
  assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'),'https://www.wnyatlas.com'+path);image=await page.locator('meta[property="og:image"]').getAttribute('content');assert(image);
  assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth));assert.equal(await page.locator('.explore-next-grid>a').count(),2);
  const content=publicPage(await page.content()),texts=new Set(content.sections.map(s=>s.text)),links=new Set(content.links.map(l=>l.href));
  for(const field of ['background','documentedImpacts','cleanupAndControls','presentDay'])for(const text of baseline.story[field])assert(texts.has(text),'Lost original paragraph');
  for(const source of baseline.sources)assert(links.has(source.url),'Lost original source');
  for(const term of ['Reaction Laboratories','Kinetic Labs','National Grid','130,000','1983','1990','2011','2013'])assert(content.sections.some(s=>s.text.includes(term)),term+' missing');
  await page.screenshot({path:out+'/5335-'+width+'.png'});
  const sources=page.locator('a[href="#sources"]:visible').first();if(await sources.count())await sources.click();else await page.goto(base+path+'#sources');await page.locator('#sources').waitFor({state:'visible'});assert(await page.locator('#sources a').count()>=10);
 }
 const imageUrl=new URL(image),img=await context.request.get(base+imageUrl.pathname+imageUrl.search);assert.equal(img.status(),200);assert.match(img.headers()['content-type'],/^image\//);
 for(const q of ['5335 River Road','915225','Reaction Laboratories','Kinetic Labs']){const response=await context.request.get(base+'/api/search?q='+encodeURIComponent(q)+'&limit=50');assert.equal(response.status(),200);const data=await response.json();assert.equal(data.results[0]?.id,'place:'+id,q);assert.deepEqual(data.results[0].agencyIds,['915225']);}
 await page.goto(base+'/communities/town-of-tonawanda');assert.equal(await page.locator(`#local-records [data-site-id="${id}"]`).count(),1);
 await page.goto(base+'/communities/city-of-tonawanda');assert.equal(await page.locator(`#local-records [data-site-id="${id}"]`).count(),0);
 await page.goto(base+'/groups');assert.equal(await page.locator('.archive-group-card').count(),12);
 await page.setViewportSize({width:1363,height:936});await page.goto(base+'/#map');await page.locator('#atlas-search').fill('5335 River Road');await page.waitForFunction(()=>document.querySelectorAll('.map-site-list button').length===1);await page.locator('.map-site-list button').click();
 await page.waitForFunction(()=>document.querySelector('.map-story-link')?.getAttribute('href')==='/sites/riverview-industrial-center-5335');assert.match(await page.locator('.map-detail h3').innerText(),/Riverview/);
 await page.locator('.map-story-link').scrollIntoViewIfNeeded();await page.screenshot({path:out+'/5335-map.png'});
 const plain=await browser.newContext({javaScriptEnabled:false});await plain.route(/counterapi|google-analytics|googletagmanager/,r=>r.abort());const nojs=await plain.newPage();assert.equal((await nojs.goto(base+path)).status(),200);assert(await nojs.locator('#sources a').count()>=10);await plain.close();
 assert.deepEqual(errors,[]);fs.writeFileSync(out+'/checks.json',JSON.stringify({base,result:'passed',desktopMobile:true,sourceLinks:10,originalResearchRetained:true,addressIdLabSearches:true,townNotCity:true,mapSelection:true,twelveGroups:true,socialImage:image,noJavaScript:true,errors},null,2));console.log('PASS 5335 desktop/mobile, original research/sources, funding/lab/enforcement/tank details, searches, map selection, Town guide, twelve groups, share image and no-JavaScript record.');
}finally{await browser.close();}
