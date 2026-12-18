import boundaries from "@/data/community-boundaries.json";
import { communities, sharedCommunityRecords, type Community } from "@/data/communities";
import { featuredSites } from "@/data/featured-sites";
import { pointInCommunity, communityBoundaryMiles, type CommunityGeometry } from "@/lib/community-geography";

export const findCommunity = (slug: string) => communities.find((community) => community.slug === slug);
export function communityGeometry(community: Community) {
  const feature = boundaries.features.find((feature) => feature.properties.geoid === community.id);
  if (!feature) throw new Error(`Missing boundary: ${community.id}`);
  return feature.geometry as CommunityGeometry;
}
export function communityRecords(community: Community) {
  const geometry = communityGeometry(community);
  const records = featuredSites.map((site) => ({ site, inside: pointInCommunity(site.coordinates, geometry), distance: communityBoundaryMiles(site.coordinates, geometry) }));
  const review = records.filter(({ site, inside, distance }) => distance < .02 || (community.slug === "buffalo" && site.id === "mineral-springs-road-former-mgp" && inside) || (site.id === "5565-river-road" && ["town-of-tonawanda", "city-of-tonawanda"].includes(community.slug)));
  const reviewIds = new Set(review.map(({ site }) => site.id));
  const shared = records.filter(({ site }) => sharedCommunityRecords[site.id]?.includes(community.id));
  const sharedIds = new Set(shared.map(({ site }) => site.id));
  const within = records.filter(({ site, inside }) => inside && !reviewIds.has(site.id) && !sharedIds.has(site.id)).sort((a,b) => a.site.name.localeCompare(b.site.name));
  const nearby = records.filter(({ site, inside, distance }) => !inside && distance <= 5 && !reviewIds.has(site.id) && !sharedIds.has(site.id)).sort((a,b) => a.distance - b.distance || a.site.id.localeCompare(b.site.id));
  return { within, nearby, shared, review };
}
