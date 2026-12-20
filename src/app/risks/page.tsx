import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
export const metadata: Metadata = {"title":"Exposure pathways","description":"Read the Atlas guide to airborne exposure, its evidence and limitations.","alternates":{"canonical":"/risks"}};
export default function IndexPage(){return <main className="index-page"><SiteHeader/><article className="methodology-page"><p className="eyebrow">Explore the Atlas</p><h1>Exposure pathways</h1><p>Read the Atlas guide to airborne exposure, its evidence and limitations.</p><ul>{[["Airborne exposure","/risks/airborne-exposure"],["Health research","/health"]].map(([label,href])=><li key={href}><Link href={href}>{label}</Link></li>)}</ul></article></main>;}
