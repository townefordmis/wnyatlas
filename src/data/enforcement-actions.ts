export type EnforcementAction = {
  rank: number;
  name: string;
  place: string;
  year: number;
  amount: string;
  numericAmount: number;
  type: string;
  note: string;
  proceeding: string;
  result: string;
  source: { title: string; url: string; publisher: string };
  additionalSources?: { title: string; url: string; publisher: string }[];
  relatedSiteId?: string;
};

const financialRecords: EnforcementAction[] = [
  {
    "rank": 0,
    "name": "Tonawanda Coke oil-spill prevention settlement",
    "place": "Town of Tonawanda · Erie County",
    "year": 1999,
    "amount": "$40,000",
    "numericAmount": 40000,
    "type": "Civil penalty — spill-prevention settlement",
    "note": "EPA announced a $40,000 Clean Water Act penalty for inadequate oil-spill-prevention safeguards at 3875 River Road, separate from later criminal and air-pollution cases.",
    "proceeding": "EPA issued an April 1998 complaint after finding protective measures described in the spill-prevention plan were not implemented or did not function properly, and other required safeguards were absent.",
    "result": "EPA’s January 21, 1999 announcement says the company amended its plan and a September 1998 inspection confirmed implementation. This is not a finding of a quantified spill reaching the river or an independently audited penalty-payment receipt.",
    "source": {
      "title": "Tonawanda Coke Settles with EPA; New Oil Spill Prevention Plan Now in Place, Company Fined — January 21, 1999",
      "publisher": "U.S. EPA",
      "url": "https://www.epa.gov/archive/epapages/newsroom_archive/newsreleases/253a787d558d46c085257244006e9088.html"
    },
    "relatedSiteId": "tonawanda-coke"
  },
  {
    rank: 0, name: "21st Street asbestos response costs", place: "Niagara Falls · Niagara County", year: 2021,
    amount: "$38,971", numericAmount: 38_971, type: "Response-cost settlement",
    note: "National Fuel reports an agreement to reimburse EPA response costs, not a penalty. Its cost schedule repeats the same amount; it is counted once.",
    proceeding: "The company's regulatory filing says Distribution and EPA entered a January 12, 2021 agreement concerning asbestos in soil at a Niagara Falls jobsite.",
    result: "National Fuel reports remediation, closure and a release of future liability. Executed terms and an independently verified payment date remain unavailable.",
    source: { title: "SIR panel exhibits, item 10 and SIR-2 schedule", publisher: "National Fuel / NYS Department of Public Service", url: "https://documents.dps.ny.gov/public/Common/ViewDoc.aspx?DocRefId=%7BB088878B-0000-CA46-8FED-1618553DF15E%7D&DocTitle=SIR+Panel+Exhibits#page=18" },
  },
  {
    rank: 1,
    name: "Love Canal cost recovery",
    place: "Niagara Falls · Niagara County",
    year: 1995,
    amount: "$129 million including interest",
    numericAmount: 129_000_000,
    type: "Cleanup-cost recovery",
    note: "Occidental agreed to reimburse federal response costs. This was a cost-recovery settlement, not a civil fine.",
    proceeding: "The federal government sued after emergency response, relocation, containment, and cleanup spending beginning in the late 1970s. The 1995 agreement resolved outstanding EPA and FEMA cost claims after years of litigation.",
    result: "The announced $129 million comprised $101 million in cleanup costs and $28 million in interest. Long-term operation and monitoring of the Love Canal remedy continued separately.",
    source: {
      title: "Love Canal Five-Year Review",
      url: "https://semspub.epa.gov/work/02/139757.pdf",
      publisher: "U.S. EPA",
    },
    additionalSources: [{ title: "Occidental to Pay $129 Million in Love Canal Settlement", url: "https://www.justice.gov/archive/opa/pr/Pre_96/December95/638.txt.html", publisher: "U.S. Department of Justice" }],
    relatedSiteId: "love-canal",
  },
  {
    rank: 2,
    name: "Tonawanda Coke criminal sentence",
    place: "Town of Tonawanda · Erie County",
    year: 2014,
    amount: "$12.5 million",
    numericAmount: 12_500_000,
    type: "Criminal penalty",
    note: "Federal sentence following convictions under the Clean Air Act and Resource Conservation and Recovery Act; separate from $12.2 million in community-service payments.",
    proceeding: "A federal jury convicted the company in 2013 on 11 Clean Air Act counts and three hazardous-waste counts. The environmental manager was also convicted, including for obstruction of justice.",
    result: "The 2014 sentence imposed a $12.5 million fine, $12.2 million in community service, and five years of corporate probation; the manager received incarceration, a fine, and community service.",
    source: {
      title: "Tonawanda Coke and Manager Sentenced",
      url: "https://www.justice.gov/archives/opa/pr/tonawanda-coke-and-manager-sentenced-violating-clean-air-act-and-resource-conservation-and",
      publisher: "U.S. Department of Justice",
    },
    additionalSources: [{ title: "Prosecution of Federal Pollution Crimes — Tonawanda Coke", url: "https://www.justice.gov/enrd/environmental-crime-victim-assistance/prosecution-federal-pollution-crimes", publisher: "U.S. Department of Justice" }],
    relatedSiteId: "tonawanda-coke",
  },
  {
    rank: 3,
    name: "102nd Street Landfill settlement",
    place: "Niagara Falls · Niagara County",
    year: 1999,
    amount: "$7.1 million",
    numericAmount: 7_100_000,
    type: "Cost recovery & damages",
    note: "Combined federal and state cleanup reimbursements and natural-resource damages; the agreement also required wetlands restoration.",
    proceeding: "The agreement resolved the last of four federal Superfund cases involving Love Canal-area waste sites and addressed liability at the 102nd Street Landfill.",
    result: "The announced terms called for $6 million in federal reimbursement, $610,000 in state reimbursement, $500,000 in natural-resource damages and two wetland projects. These terms are not a payment-receipt audit.",
    source: {
      title: "Occidental Chemical and Olin to Pay $7.1 Million",
      url: "https://www.justice.gov/archive/opa/pr/1999/July/312enr.htm",
      publisher: "U.S. Department of Justice",
    },
    relatedSiteId: "hooker-102nd-street-landfill",
  },
  {
    rank: 4,
    name: "Buffalo River natural-resource settlement",
    place: "Buffalo · Erie County",
    year: 2021,
    amount: "$6.25 million",
    numericAmount: 6_250_000,
    type: "Announced restoration package",
    note: "The November 2021 announcement proposed a package valued at about $6.25 million: $4.25 million for restoration and about $2 million in conserved land value.",
    proceeding: "Federal, state, and Tuscarora Nation natural-resource trustees negotiated the settlement under Superfund for injuries to river resources associated with historical industrial contamination.",
    result: "The announced proposal combined restoration funding and conservation of more than 70 acres. Its $6.25 million value is not a cash fine; the announcement alone does not verify final entry, payment or completion.",
    source: {
      title: "Buffalo River NRDAR",
      url: "https://www.fws.gov/media/buffalo-river-nrdar",
      publisher: "U.S. Fish & Wildlife Service",
    },
    additionalSources: [{ title: "Honeywell and Others to Fund Buffalo River Restoration", url: "https://www.justice.gov/archives/opa/pr/honeywell-and-others-fund-restoration-natural-resources-and-conserve-natural-habitat-along", publisher: "U.S. Department of Justice" }],
    relatedSiteId: "buffalo-river",
  },
  {
    rank: 5,
    name: "Tonawanda Coke civil settlement",
    place: "Town of Tonawanda · Erie County",
    year: 2015,
    amount: "$2.75 million",
    numericAmount: 2_750_000,
    type: "Civil penalties",
    note: "Federal and New York civil penalties within a broader $12 million settlement that also funded controls and environmental projects.",
    proceeding: "The civil case addressed air-pollution-control requirements and hazardous-waste management at the operating coke plant, separate from the earlier criminal prosecution.",
    result: "The settlement combined federal and state penalties with facility improvements and environmental projects; later shutdown and property cleanup are separate chapters in the site record.",
    source: {
      title: "Tonawanda Coke to Pay $12 Million",
      url: "https://www.justice.gov/usao-wdny/pr/tonawanda-coke-pay-12-million-civil-penalties-facility-improvements-and-environmental",
      publisher: "U.S. Department of Justice",
    },
    relatedSiteId: "tonawanda-coke",
  },
  {
    rank: 6,
    name: "Battaglia Demolition",
    place: "Buffalo · Erie County",
    year: 2022,
    amount: "Up to $1.05 million",
    numericAmount: 1_050_000,
    type: "Contingent civil penalty",
    note: "The court-ordered agreement set a minimum $50,000 payment and liability up to $1.05 million depending on compliance.",
    proceeding: "New York's action followed odor, dust, noise, and debris-handling complaints and earlier state and court orders involving the South Buffalo facility.",
    result: "The agreement permanently shut the facility, required site cleanup, and tied the final payable penalty to compliance with the ordered work.",
    source: {
      title: "State Shuts Down Battaglia Demolition",
      url: "https://dec.ny.gov/news/press-releases/2022/8/dec-commissioner-seggos-and-attorney-general-james-shut-down-lawless-south-buffalo-demolition-debris-processing-facility",
      publisher: "NYSDEC",
    },
  },
  {
    rank: 7,
    name: "Allied Waste Niagara Falls Landfill",
    place: "Niagara Falls · Niagara County",
    year: 2024,
    amount: "$671,000",
    numericAmount: 671_000,
    type: "Proposed civil penalty",
    note: "EPA’s January 2024 announcement described a proposed settlement addressing landfill-gas controls. Final entry and payment are not established by that announcement.",
    proceeding: "EPA alleged failures involving landfill-gas collection and control requirements under the Clean Air Act at the Niagara Falls landfill.",
    result: "The proposed decree called for $671,000 and gas-control work. The announcement was subject to comment and final court approval; this record does not certify payment or decree termination.",
    source: {
      title: "Allied Waste Resolves Clean Air Act Violations",
      url: "https://www.epa.gov/newsreleases/allied-waste-resolves-clean-air-act-violations-its-niagara-falls-landfill",
      publisher: "U.S. EPA",
    },
  },
  {
    rank: 8,
    name: "Great Lakes Cheese / Ischua Creek",
    place: "Franklinville · Cattaraugus County",
    year: 2025,
    amount: "$475,000",
    numericAmount: 475_000,
    type: "Penalty & benefit project",
    note: "DEC reported $250,000 paid, $75,000 suspended pending compliance, and a $150,000 environmental-benefit project after a discharge and wildlife die-off.",
    proceeding: "DEC's 2025 order followed a wastewater discharge to Ischua Creek and a documented fish and wildlife mortality event.",
    result: "The order combined payable and suspended penalties, corrective actions, and a local environmental-benefit project. It is not presented as a site-wide cleanup settlement.",
    source: {
      title: "DEC Orders Great Lakes Cheese to Pay $475,000",
      url: "https://dec.ny.gov/news/press-releases/2025/10/dec-orders-great-lakes-cheese-to-pay-475000-in-penalties-and-take-corrective-actions-related-to-ischua-creek-discharge",
      publisher: "NYSDEC",
    },
  },
  {
    rank: 9,
    name: "Cascades Containerboard",
    place: "Niagara Falls · Niagara County",
    year: 2021,
    amount: "$375,000",
    numericAmount: 375_000,
    type: "Civil penalty",
    note: "State enforcement addressed persistent odors plus air- and water-quality violations at the Packard Road facility.",
    proceeding: "DEC's action followed repeated odor complaints and documented air- and water-permit violations at the containerboard plant.",
    result: "The consent order required a civil penalty and operational and pollution-control improvements, with deadlines and continued agency oversight.",
    source: {
      title: "DEC Enforcement Action Against Cascades",
      url: "https://dec.ny.gov/news/press-releases/2021/9/dec-announces-enforcement-action-against-cascades-containerboard-packaging-inc-to-correct-persistent-odors-and-air-pollution-violations",
      publisher: "NYSDEC",
    },
  },
  {
    rank: 10,
    name: "Buffalo Municipal Housing Authority",
    place: "Buffalo · Erie County",
    year: 2023,
    amount: "$252,000",
    numericAmount: 252_000,
    type: "Waived penalty",
    note: "EPA assessed the amount for lead-paint rule violations, then waived it after the housing authority completed required corrective actions.",
    proceeding: "EPA alleged failures under federal lead-disclosure and renovation rules at Buffalo public-housing properties and entered a 2023 administrative settlement.",
    result: "EPA later reported that BMHA completed the required plans, reporting, staff certification, and compliance work, allowing the $252,000 remittable penalty to be waived.",
    source: {
      title: "EPA Enforcement Helps Protect Children from Lead Paint Hazards",
      url: "https://www.epa.gov/newsreleases/epa-enforcement-helps-protect-children-new-york-lead-paint-hazards",
      publisher: "U.S. EPA",
    },
    additionalSources: [{ title: "EPA Settlement Protects BMHA Residents from Lead Paint", url: "https://www.epa.gov/newsreleases/epa-settlement-protects-buffalo-municipal-housing-authority-residents-lead-paint", publisher: "U.S. EPA" }],
  },
  {
    rank: 0, name: "DuPont Yerkes air settlement", place: "Town of Tonawanda · Erie County", year: 2014,
    amount: "$440,000", numericAmount: 440_000, type: "Court-approved civil penalty",
    note: "EPA reported federal court approval of the air and community-right-to-know settlement in July 2014.",
    proceeding: "EPA alleged deficient pollution-control monitoring and underreported emissions at the Yerkes plant.",
    result: "The approved agreement required a $440,000 penalty, emissions testing and monitoring improvements. EPA reported corrected reporting deficiencies; payment receipt is not independently verified here.",
    source: { title: "EPA Air Pollution Settlement with DuPont Approved by Federal Court", publisher: "U.S. EPA", url: "https://www.epa.gov/archive/epapages/newsroom_archive/newsreleases/ddb046c309cbd02085257d1d00535bd5.html" },
    relatedSiteId: "dupont-yerkes",
  },
];


export const enforcementActions: EnforcementAction[] = [...financialRecords]
  .sort((a, b) => b.numericAmount - a.numericAmount)
  .map((action, index) => ({ ...action, rank: index + 1 }));
