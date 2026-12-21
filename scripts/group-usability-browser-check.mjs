import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {parse, serialize} from 'parse5';
import {publicPage} from './archive-html.mjs';

const require = createRequire(import.meta.url);
const {chromium} = require(process.env.PLAYWRIGHT_MODULE ?? 'playwright');
const base = process.env.ATLAS_URL ?? 'http://127.0.0.1:3130';
const output = 'tmp/group-usability/browser';
const baseline = process.env.GROUP_BASELINE;
fs.mkdirSync(output, {recursive:true});
const index = JSON.parse(fs.readFileSync('src/data/generated/archive-index.json', 'utf8'));
const groups = index.records.filter(record => record.type === 'group');
assert.equal(groups.length, 12);
const report = {groups:12, layouts:[], preservedPages:0, preservedCards:0, flows:[]};
const hash = text => createHash('sha256').update(text).digest('hex');
// Source references aggregate municipality/county sets concurrently during builds.
// Preserve every name while ignoring their nonsemantic display order.
function stableLocation(text) {
  const prefix='Referenced by records in: ';
  if (!text.startsWith(prefix)) return text;
  let towns=text.slice(prefix.length), counties='';
  // Parsed text trims the blank municipality before a county-only separator.
  if (towns.startsWith('· ')) towns=' '+towns;
  if (towns.endsWith(' County')) {
    const split=towns.lastIndexOf(' · ');
    counties=(split>=0?towns.slice(split+3):towns).replace(/ County$/,'').split(' / ').sort().join(' / ');
    towns=split>=0?towns.slice(0,split):'';
  }
  return prefix+towns.split(' · ').sort().join(' · ')+(counties?' · '+counties+' County':'');
}
function stableCard(card) {
  return card.id.startsWith('source:')?card.html.replace(/(<p class="archive-location">)([\s\S]*?)(<\/p>)/,(_,start,text,end)=>start+stableLocation(text.replace(/<!--[\s\S]*?-->/g,''))+end):card.html;
}
function dom(html) {
  const cards = [], links = [];
  function walk(node) {
    const attrs = Object.fromEntries((node.attrs ?? []).map(a => [a.name, a.value]));
    if (attrs['data-record-id']) cards.push({id:attrs['data-record-id'], html:serialize(node)});
    if (node.tagName === 'a' && attrs.href) links.push(attrs.href);
    for (const child of node.childNodes ?? []) walk(child);
  }
  walk(parse(html));
  return {cards, links};
}
if (baseline) {
  const pages = JSON.parse(fs.readFileSync(baseline+'/before-pages.json', 'utf8'));
  const cards = new Map(JSON.parse(fs.readFileSync(baseline+'/before-cards.json', 'utf8')).map(page => [page.path,page.cards]));
  for (let i=0;i<pages.length;i+=6) await Promise.all(pages.slice(i,i+6).map(async old => {
    const response = await fetch(base+old.path);
    assert.equal(response.status,200,old.path);
    const html = await response.text(), current=publicPage(html), actual=dom(html), previous=cards.get(old.path);
    assert.equal(current.title,old.title,old.path+' title');
    assert.equal(current.description,old.description,old.path+' description');
    assert.deepEqual(actual.cards.map(card=>card.id),previous.map(card=>card.id),old.path+' result order');
    previous.forEach((card,n)=>assert.equal(hash(stableCard(actual.cards[n])),hash(stableCard(card)),old.path+' changed card '+card.id));
    for (const link of old.links) assert(actual.links.includes(link.href),old.path+' lost link '+link.href);
    const texts=new Set(current.sections.map(s=>stableLocation(s.text)));
    for (const section of old.sections) {
      if (section.text==='Browse groups'||/^Browse \d+ supporting source references/.test(section.text)) continue;
      assert(texts.has(stableLocation(section.text)),old.path+' lost text '+section.text.slice(0,90));
    }
    report.preservedCards+=previous.length;
    report.preservedPages++;
  }));
  for (const old of JSON.parse(fs.readFileSync(baseline+'/before-other.json', 'utf8'))) {
    const current=publicPage(await(await fetch(base+old.path)).text());
    // React's generated form IDs vary between development and production builds.
    const stable=page=>({...page,ids:page.ids.filter(id=>!/^_R_/.test(id)),sections:page.sections.map(section=>({...section,text:stableLocation(section.text)}))});
    for (const key of Object.keys(current)) assert.equal(hash(JSON.stringify(stable(current)[key])),hash(JSON.stringify(stable(old.content)[key])),old.path+' changed '+key);
  }
  console.log(`PASS preservation: ${report.preservedPages} group views, ${report.preservedCards} preserved original cards and all original research/source links; 15 unchanged homepage/directory/search cases.`);
}
const browser=await chromium.launch({executablePath:process.env.EDGE_PATH,headless:true});
try {
  const context=await browser.newContext({hasTouch:true,reducedMotion:'reduce'});
  await context.route(/counterapi|google-analytics|googletagmanager/,route=>route.abort());
  const page=await context.newPage(), errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{if (/hydration|hydrated|Minified React error/i.test(message.text())) errors.push(message.text());});
  for (const width of [1363,768,390,320]) for (const group of groups) {
    await page.setViewportSize({width,height:width>1000?936:844});
    assert.equal((await page.goto(base+group.href)).status(),200,group.href);
    assert.equal(await page.locator('h1').innerText(),group.title);
    assert.equal(await page.locator('input[name=q]').count(),1);
    assert(await page.locator('#archive-query').isVisible());
    assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),group.href+' overflow '+width);
    assert.equal(await page.locator('.group-record-grid').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length),width>700?2:1);
    await page.locator('.group-switcher>summary').tap();
    assert.equal(await page.locator('.group-switcher a').count(),12);
    assert.equal(await page.locator('.group-switcher a[aria-current=page]').getAttribute('href'),group.href);
    assert(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),group.href+' switcher overflow '+width);
    await page.locator('.group-switcher>summary').tap();
    if (['/groups/schools-daycares','/groups/industrial-sites'].includes(group.href)) await page.screenshot({path:`${output}/${group.href.split('/').at(-1)}-${width}.png`});
    report.layouts.push({path:group.href,width});
  }
  await page.goto(base+'/groups/schools-daycares');
  const input=page.locator('#archive-query');
  await input.fill('Waterfront');
  await page.locator('.discovery-search-jump').tap();
  assert.equal(await input.inputValue(),'Waterfront');
  assert(await input.evaluate(e=>e===document.activeElement));
  await input.press('Enter');
  await page.waitForURL(/q=Waterfront/);
  assert.match(await page.locator('.archive-hit h3').first().innerText(),/Waterfront/i);
  await page.goto(base+'/groups/industrial-sites?q=water&county=Erie&municipality=Buffalo&sort=name&page=2');
  assert(await page.locator('.archive-filters').getAttribute('open')!==null);
  const sourcesHref=await page.locator('.group-result-views a').last().getAttribute('href');
  const params=new URL(sourcesHref,base).searchParams;
  for (const [key,value] of Object.entries({q:'water',county:'Erie',municipality:'Buffalo',sort:'name',view:'sources'})) assert.equal(params.get(key),value);
  assert(!params.has('page'));
  await page.locator('.group-result-views a').last().tap();
  await page.waitForURL(/view=sources/);
  assert.equal(await input.inputValue(),'water');
  assert.equal(await page.locator('select[name=county]').inputValue(),'Erie');
  assert.equal(await page.locator('select[name=municipality]').inputValue(),'Buffalo');
  await page.locator('.group-result-views a').first().tap();
  await page.waitForURL(url=>!url.searchParams.has('view'));
  assert.equal(await input.inputValue(),'water');
  await input.fill('Waterfront');
  await page.locator('.archive-wider-search').tap();
  await page.waitForURL(url=>url.pathname==='/search'&&url.searchParams.get('scope')==='all');
  assert.equal(await page.locator('#results-query').inputValue(),'Waterfront');
  assert.equal(await page.locator('select[name=county]').inputValue(),'');
  assert.equal(await page.locator('select[name=municipality]').inputValue(),'');
  assert(await page.locator('.archive-hit').count()>0);
  report.flows.push('scoped search, header focus, active filters, source views retain words/filter/sort and reset pagination, global search ignores group scope');
  await page.goto(base+'/groups/industrial-sites');
  await page.getByRole('link',{name:'Next →',exact:true}).tap();
  await page.waitForURL(/page=2/);
  assert.equal(new URL(page.url()).hash,'#archive-results');
  await page.getByRole('link',{name:'← Previous',exact:true}).tap();
  await page.waitForURL(/page=1/);
  await page.goto(base+'/groups/parks-recreation?q=zzqvnonmatching');
  assert(await page.locator('.archive-no-results').isVisible());
  assert(await page.locator('.archive-no-results a[href="/methodology#corrections"]').isVisible());
  report.flows.push('pagination, retained results anchor, no-result recovery');
  const plain=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
  const nojs=await plain.newPage();
  await nojs.goto(base+'/groups/schools-daycares');
  await nojs.locator('.group-coverage summary').click();
  assert.match(await nojs.locator('.archive-coverage-note').innerText(),/Absence from this group is not evidence of safety or contamination/);
  await nojs.locator('.group-switcher>summary').click();
  await nojs.locator('.group-switcher a[href="/groups/water-beaches"]').click();
  await nojs.waitForURL(/water-beaches/);
  await nojs.locator('#archive-query').fill('river');
  await nojs.locator('#archive-query').press('Enter');
  await nojs.waitForURL(/q=river/);
  assert(await nojs.locator('.archive-hit').count()>0);
  await nojs.goto(base+'/groups/schools-daycares');
  await nojs.emulateMedia({media:'print'});
  assert(await nojs.locator('.archive-coverage-note').isVisible(),'Closed coverage notes must print');
  report.flows.push('native no-script switcher, coverage disclosure and GET search; full coverage note prints');
  await plain.close();
  assert.deepEqual(errors,[]);
  fs.writeFileSync(output+'/checks.json',JSON.stringify({...report,pageErrors:errors},null,2));
  console.log(`PASS ${report.layouts.length} group layouts, one search each, all twelve switcher links, scoped/global search, filters, sources, pagination, no-script and print.`);
} finally {await browser.close();}
