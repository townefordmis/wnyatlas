import { ExploreNext } from "@/components/explore-next";
import { StoryOpening } from "@/components/story-opening";
import { socialMetadata } from "@/lib/social-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { DatedEvidence } from "@/components/dated-evidence";
import styles from "../burning-years/burning-years.module.css";

export const metadata: Metadata = {
  ...socialMetadata("UB South Campus reactor: wastewater records and closure", "Buffalo Materials Research Center annual discharge records, unresolved sewer routing and the NRC’s 2018 unrestricted release of the former site.", "/research/ub-reactor", "/social/research/ub-reactor"),
  title: "UB South Campus reactor: wastewater records and closure",
  description: "Buffalo Materials Research Center annual discharge records, unresolved sewer routing and the NRC’s 2018 unrestricted release of the former site.",
  alternates: { canonical: "/research/ub-reactor" },
};

export default function UbReactorPage() {
  return <main><SiteHeader /><header className={styles.hero}>
    <p className="eyebrow">Buffalo · UB South Campus · Historical nuclear research</p>
    <h1>A reactor on UB’s South Campus</h1>
    <StoryOpening story="ub-reactor"/>
    <p>Buffalo Materials Research Center (BMRC), also researched under Nuclear Science and Technology Facility · NRC docket 05000057 / 50-57 · License R-77.</p>
    <p>The NRC released the former reactor site for unrestricted use in 2018. Historical discharge records do not establish current exposure.</p>
    <p><a href="https://www.buffalo.edu/buildings/building?id=bmrc">UB’s former facility location</a> · <Link href="/research/waste-infrastructure#bird-island">Bird Island’s separate leachate and PFAS record</Link> · <Link href="/sites/niagara-erie-radiological-assessment">Regional radiological assessment</Link></p>
    <p>These related histories do not establish a common contamination source. The campus-to-interceptor sewer connection remains unresolved; no confirmed route to the Niagara River is mapped.</p>
  </header><article id="reactor-research" className={styles.content}><DatedEvidence section="1" showTitle={false} /><ExploreNext path="/research/ub-reactor"/></article></main>;
}
