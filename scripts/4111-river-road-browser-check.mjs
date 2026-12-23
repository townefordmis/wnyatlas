import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT_MODULE??'playwright');
const base=process.env.ATLAS_URL??'http://127.0.0.1:3130',out=process.env.ATLAS_CHECK_OUTPUT??'.tmp/4111-release/browser';
fs.mkdirSync(out,{recursive:true});
const id='ins-scrapyard-4111-river-road',path='/sites/'+id;
const browser=await chromium.launch({executablePath:process.env.EDGE_PATH,headless:true,args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const context=await browser.newContext({viewport:{width:1363,height:936},reducedMotion:'reduce'});
 await context.route(/counterapi|google-analytics|googletagmanager/,route=>route.abort());
 const page=await context.newPage(),errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('console',m=>{if(/hydration|hydrated|Minified React error/i.test(m.text()))errors.push(m.text());});
 let image;
 for(const width of [1363,390]){
  await page.setViewportSize({width,height:width===390?844:936});
  assert.equal((await page.goto(base+path)).status(),200);
  assert.equal(await page.locator('h1:visible').count(),1);
  assert.match(await page.locator('h1:visible').innerText(),/4111 River Road/);
  assert.equal(await page.locator('.preview-banner').count(),0);
  assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'index, follow');
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://www.wnyatlas.com'+path);
  assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'),'https://www.wnyatlas.com'+path);
  image=await page.locator('meta[property="og:image"]').getAttribute('content');assert(image);
  assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
  assert.equal(await page.locator('.explore-next-grid>a').count(),2);
  await page.screenshot({path:out+'/4111-'+width+'.png'});
  const sources=page.locator('a[href="#sources"]:visible').first();
  if(await sources.count())await sources.click();else await page.goto(base+path+'#sources');
  await page.locator('#sources').waitFor({state:'visible'});assert(await page.locator('#sources a').count()>=6);
 }
 const localImage=new URL(image);const response=await context.request.get(base+localImage.pathname+localImage.search);assert.equal(response.status(),200);assert.match(response.headers()['content-type'],/^image\//);
 const queries=['4111 River Road','INX Scrapyard','Former INS Scrapyard'];
 for(const q of queries){const response=await context.request.get(base+'/api/search?q='+encodeURIComponent(q)+'&limit=50');assert.equal(response.status(),200);const data=await response.json();assert.equal(data.results[0]?.id,'place:'+id,q);}
 for(const q of ['915031','915055','C915003']){const data=await(await context.request.get(base+'/api/search?q='+q+'&limit=50')).json();const contextual=data.results.find(r=>r.id==='place:'+id);if(contextual){assert.deepEqual(contextual.agencyIds,[],q+' incorrectly assigned');assert.equal(contextual.reason,'Published text match');}}
 await page.goto(base+'/communities/town-of-tonawanda');assert.equal(await page.locator(`#local-records [data-site-id="${id}"]`).count(),1);
 await page.goto(base+'/communities/city-of-tonawanda');assert.equal(await page.locator(`#local-records [data-site-id="${id}"]`).count(),0);
 await page.goto(base+'/groups');assert.equal(await page.locator('.archive-group-card').count(),12);
 await page.goto(base+'/#map');await page.locator('#atlas-search').waitFor();await page.locator('#atlas-search').fill('4111 River Road');
 await page.waitForFunction(()=>document.querySelectorAll('.map-site-list button').length===1&&document.querySelector('.map-site-list')?.textContent.includes('4111 River Road'));
 await page.locator('.map-site-list button').click();
 await page.screenshot({path:out+'/4111-map.png'});
 const plain=await browser.newContext({javaScriptEnabled:false});await plain.route(/counterapi|google-analytics|googletagmanager/,r=>r.abort());const nojs=await plain.newPage();assert.equal((await nojs.goto(base+path)).status(),200);assert(await nojs.locator('#sources a').count()>=6);await plain.close();
 assert.deepEqual(errors,[]);
 fs.writeFileSync(out+'/checks.json',JSON.stringify({base,result:'passed',desktopMobile:true,sourceLinks:6,searchQueries:queries,correctRegulatoryIds:true,townNotCity:true,mapSearch:true,twelveGroups:true,socialImage:image,noJavaScript:true,pageErrors:errors},null,2));
 console.log('PASS 4111: desktop/mobile, six source links, address/aliases, separate DEC identities, Town membership, map, twelve groups, sharing image and no-JavaScript record.');
}finally{await browser.close();}
