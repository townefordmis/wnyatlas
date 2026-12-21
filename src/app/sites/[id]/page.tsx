import { ReadingDisclosure } from "@/components/reading-disclosure";
import { ExploreNext } from "@/components/explore-next";
import { hasResearchSection, publicResearchLimits } from "@/lib/research-section";
import { PilotIntroduction } from "@/components/pilot-introduction";
import { PlaceIntroduction } from "@/components/place-introduction";
import { pilotPresentations } from "@/data/pilot-presentations";
import { socialMetadata } from "@/lib/social-metadata";
import { MobilePlaceSections } from "@/components/mobile-place-sections";
import { placeJumpLinks } from "@/lib/place-jump-links";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import { SiteHeader } from "@/components/site-header";
import { DatedEvidence } from "@/components/dated-evidence";
import { getAccountabilityForSite } from "@/data/accountability";
import coordinateReviews from "@/data/coordinate-reviews.json";
import { StructuredData } from "@/components/structured-data";
import { LoveCanalDisposalHistory } from "@/components/love-canal-disposal-history";
import { BuffaloRiverFireHistory } from "@/components/buffalo-river-fire-history";
import { BethlehemWorkerHistory } from "@/components/bethlehem-worker-history";
import { AmherstDumpDistinction } from "@/components/amherst-dump-distinction";
import {
  HistoricalAerialEvidence,
  hasHistoricalAerialEvidence,
} from "@/components/historical-aerial-evidence";
import { findChemicalsInText } from "@/data/chemicals";
import { featuredSites } from "@/data/featured-sites";
import {
  buffaloSchoolCampuses,
  existingAtlasSiteByCleanupCode,
} from "@/data/buffalo-school-research";
import { formerWaterwayRecords } from "@/data/former-waterways";
import { getConnectionGroupsForSite } from "@/data/site-connections";
import { getSiteStory } from "@/lib/site-story";
import { getPublicSiteName } from "@/lib/site-name";
import {
  getPfasEvidenceLabel,
  getPfasFindingLabel,
  getPfasSearchText,
} from "@/lib/pfas-evidence";
import { deepHistoryFeatures } from "@/data/deep-history-features";

type SitePageProps = {
  params: Promise<{ id: string }>;
};

const evidenceLabels = {
  "well-documented": "Well documented",
  "research-in-progress": "Research in progress",
  "research-lead": "Research lead",
};

const streamlinedStoryTitles: Partial<Record<string, string>> = {
  "union-road-gardenville-yard": "From railroad yard to contained waste site",
  "tonawanda-coke": "A century of coke making, community pressure, and cleanup",
};

function findSite(id: string) {
  return featuredSites.find((site) => site.id === id);
}

export function generateStaticParams() {
  return featuredSites.map((site) => ({ id: site.id }));
}

export async function generateMetadata({
  params,
}: SitePageProps): Promise<Metadata> {
  const { id } = await params;
  const site = findSite(id);

  if (!site) {
    return {};
  }

  const publicName = getPublicSiteName(site.name);

  return {
    title: publicName,
    description: site.summary,
    alternates: {
      canonical: `/sites/${site.id}`,
    },
    ...socialMetadata(publicName, site.summary, `/sites/${site.id}`, `/social/places/${site.id}`),
  };
}

export default async function SitePage({ params }: SitePageProps) {
  const { id } = await params;
  const site = findSite(id);

  if (!site) {
    notFound();
  }

  const publicName = getPublicSiteName(site.name);
  const pilot = pilotPresentations[site.id];
  const OriginalHeading = "h2";
  // Each current place has a separate reader introduction above its archive.
  const streamlineReading = Boolean(pilot || site.summary.trim());
  const keepArchiveImageVisible = !pilot || site.id === "canalside-north-aud-block";
  const story = getSiteStory(site);
  const deepHistory = deepHistoryFeatures[site.id];
  const streamlinedStoryTitle =
    streamlinedStoryTitles[site.id] ?? "What happened here?";
  const narrativeParagraphs = story.background;
  const preservesCustomTimeline = ["love-canal", "buffalo-river", "bethlehem-steel"].includes(site.id);
  const integratesTimeline = !deepHistory && !preservesCustomTimeline && story.timeline.length > 0;
  const hasAerials = hasHistoricalAerialEvidence(site.id);
  const sectionLinks = placeJumpLinks(site, story, hasAerials, integratesTimeline);
  const readingLinks = streamlineReading ? [
    ...sectionLinks.filter(link => link.group !== "Introduction"),
    ...sectionLinks.filter(link => link.group === "Introduction").map(link => ({...link, group: "Optional short guide"})),
  ] : sectionLinks;
  const archiveImage = site.image ? (
<figure className="story-image">
                <Image
                  src={site.image.src}
                  alt={site.image.alt}
                  width={1200}
                  height={760}
                  priority={!streamlineReading}
                />
                <figcaption>
                  <span>{site.image.caption}</span>
                  <a href={site.image.sourceUrl} target="_blank" rel="noreferrer">
                    {site.image.date} · {site.image.credit} · {site.image.rights}
                  </a>
                </figcaption>
              </figure>
  ) : null;
  const namedChemicals = findChemicalsInText(
    [
      site.summary,
      getPfasSearchText(site),
      ...narrativeParagraphs,
      ...(deepHistory?.chapters.map((chapter) => chapter.body) ?? []),
      deepHistory?.caution.body ?? "",
      ...story.documentedImpacts,
      ...story.cleanupAndControls,
      ...story.presentDay,
    ].join(" "),
  );
  const accountability = getAccountabilityForSite(site.id);
  const connectionGroups = getConnectionGroupsForSite(site.id, featuredSites);
  const relatedWaterways = formerWaterwayRecords.filter(
    (record) => record.relatedSiteId === site.id,
  );
  const relatedSchoolCampuses = buffaloSchoolCampuses.filter((campus) =>
    campus.nearbyRemediationSites.some(
      (record) =>
        existingAtlasSiteByCleanupCode[record.siteCode] === site.id,
    ),
  );
  const siteUrl = `https://www.wnyatlas.com/sites/${site.id}`;
  const reviewedDate = story.lastReviewed
    ? new Date(story.lastReviewed)
    : null;
  const dateModified =
    reviewedDate && !Number.isNaN(reviewedDate.valueOf())
      ? reviewedDate.toISOString()
      : undefined;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${siteUrl}#article`,
        headline: publicName,
        description: site.summary,
        url: siteUrl,
        mainEntityOfPage: siteUrl,
        inLanguage: "en-US",
        ...(dateModified ? { dateModified } : {}),
        ...(site.image
          ? { image: `https://www.wnyatlas.com${site.image.src}` }
          : {}),
        author: {
          "@type": "Organization",
          name: "WNYAtlas",
          url: "https://www.wnyatlas.com/",
        },
        publisher: {
          "@type": "Organization",
          name: "WNYAtlas",
          url: "https://www.wnyatlas.com/",
          logo: {
            "@type": "ImageObject",
            url: "https://www.wnyatlas.com/icon.svg",
          },
        },
        about: {
          "@id": `${siteUrl}#place`,
        },
      },
      {
        "@type": "Place",
        "@id": `${siteUrl}#place`,
        name: publicName,
        ...(publicName !== site.name ? { alternateName: site.name } : {}),
        description: site.summary,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.municipality,
          addressRegion: "NY",
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          longitude: site.coordinates[0],
          latitude: site.coordinates[1],
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "WNYAtlas",
            item: "https://www.wnyatlas.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "All documented places",
            item: "https://www.wnyatlas.com/places",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: publicName,
            item: siteUrl,
          },
        ],
      },
    ],
  };

  return (
    <main className="story-page">
      <StructuredData data={structuredData} />
      <SiteHeader />

      <MobilePlaceSections links={readingLinks} />
      {pilot ? <PilotIntroduction site={site} compact={streamlineReading} /> : <PlaceIntroduction site={site} />}
      <div className={`pilot-full-heading${streamlineReading ? " research-transition-compact" : ""}`} id="full-research-record"><p className="eyebrow">The complete archive</p><h2>Full research record</h2><p>The original research, citations, technical findings and qualifications remain here in full.</p></div>
      <article className="pilot-original">
        <ReadingDisclosure enabled={streamlineReading} id="archive-introduction" className="archive-opening-disclosure" label="Original introduction and review notes">
        <section className="story-hero">
          <div>
            <p className="eyebrow">
              {site.category} · {site.county} County
            </p>
            <OriginalHeading>{publicName}</OriginalHeading>
            <p className="story-location">{site.municipality}</p>
            <p className="story-summary">{site.summary}</p>
            {!(streamlineReading && keepArchiveImageVisible) && archiveImage}
          </div>
          <aside className="story-status">
            <p className="field-label">Evidence status</p>
            <strong>{evidenceLabels[site.evidenceStatus]}</strong>
            <Link className="research-transparency-badge" href="/methodology#research-transparency">
              Human-reviewed · AI-assisted research <span aria-hidden="true">ⓘ</span>
            </Link>
            <p>{story.evidenceContext}</p>
            {story.lastReviewed && (
              <p className="story-reviewed">
                Editorial review: {story.lastReviewed}
              </p>
            )}
          </aside>
        </section>
        </ReadingDisclosure>
        {streamlineReading && keepArchiveImageVisible && <div className="retained-place-image">{archiveImage}</div>}

        <nav className="story-section-nav" aria-label="Explore this place">
          <span>Explore this place</span>
          <a href="#overview">Overview</a>
          {site.id === "buffalo-river" && <a href="#river-fire">1968 fire</a>}
          {site.id === "bethlehem-steel" && <a href="#worker-history">Workers</a>}
          {hasAerials && <a href="#aerials">Aerial history</a>}
          {site.newsEvents?.length && site.id !== "union-road-gardenville-yard" ? <a href="#news-events">Major news</a> : null}
          {site.pfasCompounds?.length ? <a href="#pfas-compounds">PFAS compounds</a> : null}
          {story.timeline.length > 0 && !integratesTimeline && <a href="#timeline">Timeline</a>}
          {story.documentedImpacts.length > 0 && <a href="#impacts">Impacts</a>}
          {story.cleanupAndControls.length > 0 && <a href="#cleanup">Cleanup</a>}
          {story.presentDay.length > 0 && <a href="#today">Today</a>}
          <a href="#sources">Sources</a>
        </nav>

        <div className="story-layout">
          <div className="story-body">
            {accountability.length > 0 && <section className="site-accountability-links" aria-label="Accountability and public record"><p className="eyebrow">Accountability</p><h2>Decisions, disclosure and consequences</h2><ul>{accountability.map((record) => <li key={record.id}><Link href={`/accountability/${record.id}`}>{record.title}</Link> · {record.outcome}</li>)}</ul></section>}
            {site.id in coordinateReviews && <aside className="story-chapter" aria-label="Map location evidence"><h2>Map location</h2><p>{coordinateReviews[site.id as keyof typeof coordinateReviews].reason}</p><p><a href={coordinateReviews[site.id as keyof typeof coordinateReviews].sourceUrl}>Location source · reviewed {new Date(`${coordinateReviews[site.id as keyof typeof coordinateReviews].reviewed}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</a></p></aside>}
            {site.id === "former-gleasons-nursery" && <DatedEvidence section="2" id="nursery-application" />}
            {site.id === "niagara-transformer-cheektowaga" && <DatedEvidence section="3" id="off-site-findings" />}
            {site.id === "west-genesee-former-mgp" && <section className="story-chapter" id="waterfront-school"><h2>Waterfront School and the former gas works</h2><p><Link href="/research/waterfront-school-blue-cross">Read the expanded downtown account: the three office parcels, reported excavation quantities and Waterfront School’s separate Fourth Street investigation.</Link></p><p>C915194, C915195 and C915203 are distinct office-development parcels. Fourth Street 915167 and off-site C915194A retain separate regulatory identities.</p></section>}
            <section className="story-chapter story-overview" id="overview">
              <div className="story-chapter-heading">
                <span aria-hidden="true">01</span>
                <div>
                  <p className="eyebrow">The documented story</p>
                  <h2>{streamlinedStoryTitle}</h2>
                </div>
              </div>
              <div className="story-background-copy">
                {narrativeParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {deepHistory && (
                  <section className="story-narrative-history" aria-label="Historical turning points">
                    <header>
                      <div>
                        <p className="eyebrow">{deepHistory.eyebrow}</p>
                        <h3>{deepHistory.title}</h3>
                      </div>
                      {deepHistory.stat && (
                        <p className="story-narrative-stat">
                          <strong>{deepHistory.stat.value}</strong>
                          <span>{deepHistory.stat.label}</span>
                        </p>
                      )}
                    </header>
                    <div className="story-narrative-passages">
                      {deepHistory.chapters.map((chapter) => (
                        <article key={`${chapter.period}-${chapter.title}`}>
                          <p className="field-label">{chapter.period}</p>
                          <h4>{chapter.title}</h4>
                          <p>{chapter.body}</p>
                        </article>
                      ))}
                    </div>
                    <aside className="story-context-note">
                      <strong>{deepHistory.caution.title}</strong>
                      <span>{deepHistory.caution.body}</span>
                    </aside>
                    <div className="story-narrative-sources" aria-label="Historical narrative sources">
                      {deepHistory.sources.map((source) => (
                        <a href={source.url} target="_blank" rel="noreferrer" key={source.url}>
                          {source.label} ↗
                        </a>
                      ))}
                    </div>
                  </section>
                )}
                {integratesTimeline && (
                  <section className="story-narrative-history" aria-label="Historical turning points">
                    <header>
                      <div>
                        <p className="eyebrow">Chronology in context</p>
                        <h3>Turning points in the public record</h3>
                      </div>
                    </header>
                    <div className="story-narrative-passages">
                      {story.timeline.map((item) => (
                        <article key={`${item.period}-${item.event}`}>
                          <p className="field-label">{item.period}</p>
                          <p>{item.event}</p>
                        </article>
                      ))}
                    </div>
                  </section>
                )}
              </div>
              {(site.category === "pfas" || site.pfasStatus) && (
                <div className="pfas-record-status">
                  <strong>PFAS record status</strong>
                  {getPfasEvidenceLabel(site) && (
                    <p><strong>Atlas classification:</strong> {getPfasEvidenceLabel(site)}.</p>
                  )}
                  <p>
                    {site.pfasStatus === "under-review"
                      ? "Historical records and sampling information are being reviewed. This page does not present the property as a confirmed PFAS source."
                      : "PFAS activity, investigation, or detection is documented in the cited site record. That documentation does not by itself establish off-site exposure or a health effect in any individual."}
                  </p>
                  {site.pfasCompounds?.length ? (
                    <div className="pfas-compound-record" id="pfas-compounds">
                      <h3>Compounds and evidence</h3>
                      <div className="pfas-compound-list">
                        {site.pfasCompounds.map((compound) => (
                          <article key={`${compound.abbreviation}-${compound.finding}`}>
                            <div>
                              <strong>{compound.abbreviation}</strong>
                              <span>{compound.name}</span>
                            </div>
                            <p className={`pfas-finding is-${compound.finding}`}>
                              {getPfasFindingLabel(compound.finding)}
                            </p>
                            {compound.medium && <p><strong>Medium:</strong> {compound.medium}</p>}
                            {compound.note && <p>{compound.note}</p>}
                          </article>
                        ))}
                      </div>
                      {site.pfasScopeNote && <p className="pfas-scope-note"><strong>Evidence limit:</strong> {site.pfasScopeNote}</p>}
                      <p className="pfas-terminology-note">
                        <strong>C8 and APFO:</strong> PFOA is often called C8. APFO is the
                        ammonium salt of PFOA, but a PFOA environmental result does not
                        identify APFO as the original product or prove where it came from.
                      </p>
                    </div>
                  ) : null}
                </div>
              )}
              {site.atomicLegacy && (
                <p>
                  <strong>{site.atomicLegacy.era}:</strong>{" "}
                  {site.atomicLegacy.role}
                </p>
              )}
            </section>

            {site.id === "buffalo-river" && <BuffaloRiverFireHistory />}

            {site.id === "bethlehem-steel" && <BethlehemWorkerHistory />}
            {site.id === "carborundum-globar-site" && (
              <section className="story-research-figure">
                <h2>Correction: Buffalo Avenue nuclear work is a separate location</h2>
                <p>Earlier Atlas text placed the 1959–1967 fuel-development history on this Globar page. NIOSH identifies Buffalo Avenue Building 1 as its location. The company’s 1943 grinding location remains unresolved.</p>
                <Link href="/research/radiological/carborundum-buffalo-avenue">Read the Buffalo Avenue record and open questions →</Link>
              </section>
            )}
            {site.id === "niagara-sanitation-nash-road-landfill" && (
              <section className="story-research-figure">
                <h2>Carborundum: the originating plant and waste need verification</h2>
                <p>DEC names Carborundum among landfill users, but that company-level record does not establish a radioactive-waste shipment from Buffalo Avenue Building 1.</p>
                <Link href="/research/radiological/carborundum-buffalo-avenue">Read the separate Buffalo Avenue research history →</Link>
              </section>
            )}

            {["bethlehem-steel", "smokes-creek-bethlehem-corridor", "niagara-falls-storage-site"].includes(site.id) && (
              <section className="story-research-figure" aria-labelledby="uranium-history-title">
                <h2 id="uranium-history-title">Bethlehem Steel&apos;s uranium program</h2>
                <p>
                  {site.id === "bethlehem-steel"
                    ? "The 1949–1952 AEC program used the 10-inch mill to roll uranium. Federal records document worker exposure and residue shipments to LOOW; later reviews found no significant residual contamination requiring FUSRAP cleanup."
                    : site.id === "niagara-falls-storage-site"
                      ? "Federal records identify Bethlehem uranium dust and oxides stored at LOOW. The shipment record does not establish where those particular materials ultimately went within or beyond the larger property."
                      : "Bethlehem's uranium rolling is documented separately. A uranium-to-creek connection remains unverified; the Smokes Creek sediment cleanup is not identified as a uranium cleanup."}
                </p>
                <Link href="/research/radiological-industry-fill#bethlehem-uranium">Read the uranium operation, worker record and material pathways →</Link>
              </section>
            )}

            {site.id === "billy-wilson-park-hopkins-road-dump" && <AmherstDumpDistinction />}

            {site.id === "love-canal" && (
              <section className="story-research-figure" aria-labelledby="love-canal-aerial-title">
                <p className="eyebrow">Landscape transformation</p>
                <h2 id="love-canal-aerial-title">The canal, disposal area, neighborhood, and managed remedy over time</h2>
                <p>
                  This comparison aligns six aerial views to show visible landscape change. Colored outlines are approximate visual interpretations—not surveyed property, disposal, or remedy boundaries.
                </p>
                <figure>
                  <a
                    className="story-research-figure-scroll"
                    href="/historical/love-canal-aerial-timeline-corrected.png"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open the Love Canal aerial timeline at full size"
                  >
                    <Image
                      src="/historical/love-canal-aerial-timeline-corrected.png"
                      alt="Six-panel Love Canal aerial timeline comparing the open canal in 1938, the documented disposal period, closure and clay cover around 1953, emergency response in 1979, and the managed capped landfill area in 2024"
                      width={1536}
                      height={1024}
                    />
                  </a>
                  <figcaption>
                    <span>
                      WNYAtlas research graphic. Historical aerials are credited to Cornell University Library / IRIS Aerial Photograph Collection; the current panel is identified in the supplied composite as Google Earth, May 2024. Individual historical flight identifiers and the current third-party imagery-provider attribution were not preserved in the supplied composite and remain under review.
                    </span>
                    <span className="story-research-figure-links">
                      <a href="https://digital.library.cornell.edu/collections/aerialny" target="_blank" rel="noreferrer">Cornell aerial collection ↗</a>
                      <a href="https://dec.ny.gov/environmental-protection/site-cleanup/regional-remediation-project-information/region-9/love-canal" target="_blank" rel="noreferrer">NYSDEC Love Canal record ↗</a>
                      <a href="https://semspub.epa.gov/work/HQ/186263.pdf" target="_blank" rel="noreferrer">EPA remedy record ↗</a>
                      <a href="https://earth.google.com/studio/docs/attribution/" target="_blank" rel="noreferrer">Google Earth attribution requirements ↗</a>
                    </span>
                    <strong>Open the image for full-size labels and notes.</strong>
                  </figcaption>
                </figure>
              </section>
            )}

            {site.id === "love-canal" && <LoveCanalDisposalHistory />}

            <HistoricalAerialEvidence siteId={site.id} />

            {site.newsEvents?.length && site.id !== "union-road-gardenville-yard" ? (
              <section className="story-news-events" id="news-events">
                <p className="eyebrow">News record</p>
                <h2>Major news events</h2>
                <p>
                  Coverage selected here marks a turning point in public awareness,
                  policy, enforcement, employment, or cleanup. Links open at the
                  original publisher or archive; WNYAtlas does not reproduce
                  restricted articles or images.
                </p>
                <div className="story-news-event-list">
                  {site.newsEvents.map((event) => (
                    <article key={`${event.date}-${event.headline}`}>
                      <div className="story-news-event-meta">
                        <time>{event.date}</time>
                        <span>{event.reach}</span>
                      </div>
                      <h3>{event.headline}</h3>
                      <p>{event.summary}</p>
                      <a href={event.url} target="_blank" rel="noreferrer">
                        {event.publisher} ↗
                      </a>
                    </article>
                  ))}
                </div>
              </section>
            ) : null}

            {namedChemicals.length > 0 && (
              <section className="story-chemicals" id="chemicals">
                <p className="eyebrow">Chemical guide</p>
                <h2>Chemicals named in this record</h2>
                <p>
                  These links explain potential hazards and exposure pathways. A
                  chemical named in a record does not establish that anyone was
                  exposed or harmed.
                </p>
                <div className="chemical-chip-list">
                  {namedChemicals.map((chemical) => (
                    <Link href={`/chemicals/${chemical.id}`} key={chemical.id}>
                      {chemical.name}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {(site.category === "pfas" || site.pfasStatus) && (
              <section className="pfas-health-context">
                <p className="eyebrow">Health context</p>
                <h2>Why PFAS are a long-term concern</h2>
                <p>
                  PFAS are a large family of manufactured chemicals. Many are highly
                  persistent, and some can remain in the environment or build up in
                  people and animals over time. Persistence can allow releases to move
                  through groundwater, surface water, waste systems, food, and fish long
                  after the original use has ended.
                </p>
                <p>
                  Human studies have found associations between increased exposure to
                  certain PFAS and higher cholesterol, lower antibody response to some
                  vaccines, changes in liver enzymes, pregnancy-induced hypertension and
                  preeclampsia, small decreases in birth weight, and kidney or testicular
                  cancer for PFOA. Evidence differs by compound, and research continues.
                  A site detection does not show that a particular person was exposed or
                  that PFAS caused an illness.
                </p>
                <div className="pfas-health-sources">
                  <a
                    href="https://www.atsdr.cdc.gov/pfas/about/health-effects.html"
                    target="_blank"
                    rel="noreferrer"
                  >
                    ATSDR: How PFAS may affect health
                  </a>
                  <a
                    href="https://www.epa.gov/pfas/our-current-understanding-human-health-and-environmental-risks-pfas"
                    target="_blank"
                    rel="noreferrer"
                  >
                    U.S. EPA: Current understanding of PFAS risks
                  </a>
                  <a
                    href="https://www.health.ny.gov/environmental/water/drinking/emerging_pfas_publicwater"
                    target="_blank"
                    rel="noreferrer"
                  >
                    New York State: PFAS and drinking water
                  </a>
                </div>
              </section>
            )}

            {story.timeline.length > 0 && !integratesTimeline && (
              <section className="story-chapter" id="timeline">
                <div className="story-chapter-heading">
                  <span aria-hidden="true">02</span>
                  <div>
                    <p className="eyebrow">Chronology</p>
                    <h2>Timeline</h2>
                  </div>
                </div>
                <ol className="story-timeline">
                  {story.timeline.map((item) => (
                    <li key={`${item.period}-${item.event}`}>
                      <strong>{item.period}</strong>
                      <p>{item.event}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {story.documentedImpacts.length > 0 && (
              <section className="story-chapter" id="impacts">
                <div className="story-chapter-heading">
                  <span aria-hidden="true">03</span>
                  <div>
                    <p className="eyebrow">Environmental record</p>
                    <h2>Documented impacts</h2>
                  </div>
                </div>
                <ul className="story-finding-list">
                  {story.documentedImpacts.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {(site.id === "tonawanda-coke" || site.id === "love-canal") && (
                  <Link className="risk-map-link" href="/risks/airborne-exposure">
                    <span>Linked risk pathway</span>
                    <strong>See the airborne exposure & historic plumes map →</strong>
                  </Link>
                )}
              </section>
            )}

            {story.cleanupAndControls.length > 0 && (
              <section className="story-chapter" id="cleanup">
                <div className="story-chapter-heading">
                  <span aria-hidden="true">04</span>
                  <div>
                    <p className="eyebrow">Response</p>
                    <h2>Cleanup and controls</h2>
                  </div>
                </div>
                <ul className="story-finding-list">
                  {story.cleanupAndControls.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {story.presentDay.length > 0 && (
              <section className="story-chapter story-today" id="today">
                <div className="story-chapter-heading">
                  <span aria-hidden="true">05</span>
                  <div>
                    <p className="eyebrow">Then and now</p>
                    <h2>The site today</h2>
                  </div>
                </div>
                <div className="story-today-copy">
                  {story.presentDay.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            )}

            {connectionGroups.length > 0 && (
              <section id="connections">
                <p className="eyebrow">Atlas connections</p>
                <h2>Connected places</h2>
                <p>
                  These collections explain documented material, facility,
                  waterway, ownership, or cleanup relationships. Inclusion does not
                  imply that every place shares one contaminant source or plume.
                </p>
                <div className="connection-groups">
                  {connectionGroups.map((group) => (
                    <section key={group.id}>
                      <h3>{group.name}</h3>
                      <p>{group.summary}</p>
                      <div className="connection-list">
                        {group.members.map((member) => (
                          <Link
                            className={
                              member.siteId === site.id ? "is-current" : ""
                            }
                            href={`/sites/${member.siteId}`}
                            key={member.siteId}
                            aria-current={
                              member.siteId === site.id ? "page" : undefined
                            }
                          >
                            <span>{member.role}</span>
                            <strong>{getPublicSiteName(member.site.name)}</strong>
                            <p>{member.connection}</p>
                          </Link>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </section>
            )}

            {relatedWaterways.length > 0 && (
              <section>
                <p className="eyebrow">Waterway connection</p>
                <h2>See the documented waterway record</h2>
                <p>
                  The separate waterways map explains the documented relationship
                  among the historic waterbody, fill or sediment, and this Atlas
                  site without crowding the regional map.
                </p>
                {relatedWaterways.map((record) => (
                  <Link
                    className="risk-map-link"
                    href={`/research/former-waterways#waterway-${record.id}`}
                    key={record.id}
                  >
                    <span>Linked research map</span>
                    <strong>{record.name} →</strong>
                  </Link>
                ))}
              </section>
            )}

            {site.category === "radiological" && (
              <section>
                <p className="eyebrow">Radiological-map connection</p>
                <h2>Place this site in the wider material history</h2>
                <p>
                  The separate radiological investigation map distinguishes
                  producers, processors, storage, the 100 historical survey
                  records, federal remediation, and current assessment coverage.
                </p>
                <Link
                  className="risk-map-link"
                  href="/research/radiological-industry-fill"
                >
                  <span>Linked research map</span>
                  <strong>Open the radiological investigation →</strong>
                </Link>
              </section>
            )}

            {relatedSchoolCampuses.length > 0 && (
              <section>
                <p className="eyebrow">School-map connection</p>
                <h2>See the documented campus relationship</h2>
                <p>
                  The schools research map explains the documented property,
                  adjacency, or mapped-parcel relationship without treating
                  proximity as evidence of exposure or present school conditions.
                </p>
                {relatedSchoolCampuses.map((campus) => (
                  <Link
                    className="risk-map-link"
                    href={`/research/schools-industrial-sites#school-${campus.id}`}
                    key={campus.id}
                  >
                    <span>Linked schools map</span>
                    <strong>
                      {campus.schools.map((school) => school.name).join(" / ")} →
                    </strong>
                  </Link>
                ))}
              </section>
            )}

            {hasResearchSection(site, story) && (
              <section id="research">
                <p className="eyebrow">Research status</p>
                <h2>Open questions</h2>
                <ul>
                  {publicResearchLimits[site.id] ? <li>{publicResearchLimits[site.id].text} <a href={publicResearchLimits[site.id].href}>{publicResearchLimits[site.id].label} ↗</a></li> : story.researchNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="story-evidence" id="sources">
            <p className="field-label">Place record</p>
            <dl>
              <div>
                <dt>Municipality</dt>
                <dd>{site.municipality}</dd>
              </div>
              <div>
                <dt>County</dt>
                <dd>{site.county}</dd>
              </div>
              <div>
                <dt>Atlas category</dt>
                <dd>{site.category}</dd>
              </div>
              <div>
                <dt>Map point</dt>
                <dd>
                  {site.coordinates[1].toFixed(5)},{" "}
                  {site.coordinates[0].toFixed(5)}
                </dd>
              </div>
            </dl>

            <div className="story-sources">
              <p className="field-label">Sources</p>
              <p className="story-source-rights-note">
                External photographs, news reports, and archival scans remain the
                property of their original publishers. WNYAtlas links to restricted
                material at its source and does not reproduce it without permission.
              </p>
              {site.sources?.length ? (
                site.sources.map((source) => (
                  <a
                    href={source.url}
                    key={source.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{source.publisher}</span>
                    <strong>{source.title}</strong>
                  </a>
                ))
              ) : (
                <p>A public source list is being assembled for this record.</p>
              )}
            </div>
          </aside>
        </div>
      </article>

      <ExploreNext path={`/sites/${site.id}`} />
      <footer className="story-footer">
        <p>Evidence-based public history for Western New York.</p>
        <Link href="/#sites">Browse all {featuredSites.length} places</Link>
      </footer>
    </main>
  );
}
