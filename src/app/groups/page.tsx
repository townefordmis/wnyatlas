import type {Metadata} from "next";
import Link from "next/link";
import {SiteHeader} from "@/components/site-header";
import {archiveGroups} from "@/lib/archive-groups";
import {getArchiveIndex} from "@/lib/archive-server";
export const metadata:Metadata={title:"Browse groups",description:"Twelve ways to explore the published WNY Atlas archive.",alternates:{canonical:"/groups"}};
export const dynamic="force-dynamic";
export default function GroupsPage(){const index=getArchiveIndex();return <main><SiteHeader/><section className="archive-page"><p className="eyebrow">Find a familiar place</p><h1>Browse groups</h1><p>Explore the same published records used by search. A record can belong to more than one group. These are reading groups, not findings about contamination or exposure.</p><div className="archive-group-grid">{archiveGroups.map(g=><Link className="archive-group-card" key={g.id} href={`/groups/${g.id}`}><h2>{g.title}</h2><p>{g.description}</p><span>{index.records.filter(r=>r.type!=="source"&&r.type!=="group"&&r.groups.includes(g.id)).length} records →</span></Link>)}</div><p><Link href="/search">Search all of WNY Atlas →</Link> · <Link href="/places">Original Places A–Z →</Link></p></section></main>;}
