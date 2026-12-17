import type { AccountabilityStory } from "@/types/accountability";
import { epaRemovalLocations } from "@/data/epa-removal-locations";

const dec = "https://extapps.dec.ny.gov/data/DecDocs/";
const documents = {
  garage: dec + "932163/Report.HW.932163.2023-10-26.Feasibility%20Study%20-%20Niagara%20Highway%20Garage.pdf",
  inquiries: dec + "C932175/Application.BCP.C932175.2015-12-02.Phase%20I%20Environmental%20Site%20Assessment%20Report-Labella.pdf#page=55",
  hazsorb: dec + "C932145/Application.BCP.C932145.2008-11-13.Phase_I_Environmental_Site_Assessment_Report.pdf#page=112",
  lorrain: dec + "C915261/Application.BCP.C915261.2011-12-09.Attachment_D_Part_II.pdf#page=274",
  weaving: dec + "C915308/Work%20Plan.BCP.C915308.2017-04-19.Pierce%20Arrow%20RI-IRM%20Work%20Plan%20.pdf#page=77",
  hopkins: dec + "915131/Report.HW.915131.2004-04-01.SI-Rpt.pdf#page=57",
  memorial: dec + "C915414/Report.BCP.C915414.2021-10-15.Phase_I_ESA.pdf#page=26",
  genesee: dec + "C915366/Application.BCP.C915366.2020-02-01.Phase%20I%20Environmental%20Site%20Assessment%20Report.pdf#page=450",
  fuel: "https://documents.dps.ny.gov/public/Common/ViewDoc.aspx?DocRefId=%7BB088878B-0000-CA46-8FED-1618553DF15E%7D&DocTitle=SIR+Panel+Exhibits#page=18",
};
type Input = Pick<AccountabilityStory, "id" | "title" | "place" | "counties" | "eventDate" | "publishedDate" | "summary" | "sections" | "unresolved"> & {
  epaId: string; profileId: string; sources?: AccountabilityStory["sources"]; aliases?: string[];
} & Partial<Pick<AccountabilityStory, "timeline" | "money" | "outcome" | "actors" | "response" | "eventDateLabel" | "enforcement">>;
const citation = (title: string, url: string, publisher = "NYSDEC-hosted environmental assessment") => ({ title, url, publisher });
function removal(input: Input): AccountabilityStory {
  const { epaId, profileId, aliases = [], ...content } = input;
  const location = epaRemovalLocations.find((record) => record.id === input.id);
  if (!location) throw new Error(`Missing verified location: ${input.id}`);
  return {
    siteIds: [input.id], topics: ["EPA removal records", "Incidents and waste movements"], checkedDate: "2026-12-17",
    evidence: "Primary records reviewed", outcome: "Removal record; follow-up unresolved", enforcement: false,
    significance: "Removal records document specific actions and decisions. They do not by themselves establish unrestricted use, current exposure, a violation or a completed parcel-wide remedy.",
    actors: ["U.S. EPA — federal removal record"],
    response: "EPA classifies this record as removal-only and outside the National Priorities List. That administrative status is not a finding about present-day exposure or a determination of who caused the waste.",
    ...content,
    sources: [citation(`EPA profile — ${epaId}`, `https://cumulis.epa.gov/supercpad/CurSites/csitinfo.cfm?id=${profileId}`, "U.S. EPA"), ...(input.sources ?? []), citation("Verified map-location reference", location.sourceUrl, location.kind === "dec-site" ? "NYSDEC" : "Esri address locator"), ...location.corroboration.map((url) => citation("Location corroboration: parcel or agency site plan", url, "County GIS / NYSDEC / EPA"))],
    sections: [{ heading: "Record identity and scope", paragraphs: [`EPA ID ${epaId}; federal site number ${profileId}. ${input.place}.${aliases.length ? ` Also indexed here as ${aliases.join("; ")}.` : ""} The profile lists a removal-only site outside the National Priorities List. The mapped location is a representative reference, not an affected-area boundary.`], sourceIndexes: [0] }, ...input.sections, { heading: "Verified map location and precision", paragraphs: [location.reason], sourceIndexes: Array.from({ length: 1 + location.corroboration.length }, (_, index) => 1 + (input.sources?.length ?? 0) + index) }],
    timeline: input.timeline ?? [{ date: input.eventDate, event: input.summary, sourceIndexes: input.sources?.length ? [1] : [0] }],
  };
}

export const epaRemovalStories: AccountabilityStory[] = [
  removal({
    id: "niagara-highway-garage", title: "Niagara Highway Garage: who supplied the buried pesticide waste?",
    place: "7105 Lockport Road · Town of Niagara", counties: ["Niagara"], epaId: "NYN000201735", profileId: "0201735",
    aliases: ["Niagara Town Garage", "DEC 932163", "Oxidental Chemical"], eventDate: "2013-08", publishedDate: "2023-10-26",
    summary: "A chemical odor led to buried pesticide-bearing fill behind the highway garage. DEC recorded inquiries to the town and three chemical companies; the reviewed records do not establish who delivered the waste.",
    actors: ["Town of Niagara — discovery report and recipient of a disposal-history inquiry", "DEC Region 9 legal office — inquiries", "DuPont, Olin and Occidental Chemical — inquiry recipients; responsibility not established"],
    response: "The town's October 7, 2013 engineering letter documented the discovery. DEC later recorded sending disposal-history inquiries. Replies to those inquiries were not located in this review; that does not establish failure to respond.",
    sources: [citation("November 12, 2015 DEC record, PDF pp. 55–57", documents.inquiries), citation("October 2023 feasibility study and September 2022 investigation, Appendix A", documents.garage, "NYSDEC / Groundwater & Environmental Services")],
    sections: [
      { heading: "Discovery and four inquiries", sourceIndexes: [1, 2], paragraphs: ["In August 2013 an odor prompted investigation of the rear yard. Five test pits included four with buried fill beneath road stone. The November 2015 DEC record says its legal office sent information requests to the Town of Niagara, DuPont, Olin and Occidental Chemical, spelled Oxidental in that record. Being asked for information does not establish a generator, supplier, hauler or responsible-party role."] },
      { heading: "Pesticides, cover and later investigation", sourceIndexes: [1, 2], paragraphs: ["DEC estimated up to 1,700 cubic yards of filter-cake-like material in 2015. Reported maxima were 6,700,000 µg/kg total BHC and 6,100,000 µg/kg lindane, equivalent to 6,700 and 6,100 mg/kg. Lindane is part of total BHC; these values must not be added or applied to the whole volume. A fabric-and-stone protective cover was installed in 2015.", "The 2023 feasibility study documents additional 2019–2020 investigation. Its cost estimates use about 3,440 cubic yards above commercial objectives and 5,400 cubic yards using groundwater-protection and unrestricted-use objectives. These overlapping estimates include fill and native soil; they are not separate quantities of pure filter cake and are not added to the 2015 estimate."] },
      { heading: "Ditch findings do not establish household exposure", sourceIndexes: [2], paragraphs: ["The investigation reports June 2020 alpha-BHC exceedances in ditch samples SS-1, SS-2 and SS-3 at 0.018, 0.058 and 0.077 µg/L; beta-BHC at 0.3, 1.5 and 2.9 µg/L; and gamma-BHC (lindane) at SS-3 at 0.052 µg/L. These are dated surface-water measurements compared with state guidance, not personal exposure estimates.", "Later investigators found inconsistent water levels and described possible northeast flow; a definitive groundwater-flow arrow is not supported. The 2015 health assessment says groundwater was not used for drinking and public water came from a separate source. The buried mixture, overlying road stone and protective cover are different layers; the reviewed evidence does not establish crews spread the buried material on roads."] },
    ],
    timeline: [{ date: "2013-08", event: "Odor and test pits led to discovery of buried material.", sourceIndexes: [2] }, { date: "2015-11-12", event: "DEC record documents four disposal-history inquiries and an interim cover installed that year.", sourceIndexes: [1] }, { date: "2020-06", event: "South ditch sampled during later investigation.", sourceIndexes: [2] }, { date: "2023-10-26", event: "Feasibility study posted with later investigation and alternative-specific soil estimates.", sourceIndexes: [2] }],
    unresolved: ["Waste origin, hauler, placement date and inquiry replies remain unverified. No reviewed evidence connects a Hooker or school-site shipment to this yard.", "Final remedy selection, completed construction and current cover inspection remain unverified.", "The mapped DEC reference does not delineate contaminated material or the historical cover."],
  }),
  removal({
    id: "hazsorb", title: "Hazsorb: two federally funded removals at one address", place: "1731 College Avenue · Niagara Falls", counties: ["Niagara"],
    epaId: "NYSFN0204191", profileId: "0204191", aliases: ["Hazorb"], eventDate: "1999-08-17", publishedDate: "2008-11-13",
    summary: "A historical federal listing records removals in 1999 and 2003 after roughly 200 drums and 70 pallets of unidentified material were found.",
    sources: [citation("Historical CERCLIS listing, PDF p. 112", documents.hazsorb)],
    sections: [{ heading: "Two actions and a responsible-party search", sourceIndexes: [1], paragraphs: ["The listing records fund-financed removal work from August 17 to October 22, 1999 and May 13 to October 2, 2003. It describes a city-owned redevelopment property with approximately 200 drums and 70 pallets of unknown materials. The responsible-party search ended October 18, 2002 with no viable party identified. Historical ownership does not establish who deposited the materials."] }],
    outcome: "Two removal actions recorded complete",
    timeline: [{ date: "1999-08-17", event: "First recorded removal began; finished October 22.", sourceIndexes: [1] }, { date: "2002-10-18", event: "Historical listing records search completed with no viable responsible parties.", sourceIndexes: [1] }, { date: "2003-05-13", event: "Second removal began; finished October 2.", sourceIndexes: [1] }],
    unresolved: ["Reason for the second action, detailed inventories, costs and recoveries remain unverified. Neither completion entry establishes unrestricted use of the entire parcel."],
  }),
  removal({
    id: "lorrain-buffalo-pesticide", title: "Lorrain Buffalo Pesticide: a 50-pound shipment recorded to an Ohio handler", place: "667 Norfolk Avenue · Buffalo", counties: ["Erie"],
    epaId: "NY0001249986", profileId: "0204017", eventDate: "1996-06-18", publishedDate: "2011-12-09",
    summary: "Manifest extract NYB5059683 records 50 pounds of P071 methyl-parathion waste, shipped June 18, 1996 and received the next day by facility OHD000816629.",
    sources: [citation("New York manifest extract, PDF p. 274", documents.lorrain), citation("CECOS identity — OHD000816629", "https://cumulis.epa.gov/supercpad/CurSites/csitinfo.cfm?id=0505725", "U.S. EPA")],
    sections: [{ heading: "The documented shipment", sourceIndexes: [1, 2], paragraphs: ["The extract identifies one container, transporter MAD039322250 and receiving facility OHD000816629. EPA's current profile identifies that handler as CECOS International at 4879 Spring Grove Avenue, Cincinnati, Ohio. The historical delivery address remains unverified. The handling category includes incineration, heat recovery and burning; it does not prove which treatment occurred.", "Fifty pounds is the listed waste weight, not verified pure methyl parathion or a measured neighborhood release. This is one shipment record, not a complete cleanup inventory."] }],
    unresolved: ["Signed manifest, historical receiving address, actual treatment and removal completion report remain unverified. No route line is drawn."],
  }),
  removal({
    id: "stollberg-aluminum", title: "Stollberg: a railcar explosion and a stay-inside warning", place: "4111 Witmer Road · Town of Niagara", counties: ["Niagara"],
    epaId: "NYC200400869", profileId: "0206498", eventDate: "2011-09-09", publishedDate: "2011-09-14",
    summary: "Local reporting describes a September 2011 aluminum-powder explosion, a half-mile stay-inside warning and one worker treated and released.",
    sources: [citation("September 14, 2011 incident reporting", "https://www.wnypapers.com/news/article/current/2011/09/14/103722/witmer-road-chemical-fire", "Niagara Frontier Publications")],
    sections: [{ heading: "Incident reporting and the separate federal record", sourceIndexes: [1], paragraphs: ["Niagara Frontier Publications reported that about 4,500 pounds of aluminum powder exploded in a railcar on September 9, 2011. Residents within half a mile of Hyde Park Boulevard and Witmer Road were asked to stay inside. One worker was treated and released; no firefighters were reported injured. The powder quantity is not a measurement of material released to air."] }, { heading: "What the EPA identity does and does not establish", sourceIndexes: [0], paragraphs: ["EPA's Stollberg Aluminum address matches the reported fire location. Its profile alone does not connect the federal removal action to this particular incident. This property is distinct from the Witmer Road disposal and drive-in records."] }],
    unresolved: ["Incident report, EPA removal dates and any demonstrated connection between the incident and federal action remain unverified."],
  }),
  removal({
    id: "buffalo-weaving-belting", title: "Buffalo Weaving & Belting: emergency removal after a factory fire", place: "260 Chandler Street · Buffalo", counties: ["Erie"],
    epaId: "NYD002111375", profileId: "0204460", eventDate: "2004-04-09", publishedDate: "2017-04-19",
    summary: "A DEC-hosted assessment recounts a fire-damaged weaving factory with solvents, oils and unidentified chemicals, followed by an April 2004 emergency removal.",
    sources: [citation("Pierce Arrow work plan, embedded assessment, PDF p. 77", documents.weaving)],
    sections: [{ heading: "A neighboring assessment preserves the account", sourceIndexes: [1], paragraphs: ["The assessment describes the former belt and weaving facility at 260 Chandler as heavily damaged by fire, records an emergency removal on April 9, 2004 and identifies a manifest listing for methyl ethyl ketone. The assessment's own project address and brownfield number belong to a different property. The roughly 1,000-container figure reported for Universal Precision Machine at 215 Chandler is not assigned to this facility."] }],
    unresolved: ["Removal quantities, final disposal destinations and post-removal condition remain unverified."],
  }),
  removal({
    id: "hopkins-avenue-abandoned-trailer", title: "Tifft and Hopkins: an abandoned trailer full of paint and solvent containers", place: "666 Tifft Street near Hopkins Avenue · Buffalo", counties: ["Erie"],
    epaId: "NY0002021889", profileId: "0204114", aliases: ["DEC 915131"], eventDate: "1997", publishedDate: "2004-04-01",
    summary: "A state investigation chronology records discovery in 1997 of a trailer containing thousands of deteriorating waste containers, mostly paints and solvents.",
    sources: [citation("April 2004 site investigation, chronology, PDF p. 57", documents.hopkins)],
    sections: [{ heading: "Keep the trailer separate from older fill", sourceIndexes: [1], paragraphs: ["The chronology says DEC discovered the abandoned tractor-trailer at 666 Tifft Street in 1997. Containers ranged from one quart to five gallons. The record separately describes historical granular fill; it does not establish a connection between that material and the trailer. This industrial address is not Tifft Nature Preserve."] }],
    unresolved: ["Trailer identity, waste origin, inventory, shipment paperwork and final responder report remain unverified.", "The documented 666 Tifft property is mapped; the precise 1997 trailer position remains unverified."],
  }),
  removal({
    id: "leslie-street-asbestos-dump", title: "Leslie Street asbestos: two addresses in one federal file", place: "50 Leslie Street · Buffalo", counties: ["Erie"],
    epaId: "NYC200400091", profileId: "0206271", aliases: ["Buffalo Plate Glass", "1698 Genesee Street"], eventDate: "2026-12-17", eventDateLabel: "Registry identity checked December 17, 2026; removal date unverified", publishedDate: "Undated",
    summary: "EPA lists one Leslie Street Asbestos Dump record and cross-references Buffalo Plate Glass at 1698 Genesee Street as an alias address.",
    sources: [citation("EPA alias table", "https://cumulis.epa.gov/supercpad/CurSites/calinfo.cfm?id=0206271", "U.S. EPA")],
    sections: [{ heading: "An alias is not a second dump or a finding of guilt", sourceIndexes: [0, 1], paragraphs: ["EPA's main profile lists 50 Leslie Street; its alias table lists Buffalo Plate Glass at 1698 Genesee Street. These are cross-references within one EPA removal record. They do not establish that the named business dumped asbestos or that there were two separate dump sites."] }],
    timeline: [], outcome: "Registry identity verified; action details unresolved",
    unresolved: ["Removal dates, quantities, disposal facility, clearance records, current condition and any enforcement findings remain unverified."],
  }),
  removal({
    id: "21st-street-asbestos", title: "21st Street asbestos: National Fuel reports a $38,971 response-cost settlement", place: "2101 North Avenue · Niagara Falls", counties: ["Niagara"],
    epaId: "NYN000203307", profileId: "0203307", eventDate: "2021-01-12", publishedDate: "Undated", enforcement: true,
    summary: "National Fuel's regulatory filing reports an agreement to pay EPA $38,971 for response costs at an asbestos-in-soil worksite. This is a cost settlement, not a reported fine.",
    actors: ["National Fuel Gas Distribution Corporation — company reporting settlement", "EPA — response-cost settlement"],
    response: "The company says the site was appropriately remediated, the matter closed and future liability released. The executed agreement and scope of that release were not independently verified.",
    sources: [citation("Company narrative, item 10; cost schedule, PDF p. 102", documents.fuel, "National Fuel filing with New York Department of Public Service")],
    sections: [{ heading: "What the company reported", sourceIndexes: [1], paragraphs: ["The filing says Distribution and EPA entered an agreement on January 12, 2021 for $38,971 in EPA response costs for asbestos-in-soil contamination at a company jobsite in Niagara Falls. Its cost schedule lists the site as completed and repeats the $38,971 under other costs. The same amount is counted once. Company-reported closure is attributed to the filing rather than presented as an independent parcel-wide clearance."] }],
    outcome: "Company-reported response-cost settlement",
    money: [{ amount: "$38,971", category: "Agreed EPA response-cost settlement", status: "Company-reported agreement; independently verified payment date and executed terms unavailable" }],
    unresolved: ["Executed settlement, liability terms, independent completion evidence and payment date remain unverified. No criminal finding or penalty is inferred."],
  }),
  removal({
    id: "59-memorial-drive", title: "59 Memorial Drive: oily water and a drum removed from a building", place: "59 Memorial Drive · Buffalo", counties: ["Erie"],
    epaId: "NYC200400117", profileId: "0206273", aliases: ["Registry 110037436334"], eventDate: "2021-10-15", eventDateLabel: "Removal described in October 2021 assessment; action date unverified", publishedDate: "2021-10-15",
    summary: "A neighboring property's assessment reports a completed EPA removal of oily water and a drum from a building at 59 Memorial Drive.",
    sources: [citation("October 2021 assessment, SEMS entry, PDF p. 26", documents.memorial)],
    sections: [{ heading: "The removal and the neighboring assessment are separate", sourceIndexes: [1], paragraphs: ["The assessment identifies federal site 0206273 and registry 110037436334 and recounts the oily-water and drum removal. It explicitly says this SEMS entry is not for its own subject property. Concerns about possible migration discussed in the surrounding assessment are not proof that migration occurred."] }],
    outcome: "Removal reported complete; quantities unverified",
    unresolved: ["EPA completion report, drum analysis, liquid volume, action date and current conditions remain unverified."],
  }),
  removal({
    id: "379-genesee-street", title: "379 Genesee Street: waste shipments during a federal removal", place: "379 Genesee Street · Buffalo", counties: ["Erie"],
    epaId: "NYR000070300", profileId: "0204361", eventDate: "2002-08-15", publishedDate: "2020-02-01",
    summary: "A federal action history records a 2002–2003 removal. A manifest extract lists 25 pounds of U211 waste and 105 kilograms of B007 waste shipped in December 2002.",
    sources: [citation("Federal action history and manifest extract, PDF pp. 450 and 454", documents.genesee)],
    sections: [{ heading: "Keep the original units and receiving IDs", sourceIndexes: [1], paragraphs: ["The reproduced federal record gives August 15, 2002 through August 8, 2003 for the removal. A manifest extract for EPA ID NYR000070300 records shipment December 12, 2002 and receipt December 13. It lists 25 pounds coded U211 (carbon tetrachloride) and 105 kilograms coded B007 (miscellaneous PCB wastes), transporter NJD054126164 and receiving facility MID096963194. These are waste shipment weights, not pure chemical masses or measured releases."] }],
    timeline: [{ date: "2002-08-15", event: "Recorded removal began.", sourceIndexes: [1] }, { date: "2002-12-12", event: "Manifest extract records waste shipment; receipt recorded December 13.", sourceIndexes: [1] }, { date: "2003-08-08", event: "Recorded removal finished.", sourceIndexes: [1] }],
    unresolved: ["Signed shipment paperwork, receiving-facility location, treatment details and original source of the chemicals remain unverified. No route is drawn."],
  }),
];
