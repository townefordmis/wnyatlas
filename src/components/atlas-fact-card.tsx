"use client";
import Link from "next/link";
import { ShareControl } from "@/components/share-control";
import { useState } from "react";
import { dailyFactIndex, type AtlasFact } from "@/lib/daily-facts";
export function AtlasFactCard({facts,day,compact=false}:{facts:AtlasFact[];day:string;compact?:boolean}){
 const [index,setIndex]=useState(()=>dailyFactIndex(facts.length,day));
 const fact=facts[index];if(!fact)return null;
 if(compact)return <section className="atlas-fact homepage-discovery" id="did-you-know" aria-labelledby="fact-title">
  <h2 className="homepage-fact-heading" id="fact-title">Did you know?</h2>
  <div className="homepage-fact-copy" aria-live="polite" aria-atomic="true"><p>{fact.text}</p><p className="fact-limitation">{fact.limitation}</p></div>
  <div className="homepage-fact-actions"><Link className="homepage-story-link" href={fact.href}>{fact.linkLabel}</Link>{facts.length>1&&<button type="button" onClick={()=>setIndex(i=>(i+1)%facts.length)}>Another fact</button>}
   <details className="homepage-fact-evidence" key={fact.id}><summary>Source &amp; share</summary><div><p><a href={fact.sourceDocumentUrl??fact.sourceUrl}>{fact.sourceTitle} ↗</a></p><p><Link href={`/discoveries/${fact.id}`}>Open this discovery and its evidence →</Link></p><ShareControl path={`/discoveries/${fact.id}`} title={fact.title??fact.text} discovery/></div></details>
  </div>
 </section>;
 return <section className="atlas-fact" id="did-you-know" aria-labelledby="fact-title"><h2 id="fact-title">Did you know?</h2><div aria-live="polite" aria-atomic="true"><p>{fact.text}</p><p className="fact-limitation">{fact.limitation}</p><p><Link href={fact.href}>{fact.linkLabel}</Link><br/><a href={fact.sourceDocumentUrl??fact.sourceUrl}>{fact.sourceTitle} ↗</a></p></div><p><Link href={`/discoveries/${fact.id}`}>Open this discovery and its evidence →</Link></p><ShareControl key={fact.id} path={`/discoveries/${fact.id}`} title={fact.title??fact.text} discovery />{facts.length>1&&<button type="button" onClick={()=>setIndex(i=>(i+1)%facts.length)}>Another fact</button>}</section>;
}
