import type { AtlasSite } from "@/types/site";

export const gapAuditSites: AtlasSite[] = [
  {
    id: "booth-oil-north-tonawanda",
    name: "Booth Oil — Robinson Street and Little River",
    aliases: ["Booth Oil Co.", "Booth Oil Company", "Booth Oil Site", "75 Robinson Street", "76 Robinson Street", "Little River outfall"],
    decSiteNumbers: ["932100"],
    municipality: "North Tonawanda",
    county: "Niagara",
    category: "cleanup",
    summary: "A former waste-oil storage and reprocessing site with documented PCB, lead and organic contamination, including sediment near a storm-sewer outfall to the Little River. Excavation, drainage cleaning and sediment removal were followed by a managed cover; a 2025 report describes inspections through 2024.",
    evidenceStatus: "well-documented",
    coordinates: [-78.87915950245325, 43.032666915084434],
    sources: [
      { title: "2007 reclassification package — DEC site assessment, PDF pp. 2–3, and March 13 health-department letter, PDF p. 50", publisher: "NYSDEC / NYSDOH", url: "https://extapps.dec.ny.gov/data/DecDocs/932100/Report.HW.932100.2007-12-20.Reclass_Package_2_to_4.pdf" },
      { title: "February 25, 2005 gasoline-spill completion report — disposal, §4.3, printed pp. 26–27 / PDF pp. 31–32", publisher: "Fagan Engineers / NYSDEC", url: "https://extapps.dec.ny.gov/data/DecDocs/932100/Report.HW.932100.2005-02-01.Completion.pdf" },
      { title: "April 2025 periodic review — annual inspections in 2022, 2023 and 2024", publisher: "TRC / NYSDEC", url: "https://extapps.dec.ny.gov/data/DecDocs/932100/Report.HW.932100.2025-04-29.2022-2024_Period_Review_Report.pdf" },
      { title: "DEC site record 932100 — representative point and current registry address", publisher: "NYSDEC", url: "https://appfactory.dec.ny.gov/DERExternalSearch/ERDDetails?SiteCode=932100" },
    ],
    story: {
      lastReviewed: "December 17, 2026",
      background: [
        "Booth Oil stored and reprocessed used oil for resale at a roughly 2.5-acre Robinson Street site. DEC’s 2007 assessment describes two parcels separated by railroad tracks, with residential and industrial neighbors. Spilled oils, including PCB-containing oils, affected much of the property.",
        "Historical records use 75 Robinson Street; the current DEC registry and April 2025 review use 76 Robinson Street. The later review distinguishes the privately owned 76 Robinson parcel from the 50 Robinson parcel maintained by ConRail/CSX. These address differences do not establish a different cleanup site.",
      ],
      timeline: [
        { period: "1985–1987", event: "Storage tanks and structures were demolished, and early investigation characterized contaminated soil and drainage areas." },
        { period: "1992–2002", event: "Separate soil and river-sediment decisions were followed by an amended remedy selecting excavation and off-site disposal." },
        { period: "2003–2004", event: "Construction was substantially complete by December 2003; DEC approved the remedial action completion report in September 2004." },
        { period: "March 2004–May 2005", event: "A separate gasoline-vapor incident affected a neighboring home. Tanks and contaminated soil were removed, vapor extraction was installed, and the spill was closed in May 2005 with health-department concurrence." },
        { period: "2022–2024", event: "Annual inspections documented the managed cover, drainage and construction of storage buildings on the privately owned parcel; the review was submitted in April 2025." },
      ],
      documentedImpacts: [
        "The 2007 DEC assessment identifies volatile and semivolatile organic compounds, lead and PCBs in site soil, groundwater and catch-basin sediment. The March 2007 health-department letter also describes contamination at the storm-sewer outfall to the Little River. The sediment investigation distinguished a small affected area near that outfall rather than the entire river.",
        "The 2004 incident involved gasoline vapors entering a private home and temporary evacuation. Investigation found petroleum contamination in an old tank pit and three abandoned underground tanks. This is a dated incident, not evidence that neighboring homes have a current vapor problem.",
      ],
      cleanupAndControls: [
        "The cleanup excavated affected soil, cleaned storm-sewer drainage pathways and removed contaminated river sediment near the outfall. Although the health-department letter describes complete excavation broadly, DEC’s assessment in the same file explicitly records residual low-level PAH-contaminated soil beneath clean cover. The atlas therefore does not describe every contaminant as removed.",
        "For the separate 2004 gasoline-spill response, the February 2005 completion report records 1,238 tons of nonhazardous soil sent to Modern Landfill: 997 tons from April excavation and 241 tons from May supplemental work. It separately reports three loads totaling an estimated 22,500 gallons of hazardous tank liquids and wash water sent to General Environmental Management (GEM) in Cleveland, Ohio. These are spill-response quantities, not totals for the earlier sitewide and river-sediment cleanup.",
        "The 2025 review reports satisfactory soil and vegetative cover and no significant erosion during inspections on August 15, 2022, November 1, 2023 and September 10, 2024. It describes deed restrictions, annual inspection and continued cap and drainage maintenance.",
      ],
      presentDay: [
        "The April 29, 2025 review describes two storage buildings observed from outside on the privately owned parcel, fencing that limited maintenance access there, and continued mowing of the rail-owned parcel. Its condition findings extend through the September 2024 inspection, not to a new December 2026 site inspection.",
      ],
      researchNotes: [
        "The marker follows DEC’s 932100 representative site point, checked December 17, 2026. It is not an outfall coordinate, a property boundary or a map of affected river sediment. No unverified sewer route is drawn.",
        "The spill report provides disposal summaries and references its manifests. Receiving facilities and quantities for the earlier sitewide and river-sediment cleanup remain unreconciled; do not extend the 2004 spill destinations to those streams. Historical Little River impacts do not establish a continuing discharge.",
      ],
    },
  },
  {
    id: "spaulding-fibre-tonawanda",
    name: "Spaulding Fibre — Tonawanda",
    aliases: ["Spaulding Fiber", "Spaulding Composites", "Spaulding Composites Site", "Spaulding Fibre Company", "Spauldite", "310 Wheeler Street"],
    decSiteNumbers: ["E915050", "915050"],
    municipality: "City of Tonawanda",
    county: "Erie",
    category: "cleanup",
    summary: "The former vulcanized-fibre and composite-laminate plant at 310 Wheeler Street was divided into seven cleanup units. DEC’s 2013 notice certified completion for units 5–7, while the broader engineering report documents separate landfill, PCB and other cleanup work, disposal destinations and residual-soil controls.",
    evidenceStatus: "well-documented",
    coordinates: [-78.88680480654509, 43.006818862536996],
    sources: [
      { title: "October 2013 completion notice — E915050, operable units 05, 06 and 07", publisher: "NYSDEC", url: "https://extapps.dec.ny.gov/docs/remediation_hudson_pdf/sffs.pdf" },
      { title: "April 2013 final engineering report — seven-unit history, disposal summaries and residual controls, §§1–4", publisher: "LiRo Engineers / NYSDEC", url: "https://extapps.dec.ny.gov/data/DecDocs/915050/Report.HW.915050.2013-04-08.FER.pdf" },
      { title: "February 2013 site management plan — units 1, 2, 3, 4 and 6", publisher: "LiRo Engineers / NYSDEC", url: "https://extapps.dec.ny.gov/data/DecDocs/E915050/Work%20Plan.ERP.E915050.2013-02-28.SiteManagementPlan.pdf" },
      { title: "DEC site record E915050 — representative Environmental Restoration Program point", publisher: "NYSDEC", url: "https://appfactory.dec.ny.gov/DERExternalSearch/ERDDetails?SiteCode=E915050" },
    ],
    story: {
      lastReviewed: "December 17, 2026",
      background: [
        "Spaulding manufactured paper and vulcanized fibre, made by treating paper with zinc chloride. Later production included Spauldite composite laminates made with resins and natural or synthetic fibres. Manufacturing ceased in fall 1992; a limited staff continued operating the water-treatment system and maintaining the property until January 2004, according to DEC’s 2013 notice.",
        "The 45.9-acre property was divided into seven operable units. Units 1–4, approximately 6.5 acres, addressed landfill wastes, PCBs, petroleum and other contaminants under the State Superfund program. Units 5–7, approximately 39.4 acres, addressed the Wheeler Street parking lot, main plant area and Hinds Street area under the Environmental Restoration Program. Units 1–4 were surrounded by the main plant area but were not part of unit 6.",
      ],
      timeline: [
        { period: "1992–1995", event: "Manufacturing stopped and plant decommissioning proceeded; investigations continued afterward." },
        { period: "2003–2007", event: "DEC selected remedies for units 1–4, and the initial PCB-soil removal phase at unit 2 was completed in February 2007." },
        { period: "2009–2010", event: "Further State Superfund removals, the Spauldite Sheet Basement cleanup, and parking-lot and main-plant-area work were completed in separate phases." },
        { period: "2013", event: "The final engineering report and management plan documented residual controls. DEC’s October notice reports August delisting of units 1–4 and a September completion certificate specifically for units 5–7." },
      ],
      documentedImpacts: [
        "The engineering report distinguishes regulated resin-drum and laminant-dust landfill wastes, PCB-affected areas, petroleum contamination and areas with multiple contaminants. The seven-unit structure matters: a finding or cleanup objective for one unit cannot be assigned to the entire property.",
        "The 2013 report records soil remaining above unrestricted-use objectives in units 1–4 and 6, requiring management. Units 5 and 7 did not require institutional controls under their selected remedies. Completion did not make the entire former factory unrestricted land.",
      ],
      cleanupAndControls: [
        "The 2013 engineering report summarizes the initial unit 2 removal, completed in 2007: approximately 6,800 tons of nonhazardous soil went to BFI in Niagara Falls and 13,500 tons of hazardous soil to CWM in Model City. The later Spauldite Sheet Basement phase, completed in March 2010, sent approximately 1,600 tons of nonhazardous soil to Allied Waste Niagara Falls and 440 tons of hazardous soil to CWM.",
        "For units 1, 3 and 4, completed in May 2010, the report identifies approximately 30,000 tons of nonhazardous soil to Modern Landfill and 5,300 tons of hazardous soil to CWM, both in Model City. These are distinct receiving facilities and material classifications.",
        "The unit 5 work sent approximately 1,850 tons of nonhazardous soil to the Town of Tonawanda Landfill. Unit 6 work sent approximately 67,000 tons of nonhazardous soil to the Town landfill or Modern Landfill; the reviewed summary does not divide that quantity between the two destinations. These figures summarize separate cleanup phases, not contaminant mass or an independently reconciled manifest inventory.",
        "DEC’s October 2013 notice ties the completion certificate to units 5–7. Unit 6 retained cover maintenance, an easement, restricted land uses, groundwater-use restrictions and a management plan. The broader engineering report and management plan also address residual controls in units 1–4. The certificate is not blanket unrestricted clearance for all seven units.",
      ],
      presentDay: [
        "The reviewed records establish completed cleanup phases with unit-specific controls. More recent inspection and redevelopment records are needed to establish the property’s condition and use in 2026; the vacant-site description in the 2013 notice is not presented as current.",
      ],
      researchNotes: [
        "The marker uses DEC’s E915050 representative point, checked December 17, 2026. DEC maintains a separate 915050 point nearby; neither point is an outline of all seven units or the location of every former disposal area.",
        "Reconcile legacy landfill identifiers, including references to 915050C in earlier research, against the unit and solid-waste-management maps before assigning them to modern cleanup units. No separate historical landfill boundary or transport route is inferred here.",
      ],
    },
  },
  {
    id: "niacet-niagara-falls",
    name: "Niacet — Mercury Cleanup and Radioactive Fill",
    aliases: ["Niacet Corporation", "Niacet Chemical Company", "Niacet Chemicals", "Niacet Site", "400 47th Street"],
    decSiteNumbers: ["C932172", "V00373"],
    municipality: "Niagara Falls",
    county: "Niagara",
    category: "radiological",
    summary: "Mercury cleanup at 400 47th Street generated shipments to several treatment and disposal facilities, including a separate mercury-and-radiation waste stream. Industrial fill contained radioactive slag; a 2025 report also recommends further vapor investigation and mitigation evaluation in Building 105.",
    evidenceStatus: "well-documented",
    coordinates: [-79.0079458241604, 43.090389566130646],
    sources: [
      { title: "January 2020 investigation plan — plant history and 2013–2014 shipments, §§2.2–2.3.6", publisher: "AECOM / NYSDEC", url: "https://extapps.dec.ny.gov/data/DecDocs/C932172/Work%20Plan.BCP.C932172.2020-01-09.RIWP.pdf" },
      { title: "January 2013 radioactive-material removal completion report — targeted excavation, surveys and Appendix G disposal records", publisher: "LATA / NYSDEC", url: "https://extapps.dec.ny.gov/data/DecDocs/V00373/Report.VCP.V00373.2013-01-30.Rad_Excav_Completion..pdf" },
      { title: "June 2025 soil vapor intrusion investigation — Building 105 findings and recommendations", publisher: "AECOM / NYSDEC", url: "https://extapps.dec.ny.gov/data/DecDocs/C932172/Report.BCP.C932172.2025-06-05.SVI_Investigation_Summary.pdf" },
      { title: "DEC site record C932172 — representative map point", publisher: "NYSDEC", url: "https://appfactory.dec.ny.gov/DERExternalSearch/ERDDetails?SiteCode=C932172" },
    ],
    story: {
      lastReviewed: "December 17, 2026",
      background: [
        "The January 2020 investigation plan dates plant construction to 1925–1926 and describes acetate production using mercury salts as a catalyst. Union Carbide operated the plant before Niacet purchased the property in 1978. The cleanup records use both voluntary-program number V00373 and brownfield number C932172; their program boundaries should not be assumed identical.",
        "Investigators also identified radioactive slag in industrial fill. The removal report describes naturally occurring radioactive material concentrated by industrial activity, commonly called TENORM. The mercury process does not establish the source of that radioactivity, and the reviewed disposal records do not establish a specific slag supplier.",
      ],
      timeline: [
        { period: "1925–1937", event: "Plant construction and the development of chemical and acetate manufacturing established the industrial setting described in the 2020 plan." },
        { period: "December 2012", event: "A targeted removal excavated six locations around Building 102, including pavement and track ballast, and loaded a lined gondola for disposal through US Ecology Idaho." },
        { period: "2013–2014", event: "Mercury excavation generated separate hazardous, nonhazardous and mercury-and-radiation shipments summarized in the January 2020 plan." },
        { period: "March–June 2025", event: "Building 105 vapor resampling led the consultant to recommend additional investigation and evaluation of mitigation measures." },
      ],
      documentedImpacts: [
        "The mercury excavation encountered visible elemental mercury, including on bedrock surfaces. Radioactive slag was a separate concern requiring radiological screening during excavation.",
        "The June 2025 report describes elevated sub-slab vapor concentrations at two Building 105 locations that triggered NYSDOH matrix recommendations to mitigate. It reports low indoor-air concentrations; the recommendations were driven by sub-slab results. These findings concern potential vapor intrusion, not a demonstrated personal exposure or health outcome.",
      ],
      cleanupAndControls: [
        "Reported 2013 shipments: 203 truckloads, approximately 6,919 tons of mercury-impacted soil classified as hazardous, went to Stablex for treatment/disposal. About 22,000 gallons of stored work water went to Clean Harbors in Bristol, Connecticut.",
        "Reported 2014 shipments: 209 truckloads, approximately 7,414 tons of mercury-impacted soil, went to Stablex; eight truckloads, approximately 162 tons affected by mercury and radiation, went to US Ecology Idaho in Grand View; 61 truckloads, approximately 1,400 tons of nonhazardous mercury-impacted soil, went to Allied Waste Landfill in Niagara Falls. The Allied shipment is not identified as radioactive in this account.",
        "The 2014 work also sent approximately 376,000 gallons of stored water to Clean Harbors in Bristol, Connecticut, and 24 steel 55-gallon drums of decontamination liquids/sludge to Clean Harbors’ Spring Grove Resource Recovery facility in Cincinnati, Ohio. Soil tonnage measures bulk material, not contaminant mass; water and drums remain separate quantities.",
        "The 2012 removal reduced surface readings at targeted locations, while the completion report documents residual elevated readings and excavation constraints. It does not certify complete facility-wide removal.",
      ],
      presentDay: [
        "The June 2025 investigation recommends locating the source and extent of VOCs beneath Building 105 and evaluating mitigation. The reviewed records do not establish completed mitigation or a final sitewide cleanup certification.",
      ],
      researchNotes: [
        "The marker follows DEC’s C932172 representative point, checked December 17, 2026. It is not a cleanup boundary, a radiation hot spot or the extent of the older V00373 program.",
        "The 2013–2014 quantities are the 2020 plan’s retrospective account, not an independent reconciliation of original manifests. The separate 2012 rail shipment needs reconciliation: Appendix G includes truck receipts after rail transloading, and a shipping record carries a handwritten 69.65-ton annotation. The proposed 57-cubic-yard figure is not verified and is not used here.",
        "Oldbury and regional phosphorus-slag origins remain research leads, not a demonstrated delivery route. Neighboring Mill No. 2, Frontier Chemical and Covanta retain their own evidence and property limits.",
      ],
    },
  },
  {
    id: "prestolite-arcade",
    name: "Prestolite Plant — Arcade and Cemetery Creek",
    aliases: ["Prestolite Plant Site", "Prestolite Leece-Neville", "Leece Neville", "400 Main Street Arcade", "Cemetery Creek"],
    decSiteNumbers: ["961009"],
    municipality: "Arcade",
    county: "Wyoming",
    category: "cleanup",
    summary: "The Prestolite plant at 400 Main Street has a documented history of metals in Cemetery Creek sediment and solvents in soil and shallow groundwater. Historical removals and treatment were followed by groundwater monitoring and vapor-control systems at the plant and three nearby buildings.",
    evidenceStatus: "well-documented",
    coordinates: [-78.4283404026656, 42.53317536680881],
    sources: [
      { title: "August 2025 periodic review — historical remedies, groundwater and vapor controls, pp. 1–5", publisher: "KPRG / NYSDEC", url: "https://extapps.dec.ny.gov/data/DecDocs/961009/Report.HW.961009.2025-08-11.2025_PRR_FINAL.pdf" },
      { title: "March 2000 Record of Decision", publisher: "NYSDEC", url: "https://extapps.dec.ny.gov/data/DecDocs/961009/ROD.HW.961009.2000-03-01.RECORDOFDECISION.pdf" },
      { title: "DEC site record 961009 — representative plant location", publisher: "NYSDEC", url: "https://appfactory.dec.ny.gov/DERExternalSearch/ERDDetails?SiteCode=961009" },
    ],
    story: {
      lastReviewed: "December 17, 2026",
      background: [
        "The Prestolite Leece-Neville manufacturing facility at 400 Main Street in the Village of Arcade sits among commercial and residential properties. It is a distinct facility from other Prestolite operations mentioned in Western New York industrial histories.",
        "Investigations from 1991 through 1995 identified contaminated source areas, including former degreasers, a chemical-storage area, a wastewater-treatment area and Cemetery Creek sediment. The August 2025 review summarizes those investigations and the subsequent remedies.",
      ],
      timeline: [
        { period: "1991–1999", event: "Interim remedies removed or treated affected soils and sediments; a soil vapor extraction system near former degreasers was decommissioned in 1999 after verification sampling." },
        { period: "March 2000", event: "DEC’s decision accepted the combined interim remedies, with residual groundwater impacts addressed through monitored natural attenuation." },
        { period: "March 2009", event: "A sub-slab depressurization system was installed at the plant administration wing." },
        { period: "June 2014", event: "Additional sub-slab systems were installed at one nearby residence and two commercial buildings north of the property." },
        { period: "July 2024–July 2025", event: "The August 2025 review reports continued monitoring, stable to improving groundwater conditions and operation of the vapor controls during this reporting period." },
      ],
      documentedImpacts: [
        "The review identifies cadmium, chromium and lead in historical Cemetery Creek sediment and multiple soil source areas. It also describes TCE and 1,1,1-TCA in the upper groundwater zone. These findings do not establish downstream drinking-water contamination or identify the chromium as hexavalent.",
        "The report describes limited off-site groundwater impacts mixed with VOC impacts from other potential sources. It does not assign all nearby solvent contamination to Prestolite.",
      ],
      cleanupAndControls: [
        "Historical remedies included removal of metals-affected creek sediment for off-site disposal, removal of selected soils and sludges, vapor extraction near former degreasers, and stabilization and capping in other source areas. The reviewed summary does not identify the creek sediment’s receiving facility.",
        "The plant and nearby-building sub-slab systems address potential vapor intrusion, a different pathway from creek sediment contact. The 2025 review reports sufficient depressurization and no noncompliance during the reporting period, with continued groundwater monitoring under the management plan.",
      ],
      presentDay: [
        "The latest periodic review located in the DEC directory is dated August 11, 2025 and covers July 15, 2024 through July 15, 2025. Its favorable monitoring and equipment findings are dated observations, not a verification of equipment operation in December 2026.",
      ],
      researchNotes: [
        "The marker uses DEC’s 961009 representative plant point, checked December 17, 2026. It does not trace the creek cleanup limits, a groundwater plume or private buildings. Private residential addresses are omitted.",
        "Recover the sediment-removal manifests and subsequent certifications before adding waste destinations or newer equipment-status claims. The sediment removal described in the 2025 review was historical work, not a new 2025 excavation.",
      ],
    },
  },
  {
    id: "837-bailey-jj-auto-parts",
    name: "837 Bailey Avenue — Former J & J Auto Parts",
    aliases: ["837 Bailey Ave", "J&J Auto Parts", "J and J Auto Parts", "J J Auto Parts", "JJ Auto Parts", "837 Bailey Avenue Off-Site", "Peru Place", "Dingens Street"],
    decSiteNumbers: ["C915298", "C915298A"],
    municipality: "Buffalo",
    county: "Erie",
    category: "cleanup",
    summary: "The former auto salvage property received a brownfield cleanup in 2019. Lead and arsenic findings beyond its fence prompted a separate state cleanup of affected areas near Dingens Street and Peru Place, completed in 2021. The main parcel retains a soil cover and use restrictions.",
    evidenceStatus: "well-documented",
    coordinates: [-78.81462112747009, 42.876539289970495],
    sources: [
      { title: "November 2021 off-site cleanup completion notice — property scope and agency map", publisher: "NYSDEC", url: "https://extapps.dec.ny.gov/data/DecDocs/C915298A/Fact%20Sheet.HW.C915298A.2021-11-29.837BaileyAveOffsite_RACompletionFinal_EEEPC.pdf" },
      { title: "May 2022 off-site final engineering report — cleanup and disposal, §§5.1–5.2 and Tables 5-2–5-3", publisher: "Ecology and Environment Engineering and Geology / NYSDEC", url: "https://extapps.dec.ny.gov/data/DecDocs/C915298A/Report.HW.C915298A.2022-05-20.837BaileyAveOffsite_FERFinal_EEEPC.pdf" },
      { title: "June 2026 main-parcel periodic review and controls certification", publisher: "Brydges Engineering / NYSDEC", url: "https://extapps.dec.ny.gov/data/DecDocs/C915298/Report.BCP.C915298.2026-06-04.PRR_and_IC-EC_Certification.pdf" },
      { title: "DEC site record C915298 — representative main-parcel point", publisher: "NYSDEC", url: "https://appfactory.dec.ny.gov/DERExternalSearch/ERDDetails?SiteCode=C915298" },
    ],
    story: {
      lastReviewed: "December 17, 2026",
      background: [
        "The 837 Bailey Avenue property historically housed auto salvage and wrecking, automotive repair, tire recapping and a filling station. The main brownfield parcel is C915298. The neighboring-property cleanup has its own State Superfund identity, C915298A.",
        "Backyard sampling during the brownfield investigation found metals, especially lead and arsenic, above state soil cleanup objectives. DEC attributed off-site contamination to former site operations and conducted the neighboring-property work separately from the brownfield volunteer’s cleanup.",
      ],
      timeline: [
        { period: "2016–2019", event: "Main-parcel work removed debris and selected contaminated fill and installed a cover. DEC’s November 2021 notice reports completion of the brownfield cleanup in 2019." },
        { period: "2020–2021", event: "DEC developed property-specific excavation and restoration plans with owners for affected off-site areas." },
        { period: "September–October 2021", event: "DEC reports northern-area remedial activities completed in September and southern-area work completed in October." },
        { period: "2022", event: "The off-site final engineering report documents construction, restoration and waste destinations." },
        { period: "April–June 2026", event: "An April 8 inspection found no compliance violations or substantial cover damage; the June periodic review records this dated main-parcel finding." },
      ],
      documentedImpacts: [
        "The off-site project scope comprised six residential parcels near Bailey and Dingens north of the site and ten residential or commercial properties along and near Peru Place to the south. That scope does not imply identical contamination or excavation on every property.",
        "Areas with lead or arsenic above residential soil cleanup objectives and related to former site operations were excavated and restored. These are documented off-site findings for this property, not evidence about neighbors of unrelated cleanup sites.",
      ],
      cleanupAndControls: [
        "The off-site final report’s Table 5-2 lists 2,966.78 tons of nonhazardous soil and debris disposed at Allied Waste Niagara Falls Landfill LLC and 28 tons of concrete recycled at Ebenezer Yard Materials Recycling Center in West Seneca. The report’s other quantity totals differ; the discrepancy remains unresolved. Nonhazardous is a waste classification, not a statement that soil met residential cleanup objectives.",
        "The main parcel retains a cover, environmental easement, commercial/industrial use limits and a management plan. The June 2026 review also describes supplemental 2021 fill removal along shared boundaries. Main-parcel restrictions should not be transferred to neighboring properties without their own records.",
      ],
      presentDay: [
        "The June 2026 main-parcel review covers April 30, 2025 through April 30, 2026 and describes a vacant, undeveloped property with an intact managed cover at inspection. Off-site completion is documented separately by the 2021 notice and 2022 engineering report.",
      ],
      researchNotes: [
        "The map uses DEC’s C915298 representative point, checked December 17, 2026; DEC gives C915298A the same point. This single parent marker does not outline the northern or southern cleanup areas. The November 2021 source includes DEC’s area map; private residential addresses are omitted here.",
        "Reconcile disposal Table 5-2 against Table 5-3 and original scale tickets: 2,966.78 tons plus 28 tons equals 2,994.78, while §5.2.2 and Table 5-3 report 2,996.78 tons. Do not silently correct the two-ton difference or combine these off-site quantities with the main-parcel excavation.",
      ],
    },
  },
];
