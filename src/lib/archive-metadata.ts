import {schoolSearchLocations} from "@/data/school-search-locations";
import {communityGeometry} from "@/lib/community-records";
import {pointInCommunity} from "@/lib/community-geography";
import {featuredSites} from "@/data/featured-sites";
import {accountabilityStories} from "@/data/accountability";
import {communities} from "@/data/communities";
import directory from "@/data/community-directory.json";
import {chemicalProfiles} from "@/data/chemicals";
import {trails} from "@/data/trails";
import {publishedDiscoveries,discoveryTitle} from "@/lib/discoveries";
import {buffaloSchoolCampuses} from "@/data/buffalo-school-research";
import {getDecSiteNumbers} from "@/lib/site-search";
import {getPublicSiteName} from "@/lib/site-name";
import {archiveGroups,recordGroups} from "@/lib/archive-groups";
import type {ArchiveRecord} from "@/lib/archive-types";

export function schoolTitle(campus:typeof buffaloSchoolCampuses[number]):string {
  return (campus.displayName??campus.schools.map(s=>s.name).join(" / ")).toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()).replace(/\bPs\b/g,"PS");
}
export function archiveMetadata():ArchiveRecord[]{
  const records:ArchiveRecord[]=[];
  function add(value:Pick<ArchiveRecord,"id"|"type"|"title"|"href"|"summary">&Partial<ArchiveRecord>){
    const record:ArchiveRecord={aliases:[],counties:[],municipalities:[],groups:[],addresses:[],agencyIds:[],sections:[],relatedIds:[],...value};
    record.groups=value.groups??recordGroups(record);records.push(record);
  }
  for(const group of archiveGroups)add({id:`group:${group.id}`,type:"group",title:group.title,href:`/groups/${group.id}`,summary:group.description,groups:[group.id]});
  for(const site of featuredSites){
    const address=[site.name,...(site.aliases??[])].flatMap(name=>{const m=name.match(/\b\d+[a-z]?(?:[–-]\d+)?\s+[\w .'-]+?\b(?:Street|St\b|Avenue|Ave\b|Road|Rd\b|Drive|Dr\b|Boulevard|Blvd\b|Highway|Route|Parkway|Lane|Place|Park Dr\b)/i);return m?[m[0]]:[];});
    add({id:`place:${site.id}`,type:"place",title:getPublicSiteName(site.name),href:`/sites/${site.id}`,summary:site.summary,aliases:site.aliases??[],counties:[site.county],municipalities:[site.municipality],addresses:address,agencyIds:[...new Set([...getDecSiteNumbers(site),...(site.aliases??[]).filter(a=>/^[A-Z]{0,3}\d{5,15}$/i.test(a))])],topics:[site.category],evidenceStatus:site.evidenceStatus,coordinates:site.coordinates,reviewed:site.story?.lastReviewed});
  }
  for(const campus of buffaloSchoolCampuses){
    const mappedCommunity=communities.find(c=>pointInCommunity(campus.coordinates,communityGeometry(c)));
    const mailing=directory.communities.find(c=>c.baseName.toLowerCase()===campus.city.toLowerCase());
    const county=mappedCommunity?.county??mailing?.county??schoolSearchLocations[campus.id]?.county;
    const schoolNames=campus.schools.map(s=>s.name),numbers=schoolNames.flatMap(n=>[...n.matchAll(/(?:\bPS\s*|#)(\d+)/gi)].map(m=>`School ${m[1]}`));
    const addresses=campus.address.includes(" & ")?campus.address.replace(/^(\d+) & (\d+) (.+)$/, "$1 $3|$2 $3").split("|"):[campus.address];
    add({id:`school:${campus.id}`,type:"school",title:schoolTitle(campus),href:`/schools/${campus.id}`,summary:`${campus.address}, ${campus.city}, NY ${campus.zip}. Documented school history; property, adjacency and proximity findings remain distinct.`,aliases:[...schoolNames,...numbers],addresses:addresses.map(a=>`${a}, ${campus.city}, NY ${campus.zip}`),counties:county?[county]:[],municipalities:mappedCommunity?[mappedCommunity.name]:[],agencyIds:campus.schools.map(s=>s.sedCode),coordinates:campus.coordinates,relatedIds:campus.nearbyRemediationSites.map(s=>s.siteCode)});
  }
  for(const c of communities)add({id:`community:${c.id}`,type:"community",title:c.name,href:`/communities/${c.slug}`,summary:c.scope,aliases:c.aliases,counties:[c.county],municipalities:[c.name]});
  for(const c of directory.communities)if(!c.guide)add({id:`municipality:${c.id}`,type:"community",title:c.name,href:`/communities/browse?community=${c.id}`,summary:`${c.kind} · ${c.county} County · existing municipal place list.`,aliases:[c.baseName,`${c.kind} of ${c.baseName}`],counties:[c.county],municipalities:[c.name]});
  for(const c of directory.crosswalk){const target=c.destinations.length===1&&!c.reviewReason?records.find(r=>r.id===`community:${c.destinations[0]}`||r.id===`municipality:${c.destinations[0]}`):undefined;if(target){target.aliases=[...new Set([...target.aliases,c.label])];target.alternateHrefs=[...(target.alternateHrefs??[]),{label:`${c.label}: original shared place set`,href:c.legacyHref}];}else add({id:`legacy:${c.label}`,type:"page",title:`Original place list: ${c.label}`,href:c.legacyHref,summary:"Original municipal wording and its original place list. This is a regional or unresolved reading view, not a merged municipality.",aliases:[c.label],municipalities:[],groups:["neighborhoods"]});}
  for(const story of accountabilityStories)add({id:`accountability:${story.id}`,type:"accountability",title:story.title,href:`/accountability/${story.id}`,summary:story.summary,counties:story.counties,relatedIds:story.siteIds.map(id=>`place:${id}`),reviewed:story.checkedDate});
  for(const c of chemicalProfiles)add({id:`chemical:${c.id}`,type:"chemical",title:c.name,href:`/chemicals/${c.id}`,summary:c.family,aliases:c.aliases});
  for(const trail of trails)add({id:`trail:${trail.slug}`,type:"trail",title:trail.title,href:`/trails/${trail.slug}`,summary:trail.intro,relatedIds:trail.places.map(p=>`place:${p.slug}`)});
  for(const fact of publishedDiscoveries())add({id:`discovery:${fact.id}`,type:"discovery",title:discoveryTitle(fact),href:`/discoveries/${fact.id}`,summary:`${fact.text} ${fact.limitation}`,relatedIds:[`place:${fact.recordId}`],reviewed:fact.reviewed});
  return records;
}
