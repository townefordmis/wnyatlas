"use client";
import {useId,useRef,useState,useSyncExternalStore} from "react";
import {facebookShareUrl,publicShareUrl} from "@/lib/sharing";
const subscribe=()=>()=>{};
export function ShareControl({path,title,discovery=false}:{path:string;title:string;discovery?:boolean}){
 const url=publicShareUrl(path),id=useId(),field=useRef<HTMLInputElement>(null),[status,setStatus]=useState("");
 const ready=useSyncExternalStore(subscribe,()=>true,()=>false),native=useSyncExternalStore(subscribe,()=>typeof navigator.share==="function",()=>false);
 async function copy(){try{await navigator.clipboard.writeText(url);setStatus("Link copied.");}catch{setStatus("Select the link below and copy it manually.");field.current?.focus();field.current?.select();}}
 async function share(){try{await navigator.share({title,url});setStatus("");}catch(error){if(error instanceof Error&&error.name==="AbortError"){setStatus("");return;}setStatus("Sharing is unavailable. Copy the link below instead.");}}
 return <details className="share-control" onKeyDown={e=>{if(e.key==="Escape"){e.currentTarget.open=false;e.currentTarget.querySelector("summary")?.focus();}}}><summary>{discovery?"Share this discovery":"Share this story"} <span aria-hidden="true">↗</span></summary><div className="share-panel"><p>Share the public link to this {discovery?"discovery":"story"} and its evidence.</p><div className="share-actions"><button type="button" disabled={!ready} onClick={copy}>Copy link</button><a href={facebookShareUrl(path)} target="_blank" rel="noopener noreferrer">Share on Facebook ↗</a>{native&&<button type="button" onClick={share}>More sharing options</button>}</div><label htmlFor={id}>Public {discovery?"discovery":"story"} link</label><input id={id} ref={field} readOnly value={url} onFocus={e=>e.currentTarget.select()}/><p role="status" aria-live="polite">{status}</p></div></details>;
}
