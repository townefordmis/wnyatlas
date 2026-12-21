import {archiveResults} from "@/lib/archive-server";
import type {ArchiveHit} from "@/lib/archive-types";
export type DiscoveryResult=ArchiveHit;
export function discoveryResults(query:string):DiscoveryResult[]{return query.trim()?archiveResults(query):[];}
