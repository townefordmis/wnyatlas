"use client";
import {useEffect,useState} from "react";
import {archiveVersion} from "@/data/generated/archive-version";
import type {ArchiveHit} from "@/lib/archive-types";
type Reply={query:string;version:string;results:ArchiveHit[];total:number;ids?:string[];correction?:string|null;error?:string};
export function useArchiveSearch(query:string,{type,mode,minimum=2}:{type?:string;mode?:"ids";minimum?:number}={}){
 const [reply,setReply]=useState<Reply|null>(null),q=query.trim();
 useEffect(()=>{if(q.length<minimum)return;const controller=new AbortController();const timer=setTimeout(()=>{const params=new URLSearchParams({q,v:archiveVersion});if(type)params.set("type",type);if(mode)params.set("mode",mode);fetch(`/api/search?${params}`,{signal:controller.signal}).then(async r=>{const value=await r.json();if(!r.ok)throw Error(value.error??"unavailable");return value;}).then(value=>{if(!controller.signal.aborted)setReply({...value,query:q});}).catch(error=>{if(!controller.signal.aborted)setReply({query:q,version:archiveVersion,results:[],total:0,error:error.message});});},80);return()=>{clearTimeout(timer);controller.abort();};},[q,type,mode,minimum]);
 return {results:reply?.query===q?reply.results:[],total:reply?.query===q?reply.total:0,ids:reply?.query===q?reply.ids:undefined,correction:reply?.query===q?reply.correction:null,error:reply?.query===q?reply.error:undefined,status:q.length<minimum?"idle":reply?.query===q?reply.error?"error":"ready":"loading"};
}
