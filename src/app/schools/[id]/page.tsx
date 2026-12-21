import { ExploreNext } from "@/components/explore-next";
import { StoryOpening } from "@/components/story-opening";
import { schoolSearchLocations } from "@/data/school-search-locations";
import { DatedEvidence } from "@/components/dated-evidence";
import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {buffaloSchoolCampuses} from "@/data/buffalo-school-research";
import {schoolTitle} from "@/lib/archive-metadata";
import {SiteHeader} from "@/components/site-header";
import {SchoolCampusRecord} from "@/components/school-campus-record";
import {ShareControl} from "@/components/share-control";
import {socialMetadata} from "@/lib/social-metadata";
type Props={params:Promise<{id:string}>};
export function generateStaticParams(){return buffaloSchoolCampuses.map(c=>({id:c.id}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {id}=await params,c= buffaloSchoolCampuses.find(c=>c.id===id);if(!c)return {};return {title:schoolTitle(c),description:`${c.address}, ${c.city}. Documented school property history and separate nearby-site evidence.`,alternates:{canonical:`/schools/${id}`},...socialMetadata(schoolTitle(c),`School history at ${c.address}, ${c.city}. Nearby cleanup records do not establish current exposure.`,`/schools/${id}`,`/social/schools/${id}`)};}
export default async function SchoolPage({params}:Props){const {id}=await params,campus=buffaloSchoolCampuses.find(c=>c.id===id);if(!campus)notFound();const title=schoolTitle(campus);return <main className="index-page"><SiteHeader currentLabel={title}/><article className="phase-four-school"><p className="eyebrow">Schools &amp; Daycares · Published campus record</p><h1>{title}</h1><p>{campus.address}, {campus.city}, NY {campus.zip}</p><p>Read the school’s documented history and the evidence for each separate property relationship. A nearby cleanup site does not establish contamination at a school. Historical findings do not establish present exposure.</p>{id==="140600010119"&&<StoryOpening story="waterfront-school"/>}<nav aria-label="School record"><a href="#campus-record">History and evidence</a><Link href={`/research/schools-industrial-sites#school-${id}`}>School map and original research</Link><Link href="/groups/schools-daycares">Browse schools</Link></nav><ShareControl path={`/schools/${id}`} title={title}/><div id="campus-record"><SchoolCampusRecord campus={campus} headingLevel={2} showFullRecordLink={false}/></div>{campus.address==="95 FOURTH ST"&&<DatedEvidence section="4" id="school-investigation"/>}{schoolSearchLocations[id]&&<p>County reference: <a href={schoolSearchLocations[id].sourceUrl}>{schoolSearchLocations[id].sourceLabel}</a>.</p>}<section><h2>Record identifiers</h2><ul>{campus.schools.map(s=><li key={s.sedCode}>{s.name} · New York State Education Department (NYSED) {s.sedCode}</li>)}</ul><p>The identifiers distinguish institutions. Separate cleanup properties and their agency numbers retain their own linked records above.</p></section><p><Link href="/research/schools-industrial-sites#school-method">How school evidence is classified →</Link></p>{id==="140600010119"&&<ExploreNext story="waterfront-school"/>}</article></main>;}
