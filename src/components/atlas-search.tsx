"use client";
import Link from "next/link";
import {useEffect,useId,useRef,useState,useSyncExternalStore} from "react";
import {useRouter} from "next/navigation";
import {useArchiveSearch} from "@/components/use-archive-search";
const subscribe=()=>()=>{};
export function AtlasSearch({prominent=false,showExamples=true,query:controlledQuery,onQueryChange}:{prominent?:boolean;showExamples?:boolean;query?:string;onQueryChange?:(query:string)=>void}){
 const id=useId(),input=useRef<HTMLInputElement>(null),router=useRouter();
 const [localQuery,setLocalQuery]=useState(""),[focused,setFocused]=useState(false),[active,setActive]=useState(-1);
 const query=controlledQuery??localQuery,setQuery=onQueryChange??setLocalQuery,search=useArchiveSearch(query);
 const ready=useSyncExternalStore(subscribe,()=>true,()=>false);
 useEffect(()=>{const field=input.current;if(!field||field.value===query)return;if(document.activeElement===field){queueMicrotask(()=>{setQuery(field.value);setFocused(true);});}else field.value=query;},[query,setQuery]);
 const open=focused&&query.trim().length>=2;
 return <form data-search-ready={ready?"true":"false"} className={`discovery-search${prominent?" discovery-search-prominent":""}`} role="search" action="/search" method="get" onFocus={()=>setFocused(true)} onBlur={event=>{if(event.relatedTarget&&!event.currentTarget.contains(event.relatedTarget))setFocused(false);}} onKeyDown={event=>{
  if(event.key==="Escape"){event.preventDefault();setFocused(false);setActive(-1);input.current?.focus();}
  if(event.key==="ArrowDown"||event.key==="ArrowUp"){event.preventDefault();setFocused(true);const next=event.key==="ArrowDown"?Math.min(active+1,search.results.length-1):Math.max(-1,active-1);setActive(next);if(next>=0)document.getElementById(id+"-option-"+next)?.scrollIntoView({block:"nearest"});}
  if(event.key==="Enter"&&open&&active>=0&&search.results[active]){event.preventDefault();const href=search.results[active].href;if(href.startsWith("/"))router.push(href);else window.location.assign(href);setFocused(false);}
 }}><label className={prominent?"":"visually-hidden"} htmlFor={id}>{prominent?"Find a place, company, town or address":"Search all of WNY Atlas"}</label><div className="discovery-search-field"><input ref={input} id={id} name="q" type="search" role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls={id+"-results"} aria-activedescendant={active>=0&&open?id+"-option-"+active:undefined} placeholder={prominent?"Try Hamburg":"Search the atlas"} defaultValue={query} onChange={event=>{setQuery(event.target.value);setActive(-1);setFocused(true);}} autoComplete="off"/><button type="submit" aria-label="Search the atlas">Search <span aria-hidden="true">↗</span></button></div>
 {prominent&&showExamples&&<p className="search-examples">Try a school name, street, chemical or cleanup number. <Link href="/search?q=Waterfront+School">Waterfront School</Link> · <Link href="/search?q=Tapestry">Tapestry</Link> · <Link href="/search?q=C915279">C915279</Link></p>}
 {open&&<div className="discovery-results archive-suggestions"><p role="status" aria-live="polite">{search.status==="loading"?"Searching the published archive…":search.error?"Search is unavailable right now.":`${search.total} matching records and sources`}</p>
 {search.error?<p>{search.error==="index-version"?"The archive has been updated. Submit your search to use the current version.":"Submit to try the full search, or browse groups."} <Link href="/groups">Browse groups</Link></p>:<><ul role="listbox" id={id+"-results"}>{search.results.map((hit,index)=><li role="none" key={hit.id}><Link id={id+"-option-"+index} role="option" aria-selected={index===active} href={hit.href} onPointerDown={event=>event.preventDefault()} onClick={()=>setFocused(false)}><strong>{hit.title}</strong><small>{hit.reason} · {hit.municipalities.join(" · ")||hit.type}</small>{hit.evidenceStatus&&<small>{hit.evidenceStatus.replaceAll("-"," ")}</small>}{hit.type==="school"&&<small>School and neighboring cleanup properties remain distinct.</small>}</Link></li>)}</ul>{search.status==="ready"&&!search.results.length&&<p>We haven’t found a matching record yet. {search.correction&&<>Did you mean <Link href={`/search?q=${encodeURIComponent(search.correction)}`}>{search.correction}</Link>?</>} <Link href="/groups">Browse groups</Link>. Missing coverage does not establish environmental conditions.</p>}</>}
 <Link className="discovery-all-results" href={`/search?q=${encodeURIComponent(query)}`}>See all results for “{query}” →</Link></div>}
 </form>;
}
