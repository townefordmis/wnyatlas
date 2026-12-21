import { buffaloSchoolCampuses } from "@/data/buffalo-school-research";
import { schoolTitle } from "@/lib/archive-metadata";
import {featuredSites} from "@/data/featured-sites";
import {communities} from "@/data/communities";
import {accountabilityStories} from "@/data/accountability";
import {publishedDiscoveries,discoveryReview,discoveryTitle} from "@/lib/discoveries";
import {getPublicSiteName} from "@/lib/site-name";
import {trails} from "@/data/trails";
import directory from "@/data/community-directory.json";
import researchSocial from "@/data/research-social-catalog.json";
export function socialCardContent(kind:string,id:string){
 if(kind==="schools"){const c=buffaloSchoolCampuses.find(c=>c.id===id);if(c)return {title:schoolTitle(c),description:`${c.address}, ${c.city}. School property history, neighboring cleanup records and evidence limits remain distinct.`,label:"School history · Read the original evidence"};}
 if(kind==="research"){const article=researchSocial.find(a=>a.id===id);if(article)return {title:article.title,description:article.description,label:"Research investigation · Read the evidence"};}
 if(kind==="stories"){const trail=trails.find(t=>t.slug===id);if(trail)return {title:trail.title,description:trail.intro,label:"Connected Stories · Follow the evidence"};}
 if(kind==="communities"&&id==="index")return {title:"Explore your community",description:"Find local history, documented places and the evidence behind them. Keep towns, cities and villages distinct.",label:"Western New York · Community guides"};
 if(kind==="communities"&&id==="regional")return {title:"Regional and multi-community records",description:directory.method,label:"Western New York · Wider-area research"};
 if(kind==="communities"){const c=directory.communities.find(c=>c.id===id);if(c)return {title:c.name,description:directory.method,label:`${c.county} County · Community records`};}
 if(kind==="discoveries"&&id==="index")return {title:"Discover Western New York",description:"Short discoveries with permanent links, source records and visible evidence limitations.",label:"Did you know? · Read and share the evidence"};
 if(kind==="places"){const s=featuredSites.find(s=>s.id===id);if(s)return {title:getPublicSiteName(s.name),description:s.summary,label:`${s.municipality} · ${s.county} County`};}
 if(kind==="communities"){const c=communities.find(c=>c.slug===id);if(c)return {title:c.name,description:c.history,label:`${c.type} · ${c.county} County · Community guide`};}
 if(kind==="investigations"){const s=accountabilityStories.find(s=>s.id===id);if(s)return {title:s.title,description:s.summary,label:"Accountability · Read the public record"};}
 if(kind==="discoveries"){const f=publishedDiscoveries().find(f=>f.id===id);if(f){const status=discoveryReview(f);return {title:status==="source checked"?discoveryTitle(f):`Discovery ${status}`,description:status==="source checked"?f.text:"This discovery remains available with its evidence and a visible review notice.",label:"Did you know? · Source-linked discovery"};}}
 return null;
}
