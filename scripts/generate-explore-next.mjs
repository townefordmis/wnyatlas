import fs from 'node:fs';
import {require} from './archive-loader.mjs';
import {publicPage} from './archive-html.mjs';
const {archiveMetadata}=require('../src/lib/archive-metadata.ts');
const {siteConnectionGroups}=require('../src/data/site-connections.ts');
const {trails}=require('../src/data/trails.ts');
const {archiveGroups}=require('../src/lib/archive-groups.ts');
const {publishedDiscoveries,discoveryReview}=require('../src/lib/discoveries.ts');
const unfeatured=new Set(publishedDiscoveries().filter(f=>discoveryReview(f)!=='source checked').map(f=>'/discoveries/'+f.id));
const research=JSON.parse(fs.readFileSync('src/data/research-social-catalog.json','utf8'));
const base=process.env.ATLAS_URL??'http://127.0.0.1:3130';
const eligible=new Set(['place','school','accountability','trail','discovery','chemical']);
const records=archiveMetadata().filter(r=>eligible.has(r.type)||(r.type==='community'&&r.href.startsWith('/communities/')&&!r.href.includes('?')));
for(const r of research)records.push({id:'research:'+r.id,type:'research',title:r.title,href:r.path,summary:r.description,groups:[],relatedIds:[]});
records.push({id:'research:airborne-exposure',type:'research',title:'Airborne exposure & historic plumes',summary:'Read the documented study boundaries, historical events and limits of airborne-exposure evidence.',href:'/risks/airborne-exposure',groups:['health-exposure'],relatedIds:[]});
const byPath=new Map(records.map(r=>[r.href,r])),byId=new Map(records.map(r=>[r.id,r]));
const curated=JSON.parse(fs.readFileSync('src/data/explore-next-curated.json','utf8'));
const clean=href=>{try{const u=new URL(href,base);return [new URL(base).origin,'https://www.wnyatlas.com','https://wnyatlas.com'].includes(u.origin)?u.pathname:null;}catch{return null;}};
const pages=[];
for(let i=0;i<records.length;i+=6){await Promise.all(records.slice(i,i+6).map(async r=>{const response=await fetch(base+r.href,{signal:AbortSignal.timeout(30000)});if(response.status!==200||new URL(response.url).pathname!==r.href)throw Error('Story route failed: '+r.href+' '+response.status);pages.push({url:r.href,status:response.status,...publicPage(await response.text())});}));}
const rendered=new Map(pages.map(p=>[p.url,p]));
const themes={
 'industrial-sites':['/research/early-industry','/research/burning-years'],
 'nuclear-radiation':['/research/radiological-industry-fill','/research/ub-reactor'],
 'landfills-dumping':['/research/waste-infrastructure','/research/burning-years'],
 'water-beaches':['/research/former-waterways','/sites/buffalo-river'],
 'schools-daycares':['/research/schools-industrial-sites','/schools/140600010119'],
 'chemicals-pfas':['/research/pollution-on-store-shelves','/chemicals/pfas'],
 'health-exposure':['/research/lead','/risks/airborne-exposure'],
 'accountability':['/sites/love-canal','/research/aro-corporation'],
 'neighborhoods':['/research/early-industry','/research/former-waterways'],
};
const result={},audit=[];
for(const record of records){
 const suggestions=[],seen=new Set([record.href]);
 function add(href,description,context='Related reading',title){const path=clean(href),target=byPath.get(path);if(!target||seen.has(path)||unfeatured.has(path))return;seen.add(path);const hash=new URL(href,base).hash.slice(1);if(hash&&!rendered.get(path).ids.includes(decodeURIComponent(hash)))href=path;suggestions.push({href,title:title??target.title,description,context});}
 for(const c of curated[record.href]??[])add(c.href,c.description,'Related reading',c.title);
 if(record.type==='place'){
  const id=record.id.slice(6);
  for(const group of siteConnectionGroups.filter(g=>g.members.some(m=>m.siteId===id)))for(const m of group.members)if(m.siteId!==id)add('/sites/'+m.siteId,group.summary,'Published connection');
  for(const story of records.filter(r=>r.type==='accountability'&&r.relatedIds.includes(record.id)))add(story.href,story.summary,'Linked investigation');
  for(const trail of trails.filter(t=>t.places.some(p=>p.slug===id)))add('/trails/'+trail.slug,'Continue through this published reading trail. Each place keeps its own history and sources.','Reading trail');
 }
 if(['accountability','trail','discovery'].includes(record.type))for(const id of record.relatedIds){const target=byId.get(id);if(target)add(target.href,target.summary,'Linked place record');}
 const bodyLinks=rendered.get(record.href).links.filter(l=>byPath.has(clean(l.href))).sort((a,b)=>Number(byPath.get(clean(a.href)).type==='chemical')-Number(byPath.get(clean(b.href)).type==='chemical'));
 for(const link of bodyLinks){const target=byPath.get(clean(link.href));add(link.href,target.type==='chemical'?'Read the substance’s history, evidence limits and original sources.':target.summary,'From this research');}
 for(const group of record.groups)for(const href of themes[group]??[])add(href,'Explore '+(archiveGroups.find(g=>g.id===group)?.title??'this topic')+' through a separate Atlas story.','Broader topic');
 for(const href of ['/research/early-industry','/research/former-waterways','/research/waste-infrastructure'])add(href,'Step back to the region’s wider history and follow another set of original records.','Wider reading');
 if(suggestions.length<2)throw Error('Fewer than two next stories: '+record.href);
 result[record.href]=suggestions.slice(0,2);audit.push({path:record.href,type:record.type,links:result[record.href]});
}
fs.mkdirSync('tmp/explore-sitewide',{recursive:true});
if(!fs.existsSync('tmp/explore-sitewide/before-pages.json'))fs.writeFileSync('tmp/explore-sitewide/before-pages.json',JSON.stringify(pages));
fs.writeFileSync('tmp/explore-sitewide/coverage.json',JSON.stringify({base,stories:records.length,byType:records.reduce((a,r)=>(a[r.type]=(a[r.type]??0)+1,a),{}),records:audit},null,2));
fs.writeFileSync('src/data/explore-next-links.json',JSON.stringify(result,null,2)+'\n');
console.log('Generated two next-story links for '+records.length+' published story pages.');



