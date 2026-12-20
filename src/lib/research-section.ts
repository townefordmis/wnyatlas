import type { AtlasSite } from "@/types/site";
import type { getSiteStory } from "@/lib/site-story";

// Public evidence limits already discussed in these records. These do not
// publish the working research notes suppressed on well-documented records.
export const publicResearchLimits: Record<string, { text: string; href: string; label: string }> = {
  "buffalo-river": {
    text: "A surface fire does not show how far contamination extended or prove exposure at a particular property. The 1968 fire is one documented chapter in the larger Buffalo River record.",
    href: "https://19january2021snapshot.epa.gov/sites/static/files/2020-07/documents/aesthetics_bui_removal_package_buffalo.pdf",
    label: "EPA: Buffalo River aesthetics review",
  },
  "cherry-farm": {
    text: "The Atlas review on December 17, 2026 did not locate a completion report or post-repair flow verification for the May 2026 Sump 4 plan. The September 2019 repair and the May 2024 report covering Sumps 1–3 do not establish completion of that later work. Shoreline work is a separate project.",
    href: "https://extapps.dec.ny.gov/data/DecDocs/915063/Work%20Plan.HW.915063.2026-05-05.Sump_Line_Replacement_WP.pdf",
    label: "DEC: May 2026 Sump Line Replacement Work Plan",
  },
};

export function hasResearchSection(site: AtlasSite, story: ReturnType<typeof getSiteStory>): boolean {
  return Boolean(publicResearchLimits[site.id]) || (site.evidenceStatus !== "well-documented" && story.researchNotes.length > 0);
}
