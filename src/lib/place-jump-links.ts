import { hasResearchSection } from "@/lib/research-section";
import type {AtlasSite} from "@/types/site";
import type {getSiteStory} from "@/lib/site-story";
import {pilotPresentations} from "@/data/pilot-presentations";
import type {JumpLink} from "@/components/mobile-place-sections";
const briefLabels: Record<string,string> = {today:"Today",history:"History",findings:"Findings",cleanup:"Cleanup",questions:"Open questions"};
function briefLabel(id: string): string {
 const label=briefLabels[id];
 if(!label) console.warn(`Unmapped pilot navigation section: ${id}`);
 return label ?? "Section";
}
export function placeJumpLinks(site:AtlasSite,story:ReturnType<typeof getSiteStory>,hasAerials:boolean,integratesTimeline:boolean):JumpLink[]{
 const links:JumpLink[]=[],add=(id:string,label:string)=>links.push({href:`#${id}`,label,group:id.startsWith("reader-")?"Introduction":"Full research record"});const pilot=pilotPresentations[site.id];
 if(pilot){for(const section of pilot.sections)add(`reader-${section.id}`,briefLabel(section.id));add("reader-sources","Sources for the introduction");}
 add("full-research-record","Full research record");add("overview","Overview in the full record");
 if(site.id==="buffalo-river")add("river-fire","1968 fire");if(site.id==="bethlehem-steel")add("worker-history","Workers");if(hasAerials)add("aerials","Aerial history");if(site.newsEvents?.length&&site.id!=="union-road-gardenville-yard")add("news-events","Major news");if(site.pfasCompounds?.length)add("pfas-compounds","PFAS compounds");if(story.timeline.length&&!integratesTimeline)add("timeline","Timeline");if(story.documentedImpacts.length)add("impacts","Impacts");if(story.cleanupAndControls.length)add("cleanup","Cleanup in the full record");if(story.presentDay.length)add("today","Today in the full record");if(hasResearchSection(site,story))add("research","Open questions in the full record");add("sources","Sources in the full record");
 return [...new Map(links.map(l=>[l.href,l])).values()];
}
