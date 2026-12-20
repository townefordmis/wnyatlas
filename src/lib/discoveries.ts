import {createHash} from "node:crypto";
import {atlasFacts} from "@/data/atlas-facts";
import {featuredSites} from "@/data/featured-sites";
import {westernNewYorkDay} from "@/lib/daily-facts";
import {getPublicSiteName} from "@/lib/site-name";
export const discoveryPath=(id:string)=>`/discoveries/${id}`;
export function discoveryTitle(fact:typeof atlasFacts[number]){if(fact.title)return fact.title;if(fact.id==="bethlehem-shoreline-440-acres")return "Bethlehem Steel: the slag-built shoreline";const site=featuredSites.find(s=>s.id===fact.recordId);return `${site?getPublicSiteName(site.name):"Western New York"}: a documented discovery`;}
export function discoveryReview(fact:typeof atlasFacts[number],now=new Date()){
 const site=featuredSites.find(s=>s.id===fact.recordId),day=westernNewYorkDay(now);
 if(fact.status==="withdrawn"||fact.sourceStatus==="withdrawn")return "withdrawn";
 if(!site||!site.sources?.some(s=>s.url===fact.sourceUrl)||createHash("sha256").update(JSON.stringify(site)).digest("hex")!==fact.recordRevision)return "needs review";
 if(fact.expires&&fact.expires<day)return "review overdue";
 return fact.status==="approved"?"source checked":"draft";
}
export const publishedDiscoveries=()=>atlasFacts.filter(f=>f.status!=="draft");
