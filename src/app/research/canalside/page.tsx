import { ExploreNext } from "@/components/explore-next";
import { socialMetadata } from "@/lib/social-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { ResearchSectionNav } from "@/components/research-section-nav";
import styles from "../burning-years/burning-years.module.css";

export const metadata: Metadata = {
  ...socialMetadata("Canalside: cleanup parcels, the Great Lawn and Commercial Slip", "Separate Aud Block cleanup records, waterfront construction history and dated CSO 017 modeling. Soil findings remain attached to their sampled properties.", "/research/canalside", "/social/research/canalside"),
  title: "Canalside: cleanup parcels, the Great Lawn and Commercial Slip",
  description: "Separate Aud Block cleanup records, waterfront construction history and dated CSO 017 modeling. Soil findings remain attached to their sampled properties.",
  alternates: { canonical: "/research/canalside" },
};

export default function CanalsideResearchPage() {
  return <main><SiteHeader /><header className={styles.hero}>
    <p className="eyebrow">Buffalo waterfront · Reviewed December 14, 2026</p>
    <h1>Canalside: separate places, separate environmental records</h1>
    <p>The Aud Block cleanup parcels, Great Lawn, Commercial Slip and Central Wharf have different histories and footprints. A soil result or cleanup certificate from one cannot characterize the others.</p>
    <p><Link href="/?map=canalside#map">Map the cleanup boundaries and CSO 017</Link> · <Link href="/research/former-waterways">Buried canal history</Link> · <Link href="/research/waterfront-school-blue-cross">Separate Waterfront School and West Genesee history</Link></p>
  </header>
  <ResearchSectionNav items={[{ href: "#aud-block", label: "Aud Block cleanups" }, { href: "#mapped-evidence", label: "Mapped boundaries" }, { href: "#waste-destinations", label: "Waste destinations" }, { href: "#great-lawn", label: "Great Lawn" }, { href: "#commercial-slip", label: "Commercial Slip" }, { href: "#central-wharf", label: "Central Wharf" }, { href: "#records", label: "Remaining records" }]} />
  <article className={styles.content}>
    <section id="aud-block" className={styles.section}>
      <h2>Two Aud Block cleanups with different outcomes</h2>
      <div className={styles.tableWrap}><table><caption>Regulatory identities and dated status</caption><thead><tr><th scope="col">Record</th><th scope="col">Property</th><th scope="col">Verified status</th></tr></thead><tbody>
        <tr><th scope="row"><Link href="/sites/canalside-north-aud-block">North Aud Block · C915406</Link></th><td>1.870 acres in the December 2025 decision; 130 Main Street there, 120 Main Street in the November 2026 plan</td><td>November 2026 draft reports excavation progress and proposes a dual-track remedy. Certified completion remains unverified.</td></tr>
        <tr><th scope="row"><Link href="/sites/canalside-heritage-point">Heritage Point · C915347</Link></th><td>Historically named 130 Main Street; December 2022 certificate lists 106 Main Street and 0.491 acres</td><td>DEC certified unrestricted use following the 2022 cleanup. The certificate applies to its surveyed property.</td></tr>
      </tbody></table></div>
      <p>North Aud’s December 2025 decision reports a historical surface lead maximum of 342 ppm among ten samples collected at 0–2 inches. Three exceeded the 63 ppm unrestricted-use objective. The separate subsurface investigation, reaching depths up to 18 feet, had twenty of thirty-six samples above that objective and a maximum of 11,400 ppm. The subsurface maximum is not a Great Lawn topsoil result or a measurement of current exposure.</p>
      <p>A newer November 2, 2026 draft reports approximately 80% excavated to unrestricted soil objectives and proposes restricted-residential areas around utilities and structural constraints. This is Roux’s dated progress account and proposal, not a final DEC approval or completion certificate. <Link href="/sites/canalside-north-aud-block">Read the North Aud account and primary sources</Link>.</p>
      <p>At Heritage Point, DEC reports 24,290 tons removed between February and August 2022 and 74 bottom/sidewall confirmation samples. DEC selected no further action after the unrestricted-use cleanup. Perimeter-sidewall findings and the certificate boundary still matter when interpreting neighboring fill. <Link href="/sites/canalside-heritage-point">Read the Heritage Point account and certificate</Link>.</p>
    </section>
    <section id="mapped-evidence" className={styles.section}>
      <h2>Agency boundaries and the mapped CSO 017 outlet</h2>
      <p><Link href="/?map=canalside#map">Open the Canalside map view</Link>. Orange outlines identify North Aud Block C915406; blue outlines identify Heritage Point C915347. The purple sewer point is CSO 017. The boundary and sewer layers can be switched independently.</p>
      <p>The outlines load directly from DEC’s remediation-boundary service. They were matched to the decision’s North Aud site plan and Heritage Point’s certificate survey, rather than a street-address geocode. They identify brownfield program properties, not contaminant plumes, completed excavation limits or the whole park.</p>
      <p>Agency GIS remains a mapping aid: its calculated areas are approximately 1.91 acres for North Aud and 0.493 acres for Heritage Point, compared with the documents’ 1.870 and certified 0.491 acres. Those differences are retained rather than treating the GIS vertices as a replacement legal survey. DEC warns that its boundaries have differing accuracy and have not been field-verified.</p>
      <p>BSA’s capital-project outfall layer identifies 017 at Naval Park Cove, with the description “Outlet in Buffalo River from Hamburg Canal Drain.” Its mapped point is approximately 42.876876° N, 78.879624° W and is labeled manually digitized. BSA’s separate public-notification layer places it within about one meter; both corroborate the outlet location. Neither shows a current discharge or a surveyed pipe alignment.</p>
      <p><a href="https://services6.arcgis.com/DZHaqZm9cxOD4CWM/ArcGIS/rest/services/Remediation_Sites_Group_new/FeatureServer/2">DEC boundary layer</a> · <a href="https://dec.ny.gov/environmental-protection/site-cleanup/database-search/remediation-site-boundaries-downloadable-gis-files">DEC accuracy and use documentation</a> · <a href="https://maps.buffalosewer.org/server/rest/services/BSA_Website/CapitalProjectsLandingPage/MapServer/1">BSA outfall layer</a> · <a href="https://maps.buffalosewer.org/server/rest/services/BSA_Website/CSOPublicNotification_Reader/FeatureServer/0">BSA notification-location cross-check</a>.</p>
    </section>
    <section id="waste-destinations" className={styles.section}>
      <h2>Where the excavated material went</h2>
      <div className={styles.tableWrap}><table><caption>Heritage Point’s December 2022 final engineering report, Table 4-2</caption><thead><tr><th scope="col">Receiver</th><th scope="col">Reported tons</th><th scope="col">Reported waste classification</th></tr></thead><tbody>
        <tr><th scope="row">Waste Management landfill, Chaffee, NY</th><td>12,688.50</td><td>Nonhazardous contaminated soil / historic fill</td></tr>
        <tr><th scope="row">Modern Landfill, Model City, NY</th><td>11,601.35</td><td>Nonhazardous contaminated soil / historic fill</td></tr>
        <tr><th scope="row">Total</th><td>24,289.85</td><td>Basis for the rounded 24,290-ton cleanup total</td></tr>
      </tbody></table></div>
      <p>“Nonhazardous” describes waste classification for disposal; it does not mean the soil met unrestricted-use cleanup objectives. Heritage Point removed material to meet those on-site objectives. The final report classifies both landfill streams as nonhazardous, identifies waste-characterization and acceptance records, and reports actual disposal totals rather than merely proposed destinations.</p>
      <p>The report also discusses two earlier lead-leaching results and further sampling before acceptance of particular excavation grids. Approval alone is not a weight ticket, and these records should not be generalized to every waste a landfill may accept. Its disposal section identifies Modern in Model City, correcting a different paragraph’s “Tonawanda” description.</p>
      <p>North Aud’s November 2026 draft identifies soil/fill already excavated and disposed of at Allied Waste Niagara Falls Landfill. It does not give a reconciled final site-wide tonnage. That destination is separate from Heritage Point’s two receivers.</p>
      <p><a href="https://extapps.dec.ny.gov/data/DecDocs/C915347/Report.BCP.C915347.2022-12-22.FER.pdf#page=21">Heritage Point final engineering report, PDF pp. 21–23</a> · <a href="https://extapps.dec.ny.gov/data/DecDocs/C915406/Work%20Plan.BCP.C915406.2026-11-02.draft_Dual-Track_Excavation_Work_Plan.pdf#page=1">North Aud November 2026 draft, PDF p. 1</a>.</p>
    </section>
    <section id="great-lawn" className={styles.section}>
      <h2>Great Lawn: construction history and the missing soil records</h2>
      <p>The original waterfront project opened in 2008. State plans describe a nearly six-acre harbor area bounded by Marine Drive, Main Street, the Buffalo River and Commercial Slip, separate from the Aud Block redevelopment parcels. The Longshed opened in 2020 and the carousel in 2021, framing the Great Lawn.</p>
      <p>An archived 2006 environmental-review transcription, hosted by a third party, reports use of a DEC-approved soils management plan during waterfront work. That statement does not supply the lawn’s topsoil chemistry, cover thickness, imported-soil origin or the actual sampling map. The original approved plan and construction records remain needed. No North Aud lead concentration is assigned to this lawn.</p>
      <p><a href="https://esd.ny.gov/canalside-completed-development-projects">ESD completed-project history</a> · <a href="https://esd.ny.gov/sites/default/files/Canalside-Land-Use-Improvement-Project-Attachment-A-MGPP-Adopted-012022.pdf#page=11">January 2022 project plan, PDF p. 11</a> · <a href="https://paperzz.com/doc/8084480/attachment-b---erie-canal-harbor-development-corporation">Archived environmental review, third-party transcription, sections 3.7–3.8</a>.</p>
    </section>
    <section id="commercial-slip" className={styles.section}>
      <h2>Commercial Slip: a restored canal and a wet-weather sewer outlet</h2>
      <p>Commercial Slip connected the Erie Canal to the Buffalo River. After filling and later parking use, archaeological excavation exposed roughly eighty feet of the eastern wall in May 1999, described in a federal court account as rebuilt in the 1880s. The waterfront project reconstructed a navigable portion of the slip.</p>
      <p>The Buffalo Harbor planning study identifies combined sewer outfall 017 at Commercial Slip. BSA calls it Hamburg Drain–Main Street and lists the Buffalo River as receiving water. It is a documented wet-weather pathway for combined sewage and stormwater, not proof of a discharge on any particular visit.</p>
      <p>The 2014 long-term control plan ranked 017 third by predicted annual overflow volume, at 10.3% of citywide CSO volume in a model using 1986 typical-year weather. This is neither a current measured share nor the percentage of slip water that is sewage.</p>
      <p><a href="https://law.justia.com/cases/federal/district-courts/FSupp2/129/551/2471425/">2000 court account, Stage III excavation</a> · <a href="https://docs.dos.ny.gov/opd/boa/BuffaloHarborBOA.pdf#page=47">Harbor study, PDF p. 47</a> · <a href="https://buffalosewer.org/app/uploads/2024/01/CSO-PNP-Rev-1-10-24.pdf#page=7">BSA notification plan</a> · <a href="https://buffalosewer.org/app/uploads/2022/04/BSA-LTCP-Volume-I-JAN-2014-COMPLETE-red-size.pdf#page=197">2014 model, PDF p. 197</a>.</p>
      <div className={styles.tableWrap}><table><caption>Outfall 017: BSA’s modeled annual events and volume, not daily flow measurements</caption><thead><tr><th scope="col">Calendar year</th><th scope="col">Modeled events</th><th scope="col">Modeled million gallons</th><th scope="col">Source row 017</th></tr></thead><tbody>
        <tr><th scope="row">2022</th><td>25</td><td>377.98</td><td><a href="https://buffalosewer.org/app/uploads/2024/02/Jan-2024-CSO-BMP_SubmissionHQ0-DA5M-825ZG.pdf#page=3">2023 filing, previous-year column</a></td></tr>
        <tr><th scope="row">2023</th><td>28</td><td>220.08</td><td><a href="https://buffalosewer.org/app/uploads/2024/02/Jan-2024-CSO-BMP_SubmissionHQ0-DA5M-825ZG.pdf#page=3">2023 filing, current-year column</a></td></tr>
        <tr><th scope="row">2024</th><td>16</td><td>102.44</td><td><a href="https://extapps.dec.ny.gov/data/IF/SPDES/NY0028410/Report.IndSPDES.NY0028410.2025-01-31.CSOAnnual2024_x.pdf#page=3">2024 filing</a></td></tr>
        <tr><th scope="row">2025</th><td>14</td><td>76.01</td><td><a href="https://buffalosewer.org/app/uploads/2026/03/2025-CSO-BMP-Report.pdf#page=4">2025 filing</a></td></tr>
        <tr><th scope="row">2022–2025 total</th><td>83</td><td>776.51</td><td>Sum of the reporting-year columns</td></tr>
      </tbody></table></div>
      <p>The annual records identify screening-only treatment and do not provide event dates or contaminant doses. BSA’s notification plan groups Buffalo River outfalls under a trigger at 028: a group alert cannot establish an individual 017 discharge or assign the alert’s gallons to Commercial Slip. Neither these records nor the downtown school documents establish a connection to UB’s unresolved sewer route.</p>
    </section>
    <section id="central-wharf" className={styles.section}>
      <h2>Central Wharf: reconstructed streets, boardwalk and docks</h2>
      <p>Redevelopment restored parts of the old street pattern with Medina sandstone cobbles, an esplanade, floating docks and a boardwalk extension to Main Street. Construction history does not establish contaminated fill beneath the boardwalk.</p>
      <p>The archived review describes slip recirculation/aeration for odors; BSA’s October 2010 minutes discuss engineering to prevent floating debris entering during wet weather. Odor control, floatables management and sewage treatment address different problems. Those measures do not establish that overflows ceased.</p>
      <p><a href="https://esd.ny.gov/canalside-completed-development-projects">ESD project history</a> · <a href="https://esd.ny.gov/sites/default/files/Canalside-Land-Use-Improvement-Project-Attachment-A-MGPP-Adopted-012022.pdf#page=7">2022 plan, boardwalk extension</a> · <a href="https://buffalosewer.org/app/uploads/2024/04/10-13-2010.pdf#page=46">BSA October 13, 2010 minutes, item 21</a>.</p>
    </section>
    <section id="records" className={styles.section}>
      <h2>What remains to establish</h2>
      <p>Recover the original approved soil-management plan, sampling maps, cover specifications, as-built sections, imported-soil certifications and disposal manifests for the lawn and wharf. Slip dredging/sediment analyses and outfall-specific activation logs answer separate questions. The confirmed BSA GIS outlet point does not define a pipe route or discharge footprint.</p>
      <p>The two cleanup markers and their agency outlines remain separate from the certificate and decision surveys. No summer-event exposure or current water-quality conclusion follows from this account.</p>
    </section>
  </article><ExploreNext path="/research/canalside"/></main>;
}
