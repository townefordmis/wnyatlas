import type { AtlasSite } from "@/types/site";
import { epaRemovalLocations } from "@/data/epa-removal-locations";
import { epaRemovalStories } from "@/data/epa-removal-accountability";

export const epaRemovalSites: AtlasSite[] = epaRemovalLocations.map((location) => {
  const record = epaRemovalStories.find((story) => story.id === location.id);
  if (!record) throw new Error(`Missing EPA removal history: ${location.id}`);
  return {
    id: location.id, name: location.name, municipality: location.municipality,
    county: record.counties[0], category: "cleanup", coordinates: location.coordinates,
    summary: record.summary + (location.id === "leslie-street-asbestos-dump" ? " The pin is an approximate historical street-address reference; the affected parcel is unverified." : ""), evidenceStatus: "well-documented",
    aliases: [location.address, record.sources[0].title.replace("EPA profile — ", ""), new URL(record.sources[0].url).searchParams.get("id") ?? "", ...(({ "niagara-highway-garage": ["Niagara Town Garage", "Oxidental", "Occidental inquiry"], hazsorb: ["Hazorb"], "leslie-street-asbestos-dump": ["Buffalo Plate Glass", "1698 Genesee Street"] } as Record<string, string[]>)[location.id] ?? [])],
    decSiteNumbers: location.id === "niagara-highway-garage" ? ["932163"] : location.id === "hopkins-avenue-abandoned-trailer" ? ["915131"] : [],
    sources: record.sources,
    updateNote: location.reason,
    story: {
      lastReviewed: "December 17, 2026", background: [record.summary, location.reason],
      timeline: record.timeline.map((entry) => ({ period: entry.date, event: entry.event })),
      documentedImpacts: record.sections.filter((section) => !["Record identity and scope", "Verified map location and precision"].includes(section.heading)).flatMap((section) => section.paragraphs),
      cleanupAndControls: [record.response],
      presentDay: ["EPA lists a historical removal-only record outside the National Priorities List. That classification does not certify unrestricted use, establish current exposure or assign responsibility. The map point is a location reference, not an affected-area boundary."],
      researchNotes: record.unresolved,
    },
  };
});
