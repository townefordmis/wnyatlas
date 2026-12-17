import Link from "next/link";
import { AtlasMap } from "@/components/atlas-map";
import { FeaturedPlaces } from "@/components/featured-places";
import { RecentUpdates } from "@/components/recent-updates";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { VisitorCount } from "@/components/visitor-count";

export default function Home() {
  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "WNYAtlas",
    alternateName: "Western New York Industrial & Environmental Atlas",
    url: "https://www.wnyatlas.com/",
    description:
      "An evidence-based public atlas of Western New York's industrial, environmental, cleanup, and redevelopment history.",
    inLanguage: "en-US",
  };

  return (
    <main>
      <StructuredData data={websiteData} />
      <SiteHeader />

      <section className="hero" id="mission">
        <div className="hero-copy">
          <p className="eyebrow">Western New York Industrial & Environmental Atlas</p>
          <h1>What happened here?</h1>
          <p className="dek">
            Follow the evidence across factories, waterways, waste sites, cleanup
            projects, and the places Western New Yorkers know today.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#map">Open the map</a>
            <a className="text-action" href="#about">Read our evidence standard →</a>
          </div>
        </div>
        <aside className="field-note">
          <p className="field-label">Our standard</p>
          <blockquote>
            We include what is documented, clearly identify uncertainty, and never
            present interpretation as established fact.
          </blockquote>
          <p>Every atlas entry will show how we know what we know.</p>
        </aside>
      </section>

      <section className="about-panel" aria-labelledby="accountability-title"><p className="eyebrow">Accountability in the public record</p><h2 id="accountability-title"><Link href="/accountability">Who knew. Who decided. What changed. →</Link></h2><p>Follow warnings, disclosure disputes, prosecutions, fines, public costs and cleanup outcomes across Western New York.</p></section>

      <FeaturedPlaces />

      <div id="map">
        <AtlasMap />
      </div>

      <section className="about-panel" aria-labelledby="burning-years-title">
        <p className="eyebrow">New historical investigation</p>
        <h2 id="burning-years-title"><a href="/research/burning-years">The Burning Years →</a></h2>
        <p>Follow Western New York’s incinerators, industrial waste burning, complaints and buried ash through the original records.</p>
      </section>

      <RecentUpdates />

      <section className="about-panel" aria-labelledby="store-shelves-title">
        <p className="eyebrow">New investigation · Consumer exposure</p>
        <h2 id="store-shelves-title"><a href="/research/pollution-on-store-shelves">Pollution on Store Shelves</a></h2>
        <p>Food, drinks, packaging and household chemicals: explore the research agenda and the first Teflon Legacy source review.</p>
      </section>

      <section className="about-panel" aria-labelledby="early-industry-title">
        <p className="eyebrow">1750–1900 · New historical research</p>
        <h2 id="early-industry-title"><a href="/research/early-industry">Early industry, waterways and trade →</a></h2>
        <p>Explore Niagara portage landings, Williamsville mills, tanneries, cement works, early Buffalo furnaces and oil recovered from Little Genesee Creek.</p>
      </section>

      <section className="about-panel" id="about">
        <p className="eyebrow">Built as a public record</p>
        <h2>Document the past. Understand the present.</h2>
        <p>
          WNYAtlas connects industrial history with environmental records, cleanup
          decisions, ongoing management, and redevelopment. Proximity is context—not
          proof of causation—and every meaningful claim will lead back to a source.
        </p>
      </section>

      <footer>
        <div className="brand">
          <span className="brand-mark">WNY</span>
          <span>ATLAS</span>
        </div>
        <p>Evidence-based public history for Western New York.</p>
        <p>wnyatlas.com</p>
        <VisitorCount />
      </footer>
    </main>
  );
}
