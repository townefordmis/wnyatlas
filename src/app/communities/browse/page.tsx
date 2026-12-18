import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import directory from "@/data/community-directory.json";
import { featuredSites } from "@/data/featured-sites";
import { SiteHeader } from "@/components/site-header";
export const metadata:Metadata={title:"Community records",alternates:{canonical:"/communities/browse"},robots:{index:false,follow:true}};
export default async function CommunityResults({searchParams}:{searchParams:Promise<{community?:string;legacy?:string;regional?:string}>}){
 const query=await searchParams,c=directory.communities.find(c=>c.id===query.community),legacy=directory.crosswalk.find(c=>c.label===query.legacy);
 if(c?.guide)redirect(c.guide);
 const regional=new Set(directory.crosswalk.filter(c=>c.unresolvedIds.length||c.reviewReason||/\/| and |,|corridor|Niagara River/.test(c.label)).flatMap(c=>c.originalIds));
 const records=legacy?featuredSites.filter(s=>legacy.originalIds.includes(s.id)):c?featuredSites.filter(s=>c.associations.some(a=>a.id===s.id)):query.regional?featuredSites.filter(s=>regional.has(s.id)):[];
 return <main className="communities-page"><SiteHeader/><header className="community-hero"><p className="eyebrow">Explore the original evidence</p><h1>{legacy?legacy.label:c?c.name:query.regional?"Regional and multi-community records":"Choose a community"}</h1><p>{legacy?"This is the exact original location-label result set. Its wording is retained without treating it as a verified municipal boundary.":directory.method}</p><Link href="/#communities">← Choose another community</Link>{legacy&&<p><Link href={`/?community=${encodeURIComponent(legacy.label)}#map`}>Open the original saved map filter →</Link></p>}{c&&<p>Municipal identification and boundary: <a href={c.source}>U.S. Census Bureau</a>. This is a filtered research list; a dedicated community guide has not yet been written.</p>}</header><section className="community-section"><h2>{records.length} documented records</h2><ul className="community-result-list">{records.map(s=><li key={s.id} data-site-id={s.id}><h3><Link href={`/sites/${s.id}`}>{s.name}</Link></h3><p>{s.municipality} · {s.county} County{c&&` · ${c.associations.find(a=>a.id===s.id)?.status}`}</p><p>{s.summary}</p></li>)}</ul>{!records.length&&<p><Link href="/#communities">Choose a municipality</Link> or <Link href="/communities/browse?regional=1">explore regional records</Link>.</p>}</section><section className="community-section"><h2>Original location labels</h2><p>All previous options remain available, including ambiguous names and combined places.</p><ul>{directory.crosswalk.map(c=><li key={c.label}><Link href={c.legacyHref}>{c.label}</Link></li>)}</ul></section></main>;
}
