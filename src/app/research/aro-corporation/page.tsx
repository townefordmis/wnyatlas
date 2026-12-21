import { ExploreNext } from "@/components/explore-next";
import { socialMetadata } from "@/lib/social-metadata";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { DatedEvidence } from "@/components/dated-evidence";
import styles from "../burning-years/burning-years.module.css";

export const metadata: Metadata = {
  ...socialMetadata("ARO Corporation: DEC site 915147", "A dated 2019–2020 review of the Broadway cleanup site in Cheektowaga.", "/research/aro-corporation", "/social/research/aro-corporation"), title: "ARO Corporation: DEC site 915147", description: "A dated 2019–2020 review of the Broadway cleanup site in Cheektowaga.", alternates: { canonical: "/research/aro-corporation" } };
export default function AroPage() {
  return <main><SiteHeader /><header className={styles.hero}><p className="eyebrow">Broadway · Cheektowaga · DEC 915147</p><h1>ARO Corporation</h1><p>The classification below belongs to the 2019–2020 report. Current classification requires a newer agency record.</p></header><article className={styles.content}><DatedEvidence section="10" showTitle={false} /><p>The separate reported Class 2 site near Cheektowaga Town Hall has no verified site number or parcel in this review. It is not identified as ARO and has no contamination marker.</p></article><ExploreNext path="/research/aro-corporation"/></main>;
}
