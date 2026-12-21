import type {Metadata} from "next";
import {SiteHeader} from "@/components/site-header";
import {ArchiveDirectory,type DirectoryParams} from "@/components/archive-directory";
export const metadata:Metadata={title:"Search the Atlas",robots:{index:false,follow:true}};
export default async function SearchPage({searchParams}:{searchParams:Promise<DirectoryParams>}){return <main><SiteHeader/><section className="archive-page discovery-search-page"><p className="eyebrow">Find a familiar place</p><h1>Search the Atlas</h1><ArchiveDirectory params={await searchParams}/></section></main>;}
