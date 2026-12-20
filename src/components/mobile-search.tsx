"use client";
import {useRef} from "react";
import {AtlasSearch} from "@/components/atlas-search";
export function MobileSearch({query,onQueryChange}:{query:string;onQueryChange:(query:string)=>void}){const element=useRef<HTMLDetailsElement>(null);return <details className="mobile-search" ref={element} onToggle={e=>{if(e.currentTarget.open)e.currentTarget.querySelector("input")?.focus();}} onKeyDown={e=>{if(e.key==="Escape"){e.stopPropagation();e.currentTarget.open=false;e.currentTarget.querySelector("summary")?.focus();}}}><summary>Search</summary><div><AtlasSearch query={query} onQueryChange={onQueryChange}/></div></details>;}
