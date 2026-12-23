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
  {
    "id": "ashland-tank-75",
    "name": "Ashland Tank 75 — 4625 River Road",
    "aliases": [
      "Ashland Tank 75",
      "Tank 75",
      "4625 River Road",
      "Ashland petroleum impoundment"
    ],
    "decSiteNumbers": [
      "915008B"
    ],
    "municipality": "Town of Tonawanda",
    "county": "Erie",
    "category": "cleanup",
    "evidenceStatus": "well-documented",
    "coordinates": [
      -78.92146955429627,
      42.993263648285975
    ],
    "summary": "A wartime concrete-lined oil basin remains inside a larger petroleum property at 4625 River Road. DEC’s February 2026 notice reports contaminated tank sludge, gaps in investigating liner holes and a recommendation to evaluate cleanup options; it does not certify a completed cleanup.",
    "updateNote": "Added the separate tank site, verified DEC location and 2026 investigation findings without extending them to the river or neighboring radiological sites.",
    "sources": [
      {
        "title": "February 2026 investigation results — Tank 75 findings, limits and site map, PDF pp. 1–4",
        "publisher": "NYSDEC",
        "url": "https://extapps.dec.ny.gov/data/DecDocs/915008B/Fact%20Sheet.HW.915008B.2026-02-02.RIR%20Accepted.pdf"
      },
      {
        "title": "DEC site record 915008B — representative location checked December 23, 2026",
        "publisher": "NYSDEC",
        "url": "https://appfactory.dec.ny.gov/DERExternalSearch/ERDDetails?SiteCode=915008B"
      },
      {
        "title": "Ashland Tank 75 project documents — 915008B",
        "publisher": "NYSDEC",
        "url": "https://extapps.dec.ny.gov/data/DecDocs/915008B/"
      }
    ],
    "story": {
      "lastReviewed": "December 23, 2026",
      "background": [
        "During World War II, steel shortages shaped an unusual oil-storage structure in Tonawanda. DEC describes Tank 75 as an approximately 200-by-300-foot impoundment, built with a concrete or gunite lining to roughly 28 feet below grade to store crude oil.",
        "The defined cleanup site covers about 1.25 acres within a larger property accessed through United Refining at 4625 River Road. DEC places the Niagara River approximately 3,300 feet north of the tank. The street address locates access to the larger property, not the tank itself."
      ],
      "timeline": [
        {
          "period": "World War II",
          "event": "A concrete-lined impoundment was constructed for crude-oil storage during wartime steel shortages."
        },
        {
          "period": "2025 investigation report",
          "event": "DEC’s project directory identifies a final remedial investigation report dated October 28, 2025."
        },
        {
          "period": "February 2026",
          "event": "DEC announced approval of the investigation report and recommended a feasibility study to evaluate cleanup and removal of the structure and its contents."
        }
      ],
      "documentedImpacts": [
        "DEC’s February 2026 notice describes petroleum sheen and odor on water inside the tank. Sediment/sludge samples exceeded one or more applicable standards, criteria or guidance values for VOCs, SVOCs, PCBs, metals and PFAS. The notice does not identify individual PFAS compounds or establish an off-site exposure pathway.",
        "Surrounding subsurface soil and groundwater appeared largely unimpacted by the structure in that investigation. Multiple holes in the liner could not be fully investigated because of access limitations. These findings do not establish that the liner was intact or that every surrounding location was unaffected.",
        "TENORM screening identified no radiological issues during the investigation. This finding is specific to the investigated tank site; nearby Ashland and Seaway radioactive-material histories remain separate records."
      ],
      "cleanupAndControls": [
        "The February 2026 notice recommends a feasibility study to compare cleanup options, including removal of Tank 75 and its contents. A later proposed cleanup plan and public review were described as future steps.",
        "The documents reviewed for this entry do not establish completed tank removal, a final waste quantity or a receiving disposal facility. No waste-transfer route or river-contamination boundary is inferred."
      ],
      "presentDay": [
        "The verified milestone is the investigation described in the February 2026 notice. This is not a claim that a new December 2026 inspection found the same conditions, or that cleanup has since been completed."
      ],
      "researchNotes": [
        "The marker uses DEC’s 915008B representative point, retrieved December 23, 2026, checked inside DEC’s site polygon and against the fact-sheet site figure. It lies in the Town of Tonawanda, outside the separate City. Only a point is shown; the surrounding terminal and nearby disposal properties are not one shared cleanup footprint.",
        "Review subsequent feasibility-study and decision documents, the full analytical tables and liner-access follow-up before updating remedy status. Verify classification, quantities and shipping records before identifying a disposal destination. The fact sheet says February 2026; its filename alone is not used as a precise approval date."
      ]
    }
  },
  {
    "id": "riverview-industrial-center-5335",
    "name": "Riverview Industrial Center — 5335 River Road",
    "aliases": [
      "5335 River Road",
      "Riverview Industrial Center",
      "Riverview Industrial Complex",
      "5335 River Rd",
      "Reaction Laboratories",
      "Reaction Labs",
      "Kinetic Laboratories",
      "Kinetic Labs",
      "Erie Petroleum Transfers",
      "River Road Oil Company",
      "NNRS 5335 River Road"
    ],
    "decSiteNumbers": [
      "915225"
    ],
    "municipality": "Town of Tonawanda",
    "county": "Erie",
    "category": "cleanup",
    "evidenceStatus": "research-in-progress",
    "coordinates": [
      -78.91420987176956,
      43.005228387958155
    ],
    "summary": "A former bulk-oil property at 5335 River Road held more buried tanks than investigators initially knew. DEC’s 2009–2010 response removed fourteen underground tanks and addressed petroleum in soil, sewers and piping. Its 2010 report also identified remaining cleanup needs; present-day conditions require newer records. Later records add public funding, laboratory directory listings and another tank discovered in 2011.",
    "updateNote": "Added the former oil terminal, 1989 license-revocation history, fourteen-tank removal and carefully dated residual-cleanup recommendations. Expanded with verified funding records, laboratory directory listings, reported 1983 charges, a separate 1990 legal referral and the 2011–2013 tank response.",
    "sources": [
      {
        "title": "October 2010 site investigation and remedial-action report — executive summary, §§1, 4–7 and site figures",
        "publisher": "NYSDEC",
        "url": "https://extapps.dec.ny.gov/data/DecDocs/915225/Report.HW.915225.2010-10-06.Site_Investigation_and_Remedial_Action_Report.pdf"
      },
      {
        "title": "2008 boundary GIS maps — historical parcel 52.06-3-10",
        "publisher": "NYSDEC",
        "url": "https://extapps.dec.ny.gov/data/DecDocs/915225/Work%20Plan.HW.915225.2008-01-03.Boundary_GIS_maps.pdf"
      },
      {
        "title": "DEC site record 915225 — representative location checked December 23, 2026",
        "publisher": "NYSDEC",
        "url": "https://appfactory.dec.ny.gov/DERExternalSearch/ERDDetails?SiteCode=915225"
      },
      {
        "title": "Riverview Industrial Center project documents — 915225",
        "publisher": "NYSDEC",
        "url": "https://extapps.dec.ny.gov/data/DecDocs/915225/"
      },
      {
        "title": "September 2007 Phase I assessment — §4.20 directory listings; §4.80 and reproduced December 14, 1983 newspaper clipping",
        "publisher": "GZA GeoEnvironmental, NYSDEC repository",
        "url": "https://extapps.dec.ny.gov/data/DecDocs/915225/Report.HW.915225.2007-09-01.Phase_I.pdf#page=9"
      },
      {
        "title": "December 17, 2009 county minutes — Resolution 329, printed pages 1251–1252 / PDF pages 39–40: $30,000 grant award",
        "publisher": "Erie County Legislature",
        "url": "https://www4.erie.gov/legislature/sites/www4.erie.gov.legislature/files/2022-08/Meeting27-12.17.09.pdf#page=39"
      },
      {
        "title": "August 4, 2009 demolition report — PDF page 2: estimated Town/County funding split and separate back taxes",
        "publisher": "The Buffalo News, Jake May; NYSDEC repository",
        "url": "https://extapps.dec.ny.gov/data/DecDocs/915225/Published%20Article.HW.915225.2009-08-04.Buffalo_News%20Demolition%20Start.pdf#page=2"
      },
      {
        "title": "2009 court order — temporary incidents of ownership and environmental investigation access, SBL 52.06-3-10",
        "publisher": "Erie County Court, NYSDEC repository",
        "url": "https://extapps.dec.ny.gov/data/DecDocs/915225/Consent%20Order.HW.915225.2009-01-12.TIO.pdf"
      },
      {
        "title": "DEC spill 1109400 — 5335 River Road, reported October 26, 2011; closed February 22, 2013",
        "publisher": "NYSDEC",
        "url": "https://appfactory.dec.ny.gov/DERExternalSearch/SpillsDetails?CameFromList=false&SpillsID=1109400"
      },
      {
        "title": "Official spill data download — allspills.txt narratives for 1109400, 0902367 and 8907712, retrieved December 23, 2026",
        "publisher": "NYSDEC",
        "url": "https://extapps.dec.ny.gov/fs/data/spills.zip"
      }
    ],
    "story": {
      "lastReviewed": "December 23, 2026",
      "background": [
        "DEC’s October 2010 report describes a 25.2-acre former oil-storage property at 5335 River Road. A large aboveground tank, truck racks, building and extensive underground infrastructure remained after the terminal stopped operating. The site’s former petroleum-storage license was revoked by DEC in November 1989.",
        "The Town demolished the building, loading racks and a five-million-gallon aboveground tank in 2009. That is the capacity of one historical tank, not a quantity of oil released. The report’s combined historical tank-capacity figure is malformed and is not repeated as a corrected total here.",
        "The 2007 assessment’s directory review lists Reaction Laboratories, Inc. at 5335 in 1989, Kinetic Laboratories in 1994, and Kinetic Labs in the 1990 and 1995 reverse-directory extracts. These establish historical listings, not continuous occupancy, the relationship between the names or what either business handled. Laboratory processes, waste shipments and disposal destinations remain unverified; the terminal’s petroleum spills are not assigned to the laboratory names.",
        "A December 14, 1983 newspaper clipping reproduced in the assessment reported state charges over required operating permits and a November stop order at the oil facility. It also carried a company representative’s response that the firm had applied for the permits it knew were required. This establishes the reported allegations and response, not a conviction: a final court disposition or paid penalty was not verified. The separately documented November 1989 license revocation must not be treated as the outcome of that earlier case.",
        "A 2009 County Court order granted Erie County temporary incidents of ownership and access for an environmental restoration investigation at this parcel, SBL 52.06-3-10, while staying the tax-foreclosure action pending the investigation or further court direction. That limited authority is not a completed deed transfer or a finding that the property was clean."
      ],
      "timeline": [
        {
          "period": "December 1983",
          "event": "A contemporary clipping preserved in the 2007 assessment reported permit-related charges and a stop order. The company disputed knowing about one requirement; the reviewed records do not establish the court outcome."
        },
        {
          "period": "1989–1995 directory years",
          "event": "The assessment lists Reaction Laboratories and Kinetic Laboratories/Kinetic Labs at the address in specific directory years. Their activities and waste handling remain unresolved."
        },
        {
          "period": "November 1989",
          "event": "DEC’s later report records revocation of the major petroleum-storage facility license."
        },
        {
          "period": "May–August 2009",
          "event": "A state investigation found significant petroleum contamination, including free product, prompting immediate remedial work."
        },
        {
          "period": "September–December 2009",
          "event": "The main response expanded as crews uncovered additional tanks, affected soil and petroleum-containing infrastructure."
        },
        {
          "period": "December 17, 2009",
          "event": "County Resolution 329 recorded a $30,000 National Grid grant award and authorized contracts up to that amount. It did not report a final project cost or full grant drawdown."
        },
        {
          "period": "March–April 2010",
          "event": "Follow-up work assessed a product-delivery pipe on an adjoining property."
        },
        {
          "period": "October 2010",
          "event": "DEC documented completed response work, residual concerns and recommendations for further cleanup and property management."
        },
        {
          "period": "October–November 2011",
          "event": "DEC spill 1109400 recorded another underground tank found October 26 and removed November 10. The inspector estimated its capacity at 10,000 gallons and anticipated about 100 tons of affected soil; neither figure is an amount of petroleum spilled."
        },
        {
          "period": "February 22, 2013",
          "event": "DEC closed incident 1109400. Its narrative said that project was complete and a final investigation report had been submitted in April 2012; this incident closure does not certify the entire property."
        }
      ],
      "documentedImpacts": [
        "Fourteen underground storage tanks were found and removed; only four had been known before the response. The report also describes petroleum in a site sewer made from asbestos-containing cement, requiring additional inspection and abatement procedures.",
        "An abandoned product-delivery pipe contained approximately 500 gallons of gasoline. That number describes product found inside the pipe, not a measured discharge to the Niagara River. At the adjoining-property openings tested in 2010, DEC reported no remaining gasoline in the pipe and no grossly contaminated surrounding soil; that off-site pipe segment remained in place.",
        "Confirmation samples from worked areas generally met commercial-use soil objectives. The report nevertheless identified contaminated dike sediment, a fill/disposal area and the possibility of other buried infrastructure or affected soil.",
        "Another buried tank was discovered in October 2011, after the fourteen-tank response documented in 2010. DEC’s original 1109400 narrative records its November 10 removal, an estimated 10,000-gallon tank capacity and an estimate of about 100 tons of contaminated soil. The public incident detail identifies an unknown amount of petroleum affecting soil. Capacity and estimated soil tonnage are not a release volume or a final weighed disposal total."
      ],
      "cleanupAndControls": [
        "The 2009–2010 response removed tanks, products, affected soil and sewer infrastructure. The 2010 report recommended additional removal of dike sediments and disposal-area material.",
        "DEC recommended an environmental easement limiting redevelopment to commercial/light-industrial uses and a site management plan. A recommendation is not proof that an easement was subsequently recorded or that every recommended action was completed.",
        "The reviewed report does not establish a reconciled waste-destination inventory for this entry. The disposal history of another River Road property is not assigned to this site.",
        "Who funded the work? DEC’s 2010 report says the County’s earlier Environmental Restoration Program application was put on hold for insufficient program funding. EPA Targeted Site Assessment funding supported the 2009 investigation; state spill-response contracts supported the response. The original 0902367 narrative describes Spill Fund work and planned partial Federal LUST funding. Final state/federal shares and cost recovery were not established.",
        "The Buffalo News reported an August 2009 demolition estimate of $130,000, split $80,000 Town and $50,000 County. December county minutes separately recorded a $30,000 National Grid award. These are an estimate and an award, not reconciled expenditures: overlap, actual grant drawdown and final public cost remain unverified. Reported back taxes are separate from cleanup spending and environmental fines.",
        "DEC’s December 7, 1990 note for spill 8907712 said the owner completed that cleanup, disposal receipts were received and a legal referral for improper facility closure was in place. It does not identify a subsequent judgment, conviction or amount recovered. The referral is separate from the reported 1983 charges.",
        "For the later tank, DEC directed confirmation sampling and recorded recycled-concrete backfill in November 2011. Its February 2013 note reported completion of that incident’s project. A contractor’s stated intention to use a Tonawanda disposal site does not establish actual delivery or a specific receiving facility. The final April 2012 report, analytical results and shipment/scale tickets were not obtained in this review."
      ],
      "presentDay": [
        "This entry reports a documented historical cleanup and the limits identified in 2010. It does not describe the property as vacant, actively contaminated or fully remediated today without newer property and regulatory records. License revocation is a regulatory action, not evidence of a criminal conviction."
      ],
      "researchNotes": [
        "The map uses DEC’s 915225 representative point, retrieved December 23, 2026, and checks it against the 5335 River Road boundary maps and Figure 2 of the 2010 report, which identifies historical parcel 52.06-3-10. The marker is in the Town, not the separate City of Tonawanda. It is not a boundary of all contamination or a river sampling point.",
        "Retrieve the actual spill 0902367 file, subsequent completion/management records, recorded easements and waste manifests before assigning present restrictions, receiving facilities or current remedy performance.",
        "Funding, laboratory and enforcement additions preserve their different evidence levels: original government funding/order/spill records, directory summaries in the 2007 assessment, and attributed newspaper allegations. The original DEC allspills.txt rows were checked directly, not accepted solely from third-party reproductions. The online detail and state dataset corroborate incident 1109400’s address, unknown quantity and closure dates. Obtain the 1983 court disposition, grant closeout, final cost-recovery ledger and 2012 completion report to resolve the remaining questions."
      ]
    }
  },
  {
    "id": "4630-river-road",
    "name": "4630 River Road — Former Refinery Retention Ponds",
    "aliases": [
      "4630 River Road",
      "Ashland retention ponds",
      "United Refining retention ponds",
      "Giuseppe Holdings 4630 River Road"
    ],
    "decSiteNumbers": [
      "C915258"
    ],
    "municipality": "Town of Tonawanda",
    "county": "Erie",
    "category": "cleanup",
    "evidenceStatus": "well-documented",
    "coordinates": [
      -78.92765565520338,
      43.00115157891366
    ],
    "summary": "A former refinery-pond property beside the Niagara River underwent a 2016 soil cleanup. The final report records 8,487 tons sent to the Town of Tonawanda Landfill, and state data lists a completion certificate for 2.15 acres with unrestricted future use. That certification does not cover neighboring properties.",
    "updateNote": "Added the certified 2.15-acre cleanup, verified location, documented landfill destination and separate boundary/off-site findings.",
    "sources": [
      {
        "title": "December 2016 certified final engineering report — §§1, 4.3–4.10, Figure 4 and Appendix A survey",
        "publisher": "Panamerican Environmental / Brydges, DEC repository",
        "url": "https://extapps.dec.ny.gov/data/DecDocs/C915258/Report.BCP.C915258.2016-12-10.Certified_Final_Engineering_Report.pdf"
      },
      {
        "title": "State Certificate of Completion data — C915258, 2016, 2.150 acres, unrestricted category",
        "publisher": "New York State Open Data / NYSDEC",
        "url": "https://data.ny.gov/resource/ir93-7qzi.json?%24q=C915258"
      },
      {
        "title": "October 2013 remedial investigation — earlier property history and investigation scope",
        "publisher": "Panamerican Environmental, DEC repository",
        "url": "https://extapps.dec.ny.gov/data/DecDocs/C915258/Report.BCP.C915258.2013-10-23.FinalRI-TextTablesFigures.pdf"
      },
      {
        "title": "DEC site record C915258 — representative location checked December 23, 2026",
        "publisher": "NYSDEC",
        "url": "https://appfactory.dec.ny.gov/DERExternalSearch/ERDDetails?SiteCode=C915258"
      },
      {
        "title": "4630 River Road project documents — C915258",
        "publisher": "NYSDEC",
        "url": "https://extapps.dec.ny.gov/data/DecDocs/C915258/"
      }
    ],
    "story": {
      "lastReviewed": "December 23, 2026",
      "background": [
        "Two former stormwater retention ponds connected this Niagara River property to the neighboring petroleum-refining history. The 2013 investigation describes a roughly 3.5-acre study property and former pond use that ended in 1982. Earlier spill-response work and the later Brownfield Cleanup Program remedy are separate phases.",
        "The December 2016 final engineering report describes the remediated Brownfield property as 2.15 acres and includes its boundary survey in Appendix A. The earlier investigation acreage is not substituted for the certified footprint."
      ],
      "timeline": [
        {
          "period": "By 1982",
          "event": "The former refinery-related retention-pond use had ended, according to the investigation history."
        },
        {
          "period": "December 2011",
          "event": "The final report dates entry into a Brownfield Cleanup Agreement to December 2011."
        },
        {
          "period": "2013–2015",
          "event": "Investigation and remedy planning evaluated affected soil/fill and prepared the unrestricted-use removal program."
        },
        {
          "period": "September–November 2016",
          "event": "Excavation, off-site disposal, confirmation sampling and backfilling were performed."
        },
        {
          "period": "2016 certification record",
          "event": "The state COC dataset lists C915258 as a 2016 completion covering 2.150 acres, with unrestricted future use. The year is not presented as an exact certificate issuance date."
        }
      ],
      "documentedImpacts": [
        "The engineering report describes petroleum-related soil layers, including xylene and ethylbenzene impacts, and areas with PAHs and metals. Excavation exposed a larger or deeper impacted layer than originally anticipated in parts of the site.",
        "Confirmation sampling at some property edges indicated impacts extending beyond the cleaned property to the west, south and east. The report warned that off-site impacts could recontaminate clean backfill where no barrier was installed. Those are dated boundary findings, not a mapped corridor-wide plume or a new assessment of all adjoining land."
      ],
      "cleanupAndControls": [
        "The final report records 8,487 tons of impacted soil transported to the DEC-approved Town of Tonawanda Landfill, facility 15S29, between September 19 and November 15, 2016. It identifies Artmeier Trucking as the hauler and describes the characterized material as nonhazardous. Waste classification did not mean the soil met unrestricted-use cleanup objectives before removal.",
        "The report states that unrestricted-use soil objectives were achieved on the site and that no specific cap system or remedial environmental easement/deed restriction was required. This finding applies to the remediated footprint and does not certify adjacent properties.",
        "A roughly 180-foot steel-plate barrier, extending about eight feet below grade along the western and part of the southern boundary, partially separated the property from adjoining impacts. Its limited depth and extent are important: it is not described as complete containment of every off-site condition.",
        "The state’s COC data independently lists a 2016 certificate, 2.150 acres and unrestricted future use for C915258. The final engineering report, its survey and the certificate’s legal scope must be read together; redevelopment proposals do not establish what was later built."
      ],
      "presentDay": [
        "This is a documented completed cleanup within a defined footprint. The current state dataset corroborates the 2016 certificate category; it does not establish a December 2026 inspection, present ownership/use or present-day conditions outside that footprint."
      ],
      "researchNotes": [
        "The marker follows DEC’s C915258 point, retrieved December 23, 2026, checked inside DEC’s site polygon and against the engineering report’s survey/as-built figures. The state COC dataset supplies a separate point approximately one metre away. Both identify the Town of Tonawanda, not the City. No investigation-area or plume polygon is inferred.",
        "The landfill destination and tonnage above come from the engineering report’s disposal summary, not an independent re-audit of every scale ticket. The report references its manifests and bills of lading in Appendix I. Keep these 2016 shipments separate from earlier pond remediation and from waste generated at other River Road properties."
      ]
    }
  },
{
  "id": "ins-scrapyard-4111-river-road",
  "name": "4111 River Road — Former INS Scrapyard",
  "aliases": [
    "4111 River Road",
    "4111 River Rd",
    "Former INS Scrapyard",
    "I.N.S. Scrapyard",
    "INX Scrapyard"
  ],
  "decSiteNumbers": [],
  "municipality": "Town of Tonawanda",
  "county": "Erie",
  "category": "cleanup",
  "evidenceStatus": "research-in-progress",
  "coordinates": [
    -78.935442184534,
    42.986449325917
  ],
  "summary": "A former scrapyard became a publicly backed cleanup project after Erie County foreclosed in 2016. County records document a $20,000 cleanup grant award and additional work still needed in 2020. This is 4111 River Road, a separate property from the former landfill at 4100; cleanup completion and waste destinations remain unverified.",
  "updateNote": "Added the verified former scrapyard location, foreclosure and cleanup-funding history, Town ownership and the limits of a radiological background sample. Kept separate from 4100 River Road.",
  "sources": [
    {
      "title": "February 9, 2017 Legislature minutes — Resolution 21, Comm. 2E-5, PDF pages 11–12: foreclosure and $20,000 grant",
      "publisher": "Erie County Legislature",
      "url": "https://www4.erie.gov/legislature/sites/www4.erie.gov.legislature/files/2022-11/meeting_3_from_2017_minutes.pdf#page=11"
    },
    {
      "title": "October 15, 2020 Economic Development Committee Report 14 — Comm. 18E-12, PDF page 3: additional cleanup and proposed transfer",
      "publisher": "Erie County Legislature",
      "url": "https://www4.erie.gov/legislature/sites/www4.erie.gov.legislature/files/2022-04/Economic%20Development%20Committee%20Report%20No.%2014%2C%202020.pdf#page=3"
    },
    {
      "title": "Tonawanda Opportunity Area Nomination Plan — Table 6, site profile 78 and March 2017 boundary survey (PDF pages 89, 295 and 401–403)",
      "publisher": "Town of Tonawanda / New York State Department of State",
      "url": "https://docs.dos.ny.gov/opd/boa/TonawandaBOA.pdf#page=295"
    },
    {
      "title": "January 28, 2025 radiological work plan for the separate 3821 River Road property — §§1.1–1.3, PDF pages 3–6: 4111 ownership and background sample",
      "publisher": "MJW Corporation, NYSDEC repository",
      "url": "https://extapps.dec.ny.gov/data/DecDocs/C915003/Work%20Plan.BCP.C915003.2025-01-28.RadiologicalWorkPlan_Final.pdf#page=3"
    },
    {
      "title": "March 10, 2026 Site 108 radiological work plan — §1.1, PDF page 4: separate 4111 property and scoping surveys",
      "publisher": "MJW Corporation, NYSDEC repository",
      "url": "https://extapps.dec.ny.gov/data/DecDocs/915055/Work%20Plan.HW.915055.2026-03-11.Site108_Radiological_WorkPlan-Final.pdf#page=4"
    },
    {
      "title": "County parcel GIS — 4111 River Road, SBL 64.08-1-5; Town ownership and mapped parcel checked December 23, 2026",
      "publisher": "Erie County Office of GIS",
      "url": "https://gis.erie.gov/server/rest/services/OGIS/Parcels/MapServer/0/query?where=SWIS%3D%27146489%27+AND+%28ADDNUM%3D4111+OR+ADDNUM%3D4100+OR+SBL%3D%2764.08-1-5%27%29&outFields=SWIS%2CPIN%2CSBL%2CADDRESS%2COWNER1%2COWNER2%2CASSESSACRE%2CCALCACRES%2CDEEDATE%2CBOOK%2CPAGE%2CACTIVE&returnGeometry=true&outSR=4326&f=geojson"
    }
  ],
  "story": {
    "lastReviewed": "December 23, 2026",
    "background": [
      "The former INS Scrapyard at 4111 River Road passed into Erie County ownership through foreclosure. Its later history connects delinquent taxes, a cleanup grant and a proposal for public reuse. The 2017 county minutes call it INS; the 2020 committee report uses INX for the same address.",
      "The Town’s opportunity-area plan identifies 4111 as parcel 64.08-1-5, about 29.23 mapped acres, east of River Road. Its table lists the 4100 River Road landfill separately. The March 2017 boundary survey and current county parcel geometry corroborate this distinction: records about 4100 are not evidence of waste or conditions at 4111."
    ],
    "timeline": [
      {
        "period": "November 16, 2016",
        "event": "Erie County completed foreclosure of the former INS Scrapyard, according to its February 2017 minutes."
      },
      {
        "period": "February 9, 2017",
        "event": "The Legislature authorized agreements for a $20,000 National Grid Brownfield Program grant awarded for remediation, demolition and cleanup, with the Industrial Land Development Corporation as the intended property recipient. This authorization does not establish how much was ultimately spent."
      },
      {
        "period": "October 15, 2020",
        "event": "A county committee report said cleanup had begun with the Town, DEC and National Grid, but more was needed. It authorized agreements to transfer the property to the Town at zero cost for a proposed composting facility."
      },
      {
        "period": "January 2025–March 2026",
        "event": "Radiological work plans for neighboring properties describe 4111 as Town-owned and separately identify work conducted there for ECIDA. The current county parcel GIS also lists the Town of Tonawanda as owner."
      }
    ],
    "documentedImpacts": [
      "The opportunity-area site profile reports two inactive/closed DEC spill records associated with poor housekeeping and abandoned drums. This is the plan’s historical summary; the underlying spill files and incident numbers were not independently verified for this addition. It does not establish current contamination or completion of a whole-property cleanup.",
      "The January 2025 MJW work plan for the separate Plastics property says an initial background soil sample came from 4111. The authors describe its radium-226, radium-228 and thorium-232 results as background-comparable. Its uranium-238 result was unusable because alpha spectroscopy was not requested; additional background samples were collected elsewhere. This limited sample is neither a site-wide clearance nor evidence of radioactive-waste disposal at 4111."
    ],
    "cleanupAndControls": [
      "The 2017 $20,000 figure is an awarded cleanup grant, not an environmental fine or a verified total cleanup cost. The 2020 report’s approximately $1.4 million concerns unpaid property taxes accumulated over multiple years, not a pollution penalty.",
      "The October 2020 report explicitly said additional environmental cleanup was needed, with the Town agreeing to continue work with DEC. Its SEQR negative declaration concerns the proposed real-estate transfer; it is not a cleanup certificate.",
      "No verified completion report, full contaminant inventory, removal quantities, disposal destinations or final reuse/operating record was established in this review. The dated 2020 need for more work is not presented as a fresh inspection of current conditions."
    ],
    "presentDay": [
      "County parcel data checked December 23, 2026 lists the Town of Tonawanda as owner of 4111 River Road, SBL 64.08-1-5. The March 2026 consultant plan independently describes Town ownership. The assessor listing is not a title abstract, and the 2020 authorization alone does not supply the completed deed date.",
      "A Town composting facility was a proposed reuse in the 2020 record. The reviewed documents do not establish that it opened. This atlas entry documents the former yard and its cleanup history without certifying present-day conditions or public access."
    ],
    "researchNotes": [
      "The address marker was checked inside the county’s 4111 parcel and against the March 2017 survey and opportunity-area map. It is a representative address point in the Town, not a sampling location, contaminated boundary or disposal cell. It is outside the separate historical 4100 parcel.",
      "DEC 915031 belongs to the separate 4100/INS Equipment landfill record. The Site 108 (915055) and Plastics (C915003) plans are cited for their specific discussion of 4111; neither identifier is assigned to this scrapyard. A standalone DEC cleanup-site number for 4111 was not confirmed.",
      "Further work should seek the 4111-specific scoping/sampling reports, grant closeout, cleanup completion documentation and disposal manifests. Neighboring-property findings must remain with their own properties."
    ]
  }
},
];
