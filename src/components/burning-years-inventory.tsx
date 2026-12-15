import Link from "next/link";
import { DatedEvidence } from "@/components/dated-evidence";
import { WasteInventoryTable } from "@/components/waste-inventory-table";
import { municipalIncinerators, ashDestinations } from "@/data/waste-infrastructure";
import { decemberSources as s } from "@/data/december-2026-sources";
import styles from "@/app/research/burning-years/burning-years.module.css";

export function BurningYearsInventory() {
  return <>
    <section id="municipal-inventory" className={styles.section}>
      <p className="eyebrow">Expanded December 3, 2026 · Erie and Niagara counties</p>
      <h2>Eight municipal operations, with different evidence gaps.</h2>
      <p>The federal study identifies six Erie County operations and two Niagara County operations. Niagara Falls and North Tonawanda together burned about 52,400 tons in 1965, including some industrial material. Rated capacity describes equipment design, not actual daily throughput. The supplied capacity figures remain unverified; the digitized archive omits the design table.</p>
      <WasteInventoryTable records={municipalIncinerators} caption="Historical municipal incinerator inventory — unresolved locations remain unpinned" />
      <p><Link href="/research/waste-infrastructure">Review later transfer stations and waste-to-energy infrastructure</Link></p>
    </section>
    <section id="ash-inventory" className={styles.section}>
      <h2>Disposal evidence is separate from a confirmed ash route.</h2>
      <WasteInventoryTable records={ashDestinations} caption="Ash destinations and research leads — classifications apply to the stated finding" />
      <p>A nearby furnace does not establish a shipment. The inventory distinguishes documented receipt from unresolved suppliers and does not assign current exposure from historical disposal alone.</p>
    </section>
    <section id="park-incinerators" className={styles.section}>
      <p className="eyebrow">Historical infrastructure · Low-priority historical interest</p>
      <h2>Park refuse burners survive in the WPA inventory.</h2>
      <p>Erie County’s Volume 4 lists three Emery Park incinerators, one dated 1936, and one at Chestnut Ridge. The WPA inventory describes Emery’s rubble-stone structures with fired-clay brick, concrete, and a WPA inscription; Chestnut Ridge’s is stone. These are dated inventory observations, not a current condition inspection.</p>
      <p>The reviewed listings did not identify surviving incinerators at Como Lake, Ellicott Creek or Akron Falls. That does not establish that none ever existed there. Exact structure coordinates remain unresolved, so park centroids are not used as furnace pins.</p>
      <p>No confirmed ash-disposal location, waste-composition record or contamination measurement has been established here for either park. Ordinary park-refuse handling is a historical interpretation, not evidence of hazardous industrial waste.</p>
      <p><a href={s.parks.url}>{s.parks.publisher}: {s.parks.title}</a></p>
      <DatedEvidence section="6" id="emery-park" />
      <p>Chestnut Ridge’s park-specific master plan independently identifies a WPA-era incinerator west of Shelter 24 and recommends masonry repair (project P 4.0, PDF p. 31 / printed V2-63). That locates a documented structure relative to a park landmark; it does not identify an ash burial area or present contamination. <a href="https://www3.erie.gov/environment/sites/www3.erie.gov.environment/files/2021-07/chestnut_ridge.pdf#page=31">County Chestnut Ridge plan</a>.</p>
      <p>The National Register record for Deception Pass describes CCC incinerators as common facilities for park-generated garbage. This supports period context; it does not establish what was burned or where ash went in Erie County.</p>
      <p><a href={s.parkContext.url}>{s.parkContext.publisher}: {s.parkContext.title}</a></p>
    </section>
    <section id="ash-science" className={styles.section}>
      <h2>Why follow the ash?</h2>
      <p>A 2023 study examined former municipal incinerator locations in Durham, North Carolina, and found persistent lead associated with historical ash. It supports investigating disposal records and testing locally. Its measured concentrations cannot be assigned to Western New York properties, including these parks.</p>
      <p><a href={s.science.url}>{s.science.title}</a> · <a href="https://pubs.acs.org/doi/10.1021/acs.estlett.3c00488">Original DOI</a></p>
    </section>
  </>;
}
