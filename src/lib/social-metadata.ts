import type {Metadata} from "next";
import {publicShareUrl,PUBLIC_ORIGIN} from "@/lib/sharing";
export function socialMetadata(title:string,description:string,path:string,imagePath:string):Metadata{const url=publicShareUrl(path),image={url:PUBLIC_ORIGIN+imagePath,width:1200,height:630,alt:`${title} — WNYAtlas`};return {openGraph:{type:"article",url,title:`${title} | WNYAtlas`,description,images:[image]},twitter:{card:"summary_large_image",title:`${title} | WNYAtlas`,description,images:[{url:image.url,alt:image.alt}]}};}
