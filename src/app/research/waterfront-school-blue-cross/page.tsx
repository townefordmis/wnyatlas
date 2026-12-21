import { ExploreNext } from "@/components/explore-next";
import { socialMetadata } from "@/lib/social-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { ResearchSectionNav } from "@/components/research-section-nav";
import styles from "../burning-years/burning-years.module.css";

const review = "https://extapps.dec.ny.gov/data/DecDocs/C915203/Report.BCP.C915203.2012-07-01.PRR.pdf";
const schoolPlan = "https://extapps.dec.ny.gov/data/DecDocs/915167/Report.HW.915167.2006-09-14.R_Site_Mgmt_Plan-4th%20St.pdf";
const soilPlan = "https://extapps.dec.ny.gov/data/DecDocs/915167/Report.HW.915167.2006-08-29.SoilManagementPlan.pdf";

export const metadata: Metadata = {
  ...socialMetadata("Waterfront Elementary and the former Blue Cross property", "Four distinct cleanup IDs, the HealthNow office redevelopment, historical school sampling and utility-protection excavation limits in downtown Buffalo.", "/research/waterfront-school-blue-cross", "/social/research/waterfront-school-blue-cross"),
  title: "Waterfront Elementary and the former Blue Cross property",
  description: "Four distinct cleanup IDs, the HealthNow office redevelopment, historical school sampling and utility-protection excavation limits in downtown Buffalo.",
  alternates: { canonical: "/research/waterfront-school-blue-cross" },
};

export default function WaterfrontPropertyHistoryPage() {
  return <main><SiteHeader /><header className={styles.hero}>
    <p className="eyebrow">Downtown Buffalo · Historical records reviewed December 14, 2026</p>
    <h1>Waterfront Elementary and the former Blue Cross property</h1>
    <p>Waterfront Elementary at 95 Fourth Street borders the north side of the former HealthNow / Blue Cross Blue Shield office property at 257 West Genesee Street. The July 2012 periodic review identifies three adjoining office-development parcels. The neighboring Fourth Street cleanup has its own regulatory identity.</p>
    <p>Earlier records use 249 West Genesee for the gas-works parcels. The office complex is discussed here by its historical name; Highmark moved its headquarters in 2024.</p>
    <p><Link href="/sites/west-genesee-former-mgp">Existing industrial site account and map</Link> · <Link href="/research/schools-industrial-sites#waterfront">Waterfront School investigation history</Link> · <Link href="/research/former-waterways">Buried canals and Commercial Slip history</Link></p>
  </header>
  <ResearchSectionNav items={[{ href: "#parcels", label: "Four cleanup IDs" }, { href: "#office-remedy", label: "Office redevelopment" }, { href: "#school-findings", label: "School findings" }, { href: "#limits", label: "What remains uncertain" }]} />
  <article className={styles.content}>
    <section id="parcels" className={styles.section}>
      <h2>One office redevelopment, three parcels—and a separate school-adjoining site</h2>
      <div className={styles.tableWrap}><table><caption>Parcel identities in the July 2012 review and August 2001 Fourth Street decision</caption><thead><tr><th scope="col">DEC ID</th><th scope="col">Property</th><th scope="col">Historical use and scope</th></tr></thead><tbody>
        <tr><th scope="row">C915194</th><td>Former Buffalo Service Center</td><td>About 4.9 acres in the 2012 review; part of the former Buffalo Gas Light manufactured-gas works.</td></tr>
        <tr><th scope="row">C915195</th><td>BURA West</td><td>About 1.7 acres in that review; adjoining gas-works parcel remediated with C915194.</td></tr>
        <tr><th scope="row">C915203</th><td>4 New Seventh Street</td><td>About 1.7 acres in that review; former coal storage, gasoline stations and other commercial/industrial uses.</td></tr>
        <tr><th scope="row">915167</th><td>Fourth Street manufactured-gas site</td><td>A separate five-acre site in the 2001 decision. Part of the school parking lot occupied the site; the school building lay along its southern boundary.</td></tr>
      </tbody></table></div>
      <p>A combined review of the office properties does not merge their cleanup IDs. The nearby C915194A off-site record also retains its separate identity.</p>
      <p><a href={`${review}#page=5`}>2012 review, background and site overview, PDF pp. 5–7 and Figure 2</a> · <a href={`${schoolPlan}#page=44`}>2001 Fourth Street decision reproduced in the management plan, PDF p. 44</a>.</p>
    </section>
    <section id="office-remedy" className={styles.section}>
      <h2>What the office redevelopment removed</h2>
      <p>Buffalo Gas Light manufactured gas on the Service Center and BURA West properties from about 1848 to 1948. Investigations identified petroleum-related organics, PAHs and cyanide. The July 2012 review reports approximately 153,000 tons of contaminated soil and fill removed from those two parcels during remedial work spanning June 2005–September 2006, with completion certificates issued in November 2006.</p>
      <p>The separate 4 New Seventh Street parcel had petroleum-storage and distribution impacts. Its reported excavation began in May 2006 and removed about 6,600 tons; its certificate followed in December 2006. The sum of the rounded reported quantities is about 159,600 tons for the office redevelopment. It excludes the separate Fourth Street/school cleanup.</p>
      <p>The report describes separate site management plans covering groundwater monitoring, soil handling and environmental easements. A completed excavation and an occupied office building do not establish unrestricted use or current compliance with every control.</p>
      <p><a href={`${review}#page=6`}>July 2012 review, sections 2–3, PDF pp. 6–8</a>.</p>
      <aside className={styles.note}><strong>The earlier fact sheet describes an earlier reporting stage.</strong><p>DEC’s August 2006 fact sheet reports approximately 152,800 tons and a July 28, 2005–February 21, 2006 cleanup interval for the two gas-works parcels. The later review rounds the quantity and describes a broader work period. Keep those source dates and scopes visible rather than replacing one figure with another or adding them together.</p><p><a href="https://extapps.dec.ny.gov/data/DecDocs/C915194/Fact%20Sheet.BCP.C915194.2006-08-01.NFG-BSC.pdf#page=2">August 2006 fact sheet, PDF p. 2</a>.</p></aside>
    </section>
    <section id="school-findings" className={styles.section}>
      <h2>What the school investigation established at the time</h2>
      <p>The August 2001 decision for Fourth Street, site 915167, recounts NYSDOH’s 1996 sampling of school basement air and sump water. One sump contained very low concentrations of VOCs associated with site contaminants. The sampled air did not document an adverse effect from that site at that time. This is a dated finding, not a statement about current indoor air or the source of every nearby contaminant.</p>
      <p><a href={`${schoolPlan}#page=49`}>Fourth Street decision, “Indoor School Water/Air,” PDF p. 49</a>.</p>
      <p>The existing school account describes the soil gas survey, 29 exploratory test pits, localized cyanide-removal recommendation and contractor’s foundation-support work. <Link href="/research/schools-industrial-sites#waterfront">Read that school-specific investigation history</Link>.</p>
      <p>The August 2006 Fourth Street soil management plan documents soil retained to protect the Swan trunk sewer and other utilities. Its excavation limits and contractor’s as-built drawings matter when identifying where material remained; the surrounding office parcels’ removal totals cannot substitute for those boundaries.</p>
      <p><a href={soilPlan}>Fourth Street soil management plan, site conditions and Appendix F as-built drawings</a>.</p>
    </section>
    <section id="limits" className={styles.section}>
      <h2>Keep the waterfront records attached to their actual properties</h2>
      <p>The school, the office development, <Link href="/research/canalside">Canalside’s Great Lawn and Central Wharf, Commercial Slip, North Aud Block and Heritage Point</Link> have different footprints and records. These documents do not establish a connection from the school or office parcels to CSO 017.</p>
      <p>Current conditions require later validated sampling, inspection and site-management records. Parcel boundaries, school sampling locations and utility-protection excavation limits should be checked on the original drawings before publishing more detailed map geometry.</p>
    </section>
  </article><ExploreNext path="/research/waterfront-school-blue-cross"/></main>;
}
