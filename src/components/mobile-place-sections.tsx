"use client";
export type JumpLink={href:string;label:string};
export function MobilePlaceSections({links}:{links:JumpLink[]}){return <details className="mobile-place-sections" onKeyDown={e=>{if(e.key==="Escape"){e.currentTarget.open=false;e.currentTarget.querySelector("summary")?.focus();}}}><summary>Jump to section</summary><nav aria-label="All place sections"><ol>{links.map(link=><li key={link.href}><a href={link.href} onClick={e=>{const details=e.currentTarget.closest("details");if(details)details.open=false;}}>{link.label}</a></li>)}</ol></nav></details>;}
