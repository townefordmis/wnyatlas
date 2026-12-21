import { ExploreNext } from "@/components/explore-next";
import { socialMetadata } from "@/lib/social-metadata";
import type { Metadata } from "next";
import Link from "next/link";

import { FormerWaterwaysMap } from "@/components/former-waterways-map";
import { SiteHeader } from "@/components/site-header";
import { ResearchSectionNav } from "@/components/research-section-nav";
import {
  formerWaterwayRecords,
  waterwayEvidenceLabels,
} from "@/data/former-waterways";

export const metadata: Metadata = {
  ...socialMetadata("Changed Waters, Filled Wetlands and Reclaimed Shorelines", "Explore documented former waterways, filled wetlands, reclaimed shorelines, slag-created land, disposal fill, and restored habitat across Western New York.", "/research/former-waterways", "/social/research/former-waterways"),
  title: "Changed Waters, Filled Wetlands and Reclaimed Shorelines",
  description:
    "Explore documented former waterways, filled wetlands, reclaimed shorelines, slag-created land, disposal fill, and restored habitat across Western New York.",
  alternates: {
    canonical: "/research/former-waterways",
  },
  openGraph: {
    images: socialMetadata("Changed Waters, Filled Wetlands and Reclaimed Shorelines", "Explore documented former waterways, filled wetlands, reclaimed shorelines, slag-created land, disposal fill, and restored habitat across Western New York.", "/research/former-waterways", "/social/research/former-waterways").openGraph!.images,
    type: "article",
    url: "/research/former-waterways",
    title: "Changed Waters, Filled Wetlands and Reclaimed Shorelines | WNYAtlas",
    description:
      "A source-led map of Western New York's former waterways, filled wetlands, reclaimed shoreline, documented fill, and restored habitat.",
  },
};

export default function FormerWaterwaysResearchPage() {
  return (
    <main>
      <SiteHeader />
      <section className="school-research-hero">
        <p className="eyebrow">WNY Atlas research map · Erie and Niagara Counties</p>
        <h1>Changed Waters: former waterways, filled wetlands and reclaimed shores</h1>
        <p className="dek">
          Follow documented changes from the early aerial era to the present:
          filled channels and wetlands, reclaimed waterfront land, slag-created
          shoreline, disposal fill, and restored habitat.
        </p>
        <div className="school-caution">
          <strong>How to read this map</strong>
          <p>
            Markers identify documented evidence locations. Shaded areas and
            dashed lines are approximate Atlas reconstructions from cited agency
            maps—not surveyed parcel, cleanup, or exposure boundaries. Physical
            landscape change and contamination are separate facts. Each
            description states exactly what the reviewed source supports.
          </p>
        </div>
      </section>

      <ResearchSectionNav items={[{ href: "#waterway-map", label: "Changed waters map" }, { href: "#waterway-research-index-title", label: "Detailed records" }, { href: "#waterway-method", label: "Evidence standard" }]} />
      <div><FormerWaterwaysMap /></div>

      <section className="waterway-research-index" aria-labelledby="waterway-research-index-title">
        <p className="eyebrow">Crawlable research index · all records</p>
        <h2 id="waterway-research-index-title">Detailed Changed Waters records</h2>
        <p>
          The interactive map above presents one selected record at a time. This
          server-rendered index keeps every location&apos;s research narrative and
          source links available in the page itself for readers, search engines,
          and accessibility tools.
        </p>
        <div className="waterway-research-index-list">
          {formerWaterwayRecords.map((record, index) => (
            <details key={record.id} id={`research-${record.id}`}>
              <summary id={`waterway-${record.id}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{record.name}</strong>
              </summary>
              <div>
                <p><strong>Location:</strong> {record.location}</p>
                <p>
                  <strong>Classification:</strong>{" "}
                  {record.displayClassification ?? waterwayEvidenceLabels[record.evidenceType]}
                </p>
                <h3>Waterway history</h3>
                <p>{record.waterwayHistory}</p>
                <h3>Physical change and documented material</h3>
                <p>{record.documentedMaterial}</p>
                {record.environmentalRecord && (
                  <>
                    <h3>Environmental record</h3>
                    <p>{record.environmentalRecord}</p>
                  </>
                )}
                {record.hydrologicPathway && (
                  <>
                    <h3>Hydrologic pathway</h3>
                    <p>{record.hydrologicPathway}</p>
                  </>
                )}
                {record.remediationStatus && (
                  <>
                    <h3>Remediation and present status</h3>
                    <p>{record.remediationStatus}</p>
                  </>
                )}
                <h3>Atlas interpretation</h3>
                <p>{record.interpretation}</p>
                {record.evidenceSummary && (
                  <p><strong>Evidence summary:</strong> {record.evidenceSummary}</p>
                )}
                <p>
                  <a href={record.sourceUrl} target="_blank" rel="noreferrer">
                    {record.sourceLabel} ↗
                  </a>
                </p>
                {record.additionalSources?.map((source) => (
                  <p key={source.url}>
                    <a href={source.url} target="_blank" rel="noreferrer">
                      {source.label} ↗
                    </a>
                  </p>
                ))}
                {record.relatedSiteId && (
                  <p><Link href={`/sites/${record.relatedSiteId}`}>Open the related Atlas place record →</Link></p>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="school-method" id="waterway-method">
        <p className="eyebrow">Evidence standard</p>
        <h2>Landscape change and contamination are separate facts.</h2>
        <div>
          <article>
            <h3>Documented former landscape</h3>
            <p>
              Historical or agency records must establish the former wetland,
              channel, slip, canal, sediment area, or shoreline.
            </p>
          </article>
          <article>
            <h3>Documented material</h3>
            <p>
              Waste, ash, dredged sediment, demolition debris, or contaminated
              material is named only when the reviewed source identifies it.
            </p>
          </article>
          <article>
            <h3>Source-aligned boundaries</h3>
            <p>
              Historic traces and fill polygons are added only when a defensible
              map can be aligned to modern geography. Every shaded area identifies
              its source year, confidence, and limits.
            </p>
          </article>
          <article>
            <h3>Aerial comparison</h3>
            <p>
              Erie County&apos;s 1926–1929 and 1951 photographs are compared with
              historical maps and modern imagery. A visible landscape change is
              not labeled as fill until a second source supports that conclusion.
            </p>
            <a
              href="https://www3.erie.gov/aerial-photos/aerial-photographs"
              target="_blank"
              rel="noreferrer"
            >
              Erie County historical aerial photographs ↗
            </a>
          </article>
          <article>
            <h3>Buried does not always mean inactive</h3>
            <p>
              Historic channels can retain permeable sediment or fill and may
              influence groundwater or contaminant movement after the visible
              waterway disappears. DEC investigated that mechanism at Babcock
              Street and in defined lower Scajaquada Creek areas. It is not a
              universal assumption applied to every buried creek or canal.
            </p>
          </article>
          <article>
            <h3>Connected waterway records</h3>
            <p>
              Detailed waterway pages provide the larger watershed and cleanup
              context without turning an entire river into one contaminated-site
              boundary.
            </p>
            <Link href="/sites/black-rock-canal">Black Rock Canal →</Link>{" "}
            <Link href="/sites/niagara-river-waterway">Niagara River →</Link>{" "}
            <Link href="/sites/eighteenmile-creek-superfund">Eighteen Mile Creek →</Link>
          </article>
        </div>
        <Link href="/">Return to the regional atlas →</Link>
      </section>
    <ExploreNext path="/research/former-waterways"/></main>
  );
}
