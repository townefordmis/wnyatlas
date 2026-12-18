import { featuredSites } from "@/data/featured-sites";
import { accountabilityStories } from "@/data/accountability";
import { chemicalProfiles } from "@/data/chemicals";
import { healthSearchTopics, healthSearchCounties } from "@/data/health-search-catalog";
import { previewNavigation } from "@/data/preview-navigation";
import { getPublicSiteName } from "@/lib/site-name";
import { matchesSiteSearch } from "@/lib/site-search";
import { matchesAccountability } from "@/lib/accountability-search";
export type DiscoveryResult = { id: string; href: string; title: string; description: string; kind: "Places" | "Stories" | "Topics"; score: number };
const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
export function discoveryResults(query: string): DiscoveryResult[] {
  const q = normalize(query);
  if (!q) return [];
  const places: DiscoveryResult[] = featuredSites.filter((site) => matchesSiteSearch(site, query)).map((site) => ({ id: site.id, href: `/sites/${site.id}`, title: getPublicSiteName(site.name), description: `${site.municipality} · ${site.county} County`, kind: "Places", score: [site.name, site.id.replaceAll("-", " "), ...(site.aliases ?? [])].some((name) => normalize(name) === q) ? 100 : 50 }));
  const stories: DiscoveryResult[] = accountabilityStories.filter((story) => matchesAccountability(story, query)).map((story) => ({ id: `story-${story.id}`, href: `/accountability/${story.id}`, title: story.title, description: story.outcome, kind: "Stories", score: 20 }));
  const topics: DiscoveryResult[] = previewNavigation.flatMap((group) => group.items).filter(([label, href]) => normalize(`${label} ${href}`).includes(q)).map(([label, href]) => ({ id: href, href, title: label, description: "Browse this Atlas topic", kind: "Topics", score: 30 }));
  for (const chemical of chemicalProfiles) if (normalize([chemical.name, chemical.family, ...chemical.aliases].join(" ")).includes(q)) topics.push({ id: `chemical-${chemical.id}`, href: `/chemicals/${chemical.id}`, title: chemical.name, description: chemical.family, kind: "Topics", score: normalize(chemical.name) === q ? 90 : 25 });
  for (const [id, title, ...aliases] of healthSearchTopics) if (normalize([title, ...aliases].join(" ")).includes(q)) topics.push({ id: `health-${id}`, href: `/health/${id}`, title, description: "Public Health Atlas", kind: "Topics", score: 25 });
  for (const county of healthSearchCounties) if (normalize(`${county} county health`).includes(q)) topics.push({ id: `health-county-${county}`, href: `/health/county/${county.toLowerCase()}`, title: `${county} County health profile`, description: "Public Health Atlas", kind: "Topics", score: 25 });
  if (/^(accountability|cover ups?|corruption|fines|penalties)$/.test(q)) topics.push({ id: "accountability", href: "/accountability", title: "Accountability", description: "Warnings, disclosure, enforcement and outcomes", kind: "Topics", score: 110 });
  return [...new Map([...places, ...stories, ...topics].sort((a, b) => b.score - a.score).map((result) => [result.href, result])).values()];
}
