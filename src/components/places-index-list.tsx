import Link from "next/link";
import {featuredSites} from "@/data/featured-sites";
import {getPublicSiteName} from "@/lib/site-name";
import {archiveResults} from "@/lib/archive-server";
const categoryLabels={cleanup:"Cleanup & brownfield",industry:"Historic industry",radiological:"Radiological",waterway:"Waterway",pfas:"PFAS"};
const sortedSites=[...featuredSites].sort((a,b)=>getPublicSiteName(a.name).localeCompare(getPublicSiteName(b.name)));
export function PlacesIndexList({query=""}:{query?:string}){
 const matching=new Set(archiveResults(query,{type:"place"}).map(r=>r.id.slice(6))),sites=sortedSites.filter(site=>matching.has(site.id));
 const groups=Object.groupBy(sites,site=>getPublicSiteName(site.name).charAt(0).toUpperCase());
 return <><form action="/places" method="get" className="directory-search" role="search" aria-label="Search all places"><label className="directory-query" htmlFor="directory-query"><span>Find a place</span><input id="directory-query" type="search" name="q" defaultValue={query} placeholder="Name, EPA or DEC number, county, or topic"/></label><button type="submit">Search</button>{query&&<Link href="/places">Clear search</Link>}</form><p aria-live="polite">{sites.length} of {featuredSites.length} places{sites.length===0?" — try another name or agency number.":""}</p><nav className="places-alphabet" aria-label="Place index letters">{Object.keys(groups).map(letter=><a key={letter} href={`#letter-${letter}`}>{letter}</a>)}</nav><div className="places-groups">{Object.entries(groups).map(([letter,places])=><section key={letter} id={`letter-${letter}`}><h2>{letter}</h2><div>{places?.map(site=><Link key={site.id} href={`/sites/${site.id}`}><strong>{getPublicSiteName(site.name)}</strong><span>{site.municipality} · {site.county} County · {categoryLabels[site.category]}</span></Link>)}</div></section>)}</div></>;
}
