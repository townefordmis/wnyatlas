import { createHash } from "node:crypto";
import { atlasFacts } from "@/data/atlas-facts";
import { featuredSites } from "@/data/featured-sites";
import { eligibleFacts, westernNewYorkDay } from "@/lib/daily-facts";
import { AtlasFactCard } from "@/components/atlas-fact-card";
export function AtlasFact({compact=false}:{compact?:boolean}={}){const day=westernNewYorkDay(new Date());const facts=eligibleFacts(atlasFacts,day).filter(f=>{const record=featuredSites.find(s=>s.id===f.recordId);return record&&record.sources?.some(s=>s.url===f.sourceUrl)&&createHash("sha256").update(JSON.stringify(record)).digest("hex")===f.recordRevision;});return <AtlasFactCard facts={facts} day={day} compact={compact}/>;}
