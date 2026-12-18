import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT_MODULE??'playwright');
const stage=process.argv[2]??'after',base=process.env.ATLAS_URL??'http://localhost:3130';
fs.mkdirSync(`tmp/phase-two/${stage}`,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.EDGE_PATH,headless:true,args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});await page.route(/counterapi|google-analytics|googletagmanager/,r=>r.abort());
for(const [name,url] of [['home','/'],['hamburg','/communities/hamburg'],['record','/sites/canalside-north-aud-block'],['updates','/updates']]){await page.goto(base+url,{waitUntil:'domcontentloaded'});await page.screenshot({path:`tmp/phase-two/${stage}/${name}-1440.png`,fullPage:true});}
await page.goto(base+'/',{waitUntil:'domcontentloaded'});await page.locator('#communities').screenshot({path:`tmp/phase-two/${stage}/communities-1440.png`});await page.locator(stage==='before'?'.site-contact-footer':'.atlas-footer').screenshot({path:`tmp/phase-two/${stage}/footer-1440.png`});const menu=page.locator('.discovery-desktop-nav details summary').first();if(await menu.count()){await menu.click();await page.screenshot({path:`tmp/phase-two/${stage}/menu-1440.png`});}
await page.setViewportSize({width:390,height:844});await page.goto(base+'/',{waitUntil:'domcontentloaded'});await page.screenshot({path:`tmp/phase-two/${stage}/home-390.png`,fullPage:true});
}finally{await browser.close();}
