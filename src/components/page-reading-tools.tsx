"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import researchSocial from "@/data/research-social-catalog.json";
import {ShareControl} from "@/components/share-control";

type Section = { id: string; title: string };
export function PageReadingTools() {
  const pathname = usePathname();
  // The key gives every route its own disclosure and section list.
  return pathname === "/" ? null : <ReadingTools key={pathname} />;
}
function ReadingTools() {
  const pathname=usePathname(),article=researchSocial.find(a=>a.path===pathname);
  const container = useRef<HTMLDivElement>(null), [sections, setSections] = useState<Section[]>([]);
  useEffect(() => {
    const main = container.current?.closest("main"); if (!main) return;
    if (main.querySelector(".research-section-nav, .story-section-nav, .record-jumps, .pilot-jumps")) return;
    const headings = [...main.querySelectorAll<HTMLElement>("h2")].filter((heading) => !heading.closest(".discovery-header, .page-reading-tools, .story-evidence, a, button") && !heading.querySelector("a") && !heading.closest("[hidden]"));
    const result: Section[] = [];
    for (const [index, heading] of headings.entries()) {
      const text = heading.textContent?.trim(); if (!text) continue;
      // Preserve all existing section IDs. Only add namespaced targets where
      // a heading has none; original anchors remain untouched.
      if (!heading.id) { const slug = text.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90); let id = `reading-section-${slug || index + 1}`; while (document.getElementById(id)) id += "-heading"; heading.id = id; }
      result.push({ id: heading.id, title: text });
    }
    queueMicrotask(() => setSections(result));
    // Newly generated deep links are ready after hydration. Existing links
    // continue to work in the server HTML and without JavaScript.
    if (location.hash.startsWith("#reading-section-")) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) { target.scrollIntoView({ block: "start" }); target.tabIndex = -1; target.focus({ preventScroll: true }); }
    }
  }, []);
  return <div className="page-reading-tools" ref={container}>
    {article&&<ShareControl path={article.path} title={article.title}/>}
    <div className="reading-tool-links"><button type="button" onClick={()=>window.history.back()}>← Previous page</button><Link href="/#map">← Back to map</Link><Link href="/places">Browse places</Link><Link href="/methodology">Evidence standards</Link><a href="#corrections">Corrections</a></div>
    {sections.length > 0 && <details className="reading-contents" onKeyDown={(event) => { if (event.key === "Escape") { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }}><summary>On this page <span>{sections.length} sections</span></summary><nav aria-label="Page contents"><ol>{sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol></nav></details>}
  </div>;
}
