import type { ArchiveRecord } from "./archive-types";
export const archiveGroups = [
  { id:"schools-daycares", title:"Schools & Daycares", description:"School names, campuses and documented property histories.", icon:"school" },
  { id:"parks-recreation", title:"Parks & Recreation", description:"Parks, playgrounds, trails and recreation properties.", icon:"home" },
  { id:"industrial-sites", title:"Industrial Sites", description:"Companies, factories, mills and former industrial uses.", icon:"industry" },
  { id:"nuclear-radiation", title:"Nuclear & Radiation", description:"Uranium work, radiation surveys and documented materials.", icon:"atom" },
  { id:"landfills-dumping", title:"Landfills & Dumping", description:"Waste disposal, industrial fill and cleanup records.", icon:"layers" },
  { id:"water-beaches", title:"Water & Beaches", description:"Rivers, drinking water, beaches, sewers and discharges.", icon:"water" },
  { id:"neighborhoods", title:"Neighborhoods", description:"Communities, streets and residential property histories.", icon:"home" },
  { id:"chemicals-pfas", title:"Chemicals & PFAS", description:"Substances, uses, testing and documented findings.", icon:"bottle" },
  { id:"health-exposure", title:"Health & Exposure", description:"Health studies, exposure routes and evidence limits.", icon:"air" },
  { id:"accountability", title:"Accountability", description:"Warnings, decisions, enforcement, lawsuits and outcomes.", icon:"record" },
  { id:"historical-research", title:"Historical Research", description:"Timelines, archived records and connected stories.", icon:"record" },
  { id:"interactive-map", title:"Interactive Map", description:"The main map’s place markers in a searchable list.", icon:"layers" },
] as const;
export function recordGroups(record: Pick<ArchiveRecord,"type"|"title"|"href"> & Partial<Pick<ArchiveRecord,"summary"|"topics">>): string[] {
  const {type}=record, text=`${record.title} ${record.href}`.toLowerCase(), groups=new Set<string>();
  if(type==="school"||/school|daycare|academy|campus/.test(text))groups.add("schools-daycares");
  if(/park|playground|recreation|nature preserve|bird habitat/.test(text))groups.add("parks-recreation");
  if(type==="place") {
    groups.add("interactive-map");
    if(record.topics?.includes("industry")||/manufactur|factory|industrial|steel|coke|paint|transformer|fibre|fiber|oil|gas plant|power plant|electro|battery|metal|cutlery|forge|chemical|mill\b/.test(`${text} ${record.summary??""}`))groups.add("industrial-sites");
  }
  if(/nuclear|radiolog|uranium|radiation|fusrap|linde|atomic|reactor/.test(text))groups.add("nuclear-radiation");
  if(/landfill|dump|disposal|waste|slag|fill|burning/.test(text))groups.add("landfills-dumping");
  if(/river|water|beach|canal|creek|sewer|outfall/.test(text))groups.add("water-beaches");
  if(type==="community"||/street|avenue|road|boulevard|neighborhood|apartments|residential/.test(text))groups.add("neighborhoods");
  if(type==="chemical"||/chemical|pfas|pfoa|pfos|lead|pesticide|teflon|store.shelves/.test(text))groups.add("chemicals-pfas");
  if(type==="health"||/exposure|health|cancer|airborne/.test(text))groups.add("health-exposure");
  if(type==="accountability"||/accountability|enforcement/.test(text))groups.add("accountability");
  if(["research","trail","discovery","update"].includes(type))groups.add("historical-research");
  if(!groups.size)groups.add("historical-research");
  return [...groups];
}
