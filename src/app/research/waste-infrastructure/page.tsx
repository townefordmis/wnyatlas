import { ExploreNext } from "@/components/explore-next";
import { socialMetadata } from "@/lib/social-metadata";
import { AccountabilityLinks } from "@/components/accountability-links";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { DatedEvidence } from "@/components/dated-evidence";
import { ResearchSectionNav } from "@/components/research-section-nav";
import { WasteInventoryTable } from "@/components/waste-inventory-table";
import { decemberSources as s } from "@/data/december-2026-sources";
import { transferInventory, decemberResearchQueue } from "@/data/waste-infrastructure";
import styles from "../burning-years/burning-years.module.css";

export const metadata: Metadata = {
  ...socialMetadata("Waste infrastructure and environmental research queue", "Erie and Niagara waste facilities, Goodyear decommissioning, Bird Island draft PFAS action levels and dated transfer records, reviewed December 14, 2026.", "/research/waste-infrastructure", "/social/research/waste-infrastructure"),
  title: "Waste infrastructure and environmental research queue",
  description: "Erie and Niagara waste facilities, Goodyear decommissioning, Bird Island draft PFAS action levels and dated transfer records, reviewed December 14, 2026.",
  alternates: { canonical: "/research/waste-infrastructure" },
};

export default function WasteInfrastructurePage() {
  return <main><SiteHeader /><AccountabilityLinks siteIds={[]} storyIds={["niacet-waste-destinations", "highland-false-statement", "tonawanda-coke-criminal"]} /><header className={styles.hero}>
    <p className="eyebrow">Erie and Niagara counties · December 14, 2026 review</p>
    <p><Link href="/accountability?topic=EPA+removal+records#records">Ten EPA removal histories →</Link> Follow buried pesticides at Niagara Highway Garage, Hazsorb’s two removals, waste shipments and the 21st Street response-cost settlement. All ten now have representative map locations linked to their evidence; Leslie Street uses an approximate historical street-address reference.</p>
    <h1>Waste infrastructure and the unfinished record</h1>
    <p>Facility operations, preliminary findings and demonstrated contamination answer different questions. This register keeps the evidence and its limits together.</p>
    <p><Link href="/research/burning-years#municipal-inventory">Historical municipal incinerators and ash destinations</Link> · <Link href="/research/lead#east-side-soil">East Side residential soil findings</Link></p>
    <p><Link href="/research/ub-reactor">UB’s separate historical reactor discharge investigation</Link> · <Link href="/research/aro-corporation">ARO Corporation: dated Class 4 record, DEC 915147</Link></p>
  </header>
  <ResearchSectionNav items={[{ href: "#goodyear", label: "Goodyear closure" }, { href: "#bird-island", label: "Bird Island leachate" }, { href: "#transfer-inventory", label: "Waste facilities" }, { href: "#evidence", label: "Evidence categories" }, { href: "#queue", label: "Research queue" }]} />
  <div className={styles.content}>
    <section id="goodyear" className={styles.section}>
      <p className="eyebrow">Documented company status, reported November 13, 2026</p>
      <h2>Goodyear: production ceased — decommissioning underway.</h2>
      <p>Goodyear told BTPM that manufacturing had ended at its Niagara Falls chemical plant. DEC said hazardous waste still required disposal and inspections would occur during and after shutdown. Substantial shutdown work was anticipated in the first quarter of 2027, with timing uncertain.</p>
      <p>Closure is not completed remediation. BTPM’s earlier investigation with Public Health Watch and Inside Climate News documented a known bladder carcinogen and deficient pollution controls. That emissions and occupational-exposure history remains relevant during decommissioning; shutdown alone does not establish that residual contamination has been resolved.</p>
      <p><a href={s.goodyear.url}>{s.goodyear.publisher}: {s.goodyear.title}</a></p>
      <p><a href="https://www.btpm.org/investigation-into-goodyear-tire-rubber-co-s-carcinogen-emissions">Original Goodyear emissions and worker-health investigation</a></p>
    </section>
    <section id="bird-island" className={styles.section}>
      <p className="eyebrow">Documented reporting · Quantities and compound-specific results under review</p>
      <h2>Bird Island: trace the leachate through treatment.</h2>
      <p>November 18 reporting describes continued landfill-leachate acceptance, including Seneca Meadows shipments, at Buffalo Sewer Authority’s Bird Island plant and discharge to the Niagara River. Reported PFAS concerns require matched influent and effluent data; incoming concentrations cannot be presented as final river concentrations.</p>
      <p>DEC’s current rulemaking page lists Parts 360 and 363 as proposed regulations pending after public comment closed. The proposal was noticed July 1, 2026; comments closed September 9. It would require treatment before delivery to wastewater facilities and proper disposal of concentrated residuals. As checked December 14, the reviewed official page does not list final adoption or an effective date for this proposal.</p>
      <p><a href={s.leachate.url}>{s.leachate.publisher}: {s.leachate.title}</a><br /><a href={s.rulemaking.url}>{s.rulemaking.publisher}: {s.rulemaking.title}</a><br /><a href={s.rules.url}>{s.rules.title}</a></p>
      <p><a href={s.leachateProposal.url}>{s.leachateProposal.publisher}: {s.leachateProposal.title}</a></p>
      <p>Pending records include matched influent and effluent samples, landfill-by-landfill shipment records, detection limits, treatment performance, residuals disposal and a signed final permit. The historical draft-permit effluent results below do not measure current conditions.</p>
      <DatedEvidence section="12" id="draft-pfas-action-levels" />
      <p><Link href="/research/ub-reactor">Read the separate UB reactor sewer investigation</Link>. These records do not demonstrate a Modern Landfill-to-Bird Island connection.</p>
    </section>
    <section id="regional-assessment" className={styles.section}>
      <h2>Residential removals and Witmer Road: dated agency milestones</h2>
      <p>DEC’s November 20 update says cleanup had begun at two Town of Niagara residential properties and the Witmer Road supplemental assessment had begun, weather dependent. It gives 42 EPA referrals across the regional assessment. The earlier 41-referral figure is a dated regional total, not a count of confirmed contaminated Town of Niagara homes. A specific 2027 sampling schedule remains unverified.</p>
      <p><a href={s.necra.url}>{s.necra.publisher}: {s.necra.title}</a> · <Link href="/sites/niagara-erie-radiological-assessment">Regional Atlas record</Link> · <Link href="/sites/witmer-road-drive-in">Witmer Road Drive-In record</Link></p>
      <p>EPA’s December 1, 2026 snapshot also reports 42 referrals and dates the start of cleanup at two homes to the week of November 9. Referrals do not mean every property required excavation. <a href="https://response.epa.gov/site/site_profile.aspx?site_id=17492">EPA Western New York RAD Removal, checked December 14</a>.</p>
    </section>
    <section id="transfer-inventory" className={styles.section}>
      <h2>Transfer facilities and energy recovery</h2>
      <p>These entries identify records and research leads, not contaminated properties. A dated annual report or business address does not confirm current authorization, ownership or accepted wastes. Unverified supplied addresses are labeled and remain outside the map.</p>
      <WasteInventoryTable records={transferInventory} caption="Waste-management infrastructure — current status and ownership checks remain explicit" />
    </section>
    <DatedEvidence section="13" id="modern-landfill" />
    <DatedEvidence section="14" id="east-side-chaffee-2023" />
    <p><a href="https://dec.ny.gov/sites/default/files/2024-03/listregts.pdf#page=161">DEC’s register dated December 8, 2025, PDF pp. 161–162</a> corroborates the separately listed Collins and Elma town facilities. Its dates are a registry snapshot, not confirmation that every condition remains unchanged.</p>
    <p>The 2023 transfer relationship identifies an origin and a destination only. Exact facility footprints remain under review; no truck route or later-year shipment is inferred.</p>
    <section id="evidence" className={styles.section}>
      <h2>Keep infrastructure and environmental evidence separate.</h2>
      <dl className="research-definitions"><dt>Documented</dt><dd>Supported by government records, investigations or credible reporting; the specific claim and date matter.</dd><dt>Preliminary</dt><dd>Initial agency findings awaiting final results.</dd><dt>Research lead</dt><dd>Additional documentation required before confirmation.</dd><dt>Historical infrastructure</dt><dd>Documented former operations without established contamination from that listing.</dd></dl>
      <p>The historical inventory separates municipal incinerators, ash destinations and park incinerators; this register separates transfer facilities and waste-to-energy. Existing Atlas records retain their contamination or active-investigation evidence. No new map marker is created where exact locations are unresolved, and no disposal relationship is inferred from proximity.</p>
    </section>
    <section id="queue" className={styles.section}>
      <h2>Research queue</h2>
      <p>Priorities incorporate the December 14 follow-up. A located draft, historical registration or proposed work plan resolves only the claim it actually documents.</p>
      {decemberResearchQueue.map(item => <article key={item.subject} className={styles.record}><p className="eyebrow">Priority {item.priority} · Research lead</p><h3>{item.subject}</h3><p>{item.task}</p>{item.subject === "Niagara County school water" && <p><a href={s.schools.url}>{s.schools.publisher}: {s.schools.title}</a></p>}</article>)}
    </section>
  </div><ExploreNext path="/research/waste-infrastructure"/></main>;
}
