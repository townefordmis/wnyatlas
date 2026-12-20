"use client";
import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";
import { communityDiscoveryResults as discoveryResults } from "@/lib/community-search";
export function AtlasSearch({ prominent = false, query: controlledQuery, onQueryChange }: { prominent?: boolean; query?: string; onQueryChange?: (query:string)=>void }) {
  const id = useId(), input = useRef<HTMLInputElement>(null);
  const [localQuery, setLocalQuery] = useState(""), [focused, setFocused] = useState(false);
  const query=controlledQuery??localQuery,setQuery=onQueryChange??setLocalQuery;
  const results = useMemo(() => discoveryResults(query), [query]);
  return <form className={`discovery-search${prominent ? " discovery-search-prominent" : ""}`} role="search" action="/search" method="get" onFocus={() => setFocused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }} onKeyDown={(event) => { if (event.key === "Escape") { setFocused(false); input.current?.focus(); } }}>
    <label className={prominent ? "" : "visually-hidden"} htmlFor={id}>{prominent ? "Search by town, street, school or place" : "Search the atlas"}</label>
    <div className="discovery-search-field"><input ref={input} id={id} name="q" type="search" placeholder={prominent ? "Try Hamburg" : "Search the atlas"} value={query} onChange={(event) => setQuery(event.target.value)} autoComplete="off" /><button type="submit" aria-label="Search the atlas">Search <span aria-hidden="true">↗</span></button></div>
    {prominent && <p className="search-examples">Search examples: Hamburg, Love Canal or DEC number C915406.</p>}
    {focused && query.trim() && <div className="discovery-results" aria-live="polite">{results.length ? <>{["Communities", "Places", "Stories", "Topics"].map((kind) => { const group = results.slice(0, 7).filter((result) => result.kind === kind); return group.length ? <div key={kind}><p className="discovery-result-label">{kind}</p>{group.map((result) => <Link key={result.href} href={result.href} onClick={() => setFocused(false)}><strong>{result.title}</strong><small>{result.description}</small></Link>)}</div> : null; })}<Link className="discovery-all-results" href={`/search?q=${encodeURIComponent(query)}`}>See all {results.length} results →</Link></> : <p>No matches yet. Try a former name, check the spelling, or <Link href="/places">browse all places</Link>. <Link href="/research-status">See coverage gaps.</Link></p>}</div>}
  </form>;
}
