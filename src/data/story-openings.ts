// Additive reading layer. Original research and editorial review dates stay intact.
export const storyOpenings = {
  "buffalo-river": {
    title: "The pollution that caught fire",
    paragraphs: [
      { text: "On January 24, 1968, the Buffalo River caught fire. Oil and other pollution had turned a working waterway into a place that could burn. The river’s later history includes removing contaminated sediment—the material on the riverbed—and rebuilding wildlife habitat.", sources: [{ label: "EPA-hosted Great Lakes Revival, PDF page 9", url: "https://www.epa.gov/sites/production/files/2019-12/documents/how_restoring_polluted_waters_leads_to_rebirth_of_great_lakes_communities.pdf#page=9" }, { label: "EPA cleanup and restoration projects", url: "https://www.epa.gov/great-lakes-aocs/remediation-and-restoration-projects-buffalo-river-aoc" }] },
    ],
    limitation: "Cleanup projects have their own dates and boundaries. They do not establish that every part of the river is free of contamination.",
    research: "#full-research-record",
  },
  "ub-reactor": {
    title: "A campus reactor, then a formal closure",
    paragraphs: [
      { text: "UB’s South Campus once housed a nuclear research reactor. Closing it required more than switching it off: the facility went through decommissioning, the process of taking a nuclear facility out of service. In 2018, the Nuclear Regulatory Commission terminated its license and released the former reactor site for unrestricted use.", sources: [{ label: "NRC license termination notice, August 14, 2018", url: "https://www.govinfo.gov/content/pkg/FR-2018-08-14/html/2018-17456.htm" }] },
    ],
    limitation: "The closure decision concerns the former facility. The historical wastewater records and unresolved sewer connections are separate questions explored below.",
    research: "#reactor-research",
  },
  "waterfront-school": {
    title: "A former waterway beneath part of the school",
    paragraphs: [
      { text: "Part of Waterfront School sits over Wilkeson Slip, a former waterway connected to the Erie Canal. A 2005 cleanup plan says the slip had been filled by 1915. The same plan places the school immediately north of the former gas works. These records help explain what was here before the school.", sources: [{ label: "DEC-hosted 2005 cleanup plan, section 2.1, PDF page 9", url: "https://extapps.dec.ny.gov/data/DecDocs/C915194/Work%20Plan.BCP.C915194.2005-03-25.IRMWP%20Final%203%2025%2005.pdf#page=9" }] },
    ],
    limitation: "Historical conditions do not establish what students are exposed to today. The school and adjoining cleanup properties retain their separate records below.",
    research: "#campus-record",
  },
} as const;
