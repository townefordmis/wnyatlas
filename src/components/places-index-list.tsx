"use client";

import Link from "next/link";
import { useState } from "react";

import { featuredSites } from "@/data/featured-sites";
import { getPublicSiteName } from "@/lib/site-name";
import { matchesSiteSearch } from "@/lib/site-search";

const categoryLabels = {
  cleanup: "Cleanup & brownfield",
  industry: "Historic industry",
  radiological: "Radiological",
  waterway: "Waterway",
  pfas: "PFAS",
};
const sortedSites = [...featuredSites].sort((a, b) =>
  getPublicSiteName(a.name).localeCompare(getPublicSiteName(b.name)),
);

export function PlacesIndexList() {
  const [query, setQuery] = useState("");
  const sites = sortedSites.filter((site) => matchesSiteSearch(site, query, [categoryLabels[site.category]]));
  const groups = Object.groupBy(sites, (site) => getPublicSiteName(site.name).charAt(0).toUpperCase());

  return <>
    <div className="directory-search" role="search" aria-label="Search all places">
      <label className="directory-query" htmlFor="directory-query">
        <span>Find a place</span>
        <input id="directory-query" type="search" value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Name, EPA or DEC number, county, or topic" />
      </label>
      {query && <button type="button" onClick={() => setQuery("")}>Clear search</button>}
    </div>
    <p aria-live="polite">{sites.length} of {featuredSites.length} places{sites.length === 0 ? " — try another name or agency number." : ""}</p>
    <nav className="places-alphabet" aria-label="Place index letters">
      {Object.keys(groups).map((letter) => <a key={letter} href={`#letter-${letter}`}>{letter}</a>)}
    </nav>
    <div className="places-groups">
      {Object.entries(groups).map(([letter, places]) => (
        <section key={letter} id={`letter-${letter}`}>
          <h2>{letter}</h2>
          <div>{places?.map((site) => (
            <Link key={site.id} href={`/sites/${site.id}`}>
              <strong>{getPublicSiteName(site.name)}</strong>
              <span>{site.municipality} · {site.county} County · {categoryLabels[site.category]}</span>
            </Link>
          ))}</div>
        </section>
      ))}
    </div>
  </>;
}
