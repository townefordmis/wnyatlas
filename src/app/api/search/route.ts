import {getArchiveIndex,searchResponse} from "@/lib/archive-server";
import type {ArchiveFilters,ArchiveType} from "@/lib/archive-types";
export const dynamic="force-dynamic";
export function GET(request:Request){
  const p=new URL(request.url).searchParams,index=getArchiveIndex(),query=p.get("q")??"",version=p.get("v");
  if(version&&version!==index.version)return Response.json({error:"index-version",version:index.version},{status:409,headers:{"Cache-Control":"no-store"}});
  if(query.length>1000)return Response.json({error:"query-length",message:"Use 1000 characters or fewer."},{status:400});
  const filters:ArchiveFilters={group:p.get("group")??undefined,county:p.get("county")??undefined,municipality:p.get("municipality")??undefined,type:(p.get("type")??undefined) as ArchiveType|undefined};
  const response=searchResponse(query,filters);
  if(p.get("mode")==="ids")return Response.json({version:index.version,total:response.total,ids:response.results.filter(r=>r.type==="place").map(r=>r.id.slice(6))},{headers:{"Cache-Control":"no-store"}});
  const limit=Math.min(50,Math.max(1,Number(p.get("limit"))||8));
  return Response.json({...response,results:response.results.slice(0,limit).map(({sections,...result})=>({...result,sectionCount:sections.length}))},{headers:{"Cache-Control":"no-store"}});
}
