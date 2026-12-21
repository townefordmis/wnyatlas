import fs from "node:fs";
import path from "node:path";
import {archiveVersion} from "@/data/generated/archive-version";
import type {ArchiveIndex,ArchiveFilters} from "./archive-types";
import {searchArchive,archiveCorrection} from "@/lib/archive-matching";
let cached:ArchiveIndex|undefined;
export function getArchiveIndex():ArchiveIndex {
  if(!cached){
    const index=JSON.parse(fs.readFileSync(path.join(process.cwd(),"src/data/generated/archive-index.json"),"utf8")) as ArchiveIndex;
    if(index.version!==archiveVersion)throw Error("Search index and pages do not match. Rebuild them together.");
    cached=index;
  }
  return cached;
}
export function archiveResults(query:string,filters:ArchiveFilters={}){return searchArchive(getArchiveIndex(),query,filters);}
export function searchResponse(query:string,filters:ArchiveFilters={}){
  const data=getArchiveIndex(),results=searchArchive(data,query,filters);
  return {version:data.version,total:results.length,results,correction:query&&!results.length?archiveCorrection(data,query):null};
}
