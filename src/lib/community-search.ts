import { discoveryResults, type DiscoveryResult } from "@/lib/redesign-search";
import { communities } from "@/data/communities";
import directory from "@/data/community-directory.json";
import { homeStories } from "@/data/home-stories";
export function communityDiscoveryResults(query: string): (Omit<DiscoveryResult, "kind"> & { kind: DiscoveryResult["kind"] | "Communities" })[] {
  const q = query.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const matches = q ? communities.filter((community) => [community.name, ...community.aliases].some((label) => label.toLowerCase().includes(q))).map((community) => ({ id: `community-${community.id}`, href: `/communities/${community.slug}`, title: community.name, description: `${community.type} · ${community.county} County · community guide`, kind: "Communities" as const, score: 120 })) : [];
  const legacy = q ? directory.crosswalk.filter(c=>c.label.toLowerCase().replace(/[^a-z0-9]+/g," ").trim()===q).map(c=>({id:`legacy-${c.label}`,href:c.legacyHref,title:c.label,description:"Original location wording and exact original result set",kind:"Topics" as const,score:110})) : [];
  const named = q ? directory.communities.filter(c=>!c.guide&&[c.name,c.baseName,`${c.kind} of ${c.baseName}`].some(s=>s.toLowerCase().replace(/[^a-z0-9]+/g," ").includes(q))).map(c=>({id:`municipality-${c.id}`,href:`/communities/browse?community=${c.id}`,title:c.name,description:`${c.county} County · municipal records`,kind:"Communities" as const,score:100})) : [];
  const headlines = q ? homeStories.filter(s=>s.originalTitle.toLowerCase().replace(/[^a-z0-9]+/g," ").includes(q)).map(s=>({id:s.id,href:`/sites/${s.id}`,title:s.title,description:s.originalTitle,kind:"Places" as const,score:100})) : [];
  return [...new Map([...matches,...legacy,...headlines,...named,...discoveryResults(query)].map(r=>[r.href,r])).values()];
}
