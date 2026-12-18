export const previewNavigation: { label: string; items: [string, string][] }[] = [
  { label: "Explore the Map", items: [["Explore the map", "/#map"], ["Find nearby sites", "/#nearby"], ["Places A–Z", "/places"], ["Browse by community", "/#communities"], ["County coverage", "/research-status"]] },
  { label: "Our History", items: [["Early industry", "/research/early-industry"], ["The Burning Years", "/research/burning-years"], ["Steel and the lakeshore", "/trails/steel-coke-lake-erie-shore"], ["Chemical manufacturing", "/trails/hooker-chemical-landfill-network"], ["Nuclear history", "/research/radiological-industry-fill"], ["Connected Stories (Trails)", "/trails"]] },
  { label: "What We’ve Found", items: [["Chemicals", "/chemicals"], ["Dumping and landfills", "/research/waste-infrastructure"], ["Schools and parks", "/research/schools-industrial-sites"], ["Waterways", "/research/former-waterways"], ["Everyday products", "/research/pollution-on-store-shelves"], ["Neighborhood records", "/places"]] },
  { label: "Health & Exposure", items: [["Lead", "/research/lead"], ["PFAS", "/chemicals/pfas"], ["Radiological research", "/research/radiological-industry-fill"], ["Airborne risks", "/risks/airborne-exposure"], ["Drinking water and lead pipes", "/research/lead/buffalo-water-lines"], ["Public health", "/health"]] },
  { label: "Accountability", items: [["Warnings, decisions and outcomes", "/accountability"], ["Enforcement and financial actions", "/enforcement"], ["Disclosure and oversight", "/accountability?topic=Disclosure+and+oversight#records"], ["Government decisions", "/accountability?topic=Government+decisions#records"]] },
  { label: "Latest Discoveries", items: [["All updates", "/updates"], ["Research priorities and open questions", "/research/priorities"], ["Coverage and research status", "/research-status"]] },
];
export const previewTopics = [
  { number: "01", name: "Factories & Industry", note: "The places that made the region.", href: "/research/early-industry", icon: "industry" },
  { number: "02", name: "Nuclear History", note: "Separate histories. Traceable records.", href: "/research/radiological-industry-fill", icon: "atom" },
  { number: "03", name: "Dumping & Landfills", note: "Where waste went, and what remains.", href: "/research/waste-infrastructure", icon: "layers" },
  { number: "04", name: "Water & Beaches", note: "Rivers, shorelines and changing waters.", href: "/research/former-waterways", icon: "water" },
  { number: "05", name: "Schools & Parks", note: "Familiar places with deeper histories.", href: "/research/schools-industrial-sites", icon: "school" },
  { number: "06", name: "Neighborhoods", note: "Start with a community you know.", href: "/#communities", icon: "home" },
  { number: "07", name: "Air & Health", note: "Findings, exposure and unanswered questions.", href: "/risks/airborne-exposure", icon: "air" },
  { number: "08", name: "Everyday Products", note: "An industrial legacy close to home.", href: "/research/pollution-on-store-shelves", icon: "bottle" },
  { number: "09", name: "Accountability", note: "Who knew. Who decided. What changed.", href: "/accountability", icon: "record" },
] as const;
