import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { communityDiscoveryResults as discoveryResults } from "@/lib/community-search";
export const metadata: Metadata = { title: "Search the Atlas", robots: { index: false, follow: true } };
export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const params = await searchParams; const q = typeof params.q === "string" ? params.q : ""; const results = discoveryResults(q);
  return <main><SiteHeader /><section className="discovery-search-page"><p className="eyebrow">Find a familiar place</p><h1>Search the Atlas</h1><form action="/search" method="get" className="discovery-search"><label htmlFor="results-query">Town, street, school, former name or agency number</label><div className="discovery-search-field"><input id="results-query" name="q" type="search" defaultValue={q} /><button>Search</button></div></form><p>{results.length} results{q && <> for “{q}”</>}</p>{["Communities", "Places", "Stories", "Topics"].map((kind) => <section key={kind}><h2>{kind}</h2>{results.filter((result) => result.kind === kind).map((result) => <article key={result.href}><h3><Link href={result.href}>{result.title} →</Link></h3><p>{result.description}</p></article>)}</section>)}{!results.length && <p>Try a shorter name or alternate spelling. You can also <Link href="/places">browse places by name</Link> or <Link href="/research-status">review the counties and coverage gaps</Link>. Missing coverage does not establish environmental conditions.</p>}</section></main>;
}
