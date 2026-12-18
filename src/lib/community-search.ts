import { discoveryResults, type DiscoveryResult } from "@/lib/redesign-search";
import { communities } from "@/data/communities";
export function communityDiscoveryResults(query: string): (Omit<DiscoveryResult, "kind"> & { kind: DiscoveryResult["kind"] | "Communities" })[] {
  const q = query.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const matches = q ? communities.filter((community) => [community.name, ...community.aliases].some((label) => label.toLowerCase().includes(q))).map((community) => ({ id: `community-${community.id}`, href: `/communities/${community.slug}`, title: community.name, description: `${community.type} · ${community.county} County · community guide`, kind: "Communities" as const, score: 120 })) : [];
  return [...matches, ...discoveryResults(query)];
}
