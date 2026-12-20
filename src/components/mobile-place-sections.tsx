"use client";
export type JumpLink={href:string;label:string;group?:string};
export function MobilePlaceSections({links}:{links:JumpLink[]}){
  const groups = [...new Set(links.map(link => link.group ?? "Sections"))];
  return <details className="mobile-place-sections" onKeyDown={event=>{
    if(event.key === "Escape"){
      event.currentTarget.open=false;
      event.currentTarget.querySelector("summary")?.focus();
    }
  }}>
    <summary>Jump to section</summary>
    <nav aria-label="All place sections">{groups.map(group => <div key={group}>
      <p className="eyebrow">{group}</p>
      <ol>{links.filter(link => (link.group ?? "Sections") === group).map(link => <li key={link.href}>
        <a href={link.href} onClick={event=>{
          const details=event.currentTarget.closest("details");
          if(details) details.open=false;
        }}>{link.label}</a>
      </li>)}</ol>
    </div>)}</nav>
  </details>;
}
