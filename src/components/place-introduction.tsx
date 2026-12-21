import { TrailInvitation } from "@/components/trail-invitation";
import { StoryOpening } from "@/components/story-opening";
import { hasResearchSection } from "@/lib/research-section";
import Link from "next/link";
import { ShareControl } from "@/components/share-control";
import type { AtlasSite } from "@/types/site";
import { getSiteStory } from "@/lib/site-story";
import { getPublicSiteName } from "@/lib/site-name";
import { readingIntroductions } from "@/data/reading-introductions";

const categories = { industry: "Industrial history", cleanup: "Cleanup record", radiological: "Radiological history", waterway: "Waterway", pfas: "PFAS record" };
const evidence = { "well-documented": "Well documented", "research-in-progress": "Research in progress", "research-lead": "Research lead" };

// Presentation only: reuse the published introduction and never infer current
// cleanup status from a site's category or evidence classification.
export function PlaceIntroduction({ site }: { site: AtlasSite }) {
  const story = getSiteStory(site);
  const introduction = readingIntroductions[site.id];
  return <section className="record-introduction" aria-label="Place introduction">
    <header className="record-hero"><p className="eyebrow">{categories[site.category]} · {site.county} County</p><h1>{getPublicSiteName(site.name)}</h1><p className="record-location">{site.municipality}</p>{site.id==="buffalo-river"?<StoryOpening story="buffalo-river"/>:introduction?introduction.paragraphs.map((p,i)=><p className="record-summary" key={i}>{p.text}<span className="intro-citations">{p.sourceIndexes.map(index=>site.sources?.[index]?<a href={site.sources[index].url} key={index}>{site.sources[index].publisher} [{index+1}] ↗</a>:null)}</span></p>):<p className="record-summary">{site.summary}</p>}<TrailInvitation siteId={site.id}/><ShareControl path={`/sites/${site.id}`} title={getPublicSiteName(site.name)} reviewed={story.lastReviewed} /><div className="record-intro-links"><a href="#full-research-record">Read the full research record ↓</a><Link href="/methodology">How we assess the evidence →</Link></div></header>
    <dl className="record-glance"><div><dt>Record type</dt><dd>{categories[site.category]}</dd></div><div><dt>Evidence</dt><dd>{evidence[site.evidenceStatus]}</dd></div><div><dt>Cleanup and controls</dt><dd>{story.cleanupAndControls.length ? <a href="#cleanup">Read the dated findings</a> : "Status not established here"}</dd></div><div><dt>Editorial review</dt><dd>{story.lastReviewed ?? "Date not recorded"}</dd></div></dl>
    <nav className="record-jumps" aria-label="Read this place"><a href="#overview">History</a>{story.presentDay.length > 0 && <a href="#today">Today</a>}{story.documentedImpacts.length > 0 && <a href="#impacts">Findings</a>}{story.cleanupAndControls.length > 0 && <a href="#cleanup">Cleanup</a>}{hasResearchSection(site, story) && <a href="#research">Open questions</a>}<a href="#sources">Sources</a><a href="#full-research-record">Full record</a></nav>
  </section>;
}
