import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {archiveGroups} from "@/lib/archive-groups";
import {SiteHeader} from "@/components/site-header";
import {ArchiveDirectory,type DirectoryParams} from "@/components/archive-directory";
type Props={params:Promise<{slug:string}>;searchParams:Promise<DirectoryParams>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params,g=archiveGroups.find(g=>g.id===slug);return g?{title:g.title,description:g.description,alternates:{canonical:`/groups/${slug}`}}:{};}
export default async function GroupPage({params,searchParams}:Props){const {slug}=await params,g=archiveGroups.find(g=>g.id===slug);if(!g)notFound();return <main><SiteHeader/><section className="archive-page"><p className="eyebrow"><Link href="/groups">Browse groups</Link></p><h1>{g.title}</h1><p>{g.description}</p>{slug==="schools-daycares"&&<p className="archive-coverage-note">Coverage includes the existing published school campuses and research. A separate daycare inventory has not been established. Some school addresses use a mailing town; town filters use the existing verified boundaries, and search also checks published addresses. Absence from this group is not evidence of safety or contamination.</p>}{slug==="interactive-map"&&<p><Link className="archive-map-link" href="/#map">Open the interactive map →</Link> This list covers the main map’s place markers. School and research maps remain linked from their own records.</p>}{slug==="chemicals-pfas"&&<p><Link href="/research/pollution-on-store-shelves">Everyday products and the original Store Shelves research →</Link></p>}<ArchiveDirectory group={g} params={await searchParams}/></section></main>;}
