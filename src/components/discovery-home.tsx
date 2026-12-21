import { AtlasSearch } from "@/components/atlas-search";
import { ArchiveHomeGroups, OriginalTopicShortcuts } from "@/components/archive-home-groups";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { CommunityBrowser } from "@/components/community-picker";
import { AtlasFact } from "@/components/atlas-fact";
import { LazyAtlasMap } from "@/components/lazy-atlas-map";
import { FeaturedPlaces } from "@/components/featured-places";
import { RecentUpdates } from "@/components/recent-updates";
import { StructuredData } from "@/components/structured-data";

import { featuredSites } from "@/data/featured-sites";

import { HomeNews } from "@/components/home-news";
import { homeStories as selections } from "@/data/home-stories";
export function DiscoveryHome() {
  const hero = featuredSites.find((site) => site.id === "buffalo-river")!;
  const legacyMapSite = featuredSites[0];
  // Preserve the legacy indexed section labels during this layout-only change.
  return <main className="discovery-home phase-six-home" data-archive-heading="Schools & Daycares"><StructuredData data={{ "@context": "https://schema.org", "@type": "WebSite", name: "WNYAtlas", alternateName: "Western New York Industrial & Environmental Atlas", url: "https://www.wnyatlas.com/", description: "An evidence-based public atlas of Western New York's industrial, environmental, cleanup, and redevelopment history.", inLanguage: "en-US" }} /><SiteHeader />
    <section className="homepage-opening" id="mission" data-archive-heading="What happened here?" aria-labelledby="homepage-question">
      <div className="homepage-opening-heading discovery-hero-copy"><p className="eyebrow">Western New York · An environmental history</p><h1 id="homepage-question">What happened <em>here?</em></h1><p className="homepage-intro-line">Explore the history of Western New York, one place at a time.</p></div>
      <figure className="homepage-opening-image">{hero.image&&<><Image src={hero.image.src} alt={hero.image.alt} width={1200} height={760} priority sizes="(max-width: 767px) 124px, (max-width: 1023px) 35vw, 45vw"/><figcaption><span>ON THE WATERFRONT</span><strong>Industry left more than buildings.</strong><a href={hero.image.sourceUrl}>{hero.image.credit} · {hero.image.date} · {hero.image.rights}</a></figcaption></>}</figure>
      <div className="homepage-opening-search" id="home-search"><AtlasSearch prominent showExamples={false}/></div>
      <nav className="homepage-shortcuts" aria-label="Start exploring"><a href="#browse-groups">Browse groups ↓</a><a href="#map">Map ↗</a><Link href="/places">Places A–Z ↗</Link><a href="#communities">Browse by town →</a><a href="#nearby">Near me →</a></nav>
    </section>
    <AtlasFact compact/>
    <ArchiveHomeGroups />
    <section className="discovery-stories discovery-section"><div className="discovery-section-heading"><div><p className="eyebrow">Start with a story</p><h2>Stories that shaped<br />Western New York.</h2></div><Link className="discovery-text-link" href="/trails">All connected stories →</Link></div><div className="discovery-story-grid">{selections.map((selection) => { const site = featuredSites.find((site) => site.id === selection.id)!; return <article key={site.id}><Link href={`/sites/${site.id}`} className="discovery-story-photo">{site.image && <Image src={site.image.src} alt={site.image.alt} width={700} height={460} sizes="(max-width: 700px) 100vw, 33vw" />}<span aria-hidden="true">↗</span></Link><p className="eyebrow">{selection.label}</p><h3><Link href={`/sites/${site.id}`}>{selection.title}</Link></h3><p className="story-hook">{selection.hook}</p><p>{selection.text}</p>{site.image && <p className="discovery-photo-credit"><a href={site.image.sourceUrl}>{site.image.credit} · {site.image.date}</a></p>}</article>; })}</div></section>
    <CommunityBrowser />
    <LazyAtlasMap><div className="discovery-map-fallback"><h2 id="map-heading">Explore the region</h2><p>The full interactive map opens when requested. You can also <Link href="/places">browse every place without a map</Link>.</p><p>Cleanup outlines identify program properties, not contamination plumes. The sewer point shows an outlet location, not a live discharge.</p><section id="nearby"><h3>Nearby search</h3><p>Enable JavaScript to search by location, address or ZIP code. You can also browse all documented places and their locations below.</p></section><span id="sites" /><span id="atlas-search" /><span id="atlas-county" /><span id="atlas-category" /><span id="atlas-evidence" /><a href="#atlas-county">Browse counties ↓</a><details><summary>All {featuredSites.length} place records and map evidence</summary><ul>{featuredSites.map((site) => <li key={site.id}><Link href={`/sites/${site.id}`}>{site.name}</Link> · {site.municipality}</li>)}</ul><p><Link href="/research/canalside#mapped-evidence">Canalside geometry sources and limits</Link> · <Link href="/?map=canalside#map">Open the saved Canalside map view</Link></p><ul>{legacyMapSite.sources?.map((source) => <li key={source.url}><a href={source.url}>{source.publisher}: {source.title}</a></li>)}</ul></details></div></LazyAtlasMap>
    <HomeNews />
    <div className="homepage-project-meta discovery-hero-copy"><p className="discovery-hero-meta"><strong>{featuredSites.length} documented places</strong><span>Eight counties. One shared landscape.</span></p></div>
    <OriginalTopicShortcuts />
    <section className="discovery-how" id="about"><p className="eyebrow">How we know</p><h2>Good stories start<br />with the evidence.</h2><div><p>We build each record from government documents, historical sources and clearly attributed reporting. We link the evidence, keep dates and boundaries distinct, and say when an answer is still unknown.</p><p><Link href="/methodology">Read our evidence standards →</Link></p></div></section>
    <details className="discovery-archive" id="landmarks"><summary>Landmarks and original homepage reading</summary><p><a href="#about">Read our evidence standard →</a> · <Link href="/methodology#research-transparency">Research and review process</Link> · <a href="#corrections">Send a correction</a></p><nav aria-label="Original featured headlines">{selections.map(s=><p key={s.id}><Link href={`/sites/${s.id}`}>{s.originalTitle}</Link></p>)}</nav><FeaturedPlaces /><RecentUpdates /><p id="burning-years-title"><Link href="/research/burning-years">The Burning Years</Link> · <Link href="/research/pollution-on-store-shelves">Pollution on Store Shelves</Link> · <Link href="/research/early-industry">Early industry, waterways and trade</Link></p><h3>Our original evidence statement</h3><blockquote>We include what is documented, clearly identify uncertainty, and never present interpretation as established fact.</blockquote><p>WNYAtlas connects industrial history with environmental records, cleanup decisions, ongoing management, and redevelopment. Proximity is context—not proof of causation—and every meaningful claim will lead back to a source.</p></details>

  </main>;
}
