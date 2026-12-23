import coordinateReviews from "@/data/coordinate-reviews.json";
import boundaries from "@/data/community-boundaries.json";
import { communities, communityBoundarySource, sharedCommunityRecords, type Community } from "@/data/communities";
import { featuredSites } from "@/data/featured-sites";
import { pointInCommunity, communityBoundaryMiles, type CommunityGeometry } from "@/lib/community-geography";

export const findCommunity = (slug: string) => communities.find((community) => community.slug === slug);
export function communityBoundaryAttribution(community: Community) {
  return ["3602975000", "3602974166"].includes(community.id)
    ? { name: "Erie County Office of GIS", url: "https://gis.erie.gov/server/rest/services/OGIS/ErieCountyNY/MapServer/7" }
    : { name: "U.S. Census Bureau", url: communityBoundarySource };
}
export function communityGeometry(community: Community) {
  const feature = boundaries.features.find((feature) => feature.properties.geoid === community.id);
  if (!feature) throw new Error(`Missing boundary: ${community.id}`);
  return feature.geometry as CommunityGeometry;
}
export function communityRecords(community: Community) {
  const geometry = communityGeometry(community);
  const records = featuredSites.map((site) => ({ site, inside: pointInCommunity(site.coordinates, geometry), distance: communityBoundaryMiles(site.coordinates, geometry) }));
  // A reviewed shoreline point can be close to an administrative outline without
  // having unresolved jurisdiction. An override applies only to the reviewed point
  // while it remains inside that community; moving it requires a new review.
  const membershipReviews = coordinateReviews as Record<string, {verifiedCommunityId?:string;coordinates:number[]}>;
  const review = records.filter(({ site, inside, distance }) => {
    const checked = membershipReviews[site.id];
    const verified = inside && checked?.verifiedCommunityId === community.id && checked.coordinates.every((value,index) => value === site.coordinates[index]);
    return !verified && (distance < .02 || (["town-of-tonawanda", "city-of-tonawanda"].includes(community.slug) && site.municipality === community.name && !inside));
  });
  const reviewIds = new Set(review.map(({ site }) => site.id));
  const shared = records.filter(({ site }) => sharedCommunityRecords[site.id]?.includes(community.id));
  const sharedIds = new Set(shared.map(({ site }) => site.id));
  const within = records.filter(({ site, inside }) => inside && !reviewIds.has(site.id) && !sharedIds.has(site.id)).sort((a,b) => a.site.name.localeCompare(b.site.name));
  const nearby = records.filter(({ site, inside, distance }) => !inside && distance <= 5 && !reviewIds.has(site.id) && !sharedIds.has(site.id)).sort((a,b) => a.distance - b.distance || a.site.id.localeCompare(b.site.id));
  return { within, nearby, shared, review };
}
