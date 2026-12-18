"use client";
import Link from "next/link";
import { useState } from "react";
import { dailyFactIndex, type AtlasFact } from "@/lib/daily-facts";
export function AtlasFactCard({facts,day}:{facts:AtlasFact[];day:string}){
 const [index,setIndex]=useState(()=>dailyFactIndex(facts.length,day));
 const fact=facts[index];if(!fact)return null;
 return <section className="atlas-fact" id="did-you-know" aria-labelledby="fact-title"><h2 id="fact-title">Did you know?</h2><div aria-live="polite" aria-atomic="true"><p>{fact.text}</p><p className="fact-limitation">{fact.limitation}</p><p><Link href={fact.href}>{fact.linkLabel}</Link><br/><a href={fact.sourceUrl}>{fact.sourceTitle} ↗</a></p></div>{facts.length>1&&<button type="button" onClick={()=>setIndex(i=>(i+1)%facts.length)}>Another fact</button>}</section>;
}
