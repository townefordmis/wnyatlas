"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MobileSearch } from "@/components/mobile-search";
import { AtlasSearch } from "@/components/atlas-search";
import { PageReadingTools } from "@/components/page-reading-tools";
import { previewNavigation } from "@/data/preview-navigation";
import { featuredSites } from "@/data/featured-sites";
import { getPublicSiteName } from "@/lib/site-name";
const routeLabels: Record<string, string> = { communities: "Communities", sites: "Places", research: "Research", trails: "Connected Stories", accountability: "Accountability", "radiological-industry-fill": "Radiological research" };
export function SiteHeader({ currentLabel }: { currentLabel?: string } = {}) {
  const pathname = usePathname(), header = useRef<HTMLElement>(null);
  const [headerQuery,setHeaderQuery]=useState("");
  const segments = pathname.split("/").filter(Boolean);
  const pageSearch = pathname === "/search" ? "results-query" : pathname === "/places" ? "directory-query" : pathname.startsWith("/groups/") ? "archive-query" : null;
  useEffect(() => { function closeOutside(event: PointerEvent) { if (!header.current?.contains(event.target as Node)) header.current?.querySelectorAll("details[open]").forEach((element) => element.removeAttribute("open")); } document.addEventListener("pointerdown", closeOutside); return () => document.removeEventListener("pointerdown", closeOutside); }, []);
  function closeMenus() { header.current?.querySelectorAll("details[open]").forEach((element) => element.removeAttribute("open")); }
  function groups() { return previewNavigation.map((group) => <details className="discovery-nav-group" key={group.label}><summary>{group.label}<span aria-hidden="true">⌄</span></summary><div className="discovery-nav-links">{group.items.map(([label, href]) => <Link href={href} key={`${label}-${href}`} onClick={closeMenus} aria-current={pathname !== "/" && href.split(/[?#]/)[0] === pathname ? "page" : undefined}>{label}<span aria-hidden="true">↗</span></Link>)}{group.label === "Explore the Map" && <Link href="/communities" onClick={closeMenus}>Community guides<span aria-hidden="true">↗</span></Link>}</div></details>); }
  return <><header id="main-navigation" className="discovery-header" ref={header} onKeyDown={(event) => { if (event.key !== "Escape") return; const open = (event.target as HTMLElement).closest("details[open]") as HTMLDetailsElement | null; if (open) { open.open = false; open.querySelector("summary")?.focus(); event.stopPropagation(); } }}>
    <Link className="brand" href="/" aria-label="WNYAtlas home"><span className="brand-mark">WNY</span><span>ATLAS<small>Western New York</small></span></Link>
    <nav className="discovery-desktop-nav phase-four-desktop-nav" aria-label="Main navigation"><Link href="/#map">Map</Link><Link href="/places">Places A–Z</Link><Link href="/groups">Groups</Link><Link href="/research">Research</Link><Link href="/updates">Updates</Link><details className="discovery-nav-group"><summary>More</summary><div className="discovery-nav-links">{groups()}</div></details></nav>
    <div id="site-search" className="discovery-header-search">{pathname === "/" ? <a className="discovery-search-jump" href="#home-search" onClick={event => { const field = document.querySelector<HTMLInputElement>("#home-search input"); if (field) { event.preventDefault(); field.focus({preventScroll:true}); field.scrollIntoView({block:"center",behavior:"instant"}); } }}>Search <span aria-hidden="true">⌕</span></a> : pageSearch ? <a className="discovery-search-jump" href={`#${pageSearch}`} onClick={event => { const field = document.getElementById(pageSearch); if (field) { event.preventDefault(); field.focus({preventScroll:true}); field.scrollIntoView({block:"center",behavior:"instant"}); } }}>Search <span aria-hidden="true">⌕</span></a> : <div><AtlasSearch query={headerQuery} onQueryChange={setHeaderQuery}/><MobileSearch query={headerQuery} onQueryChange={setHeaderQuery}/></div>}</div>
    <Link className="phase-four-groups-shortcut" href="/groups">Groups</Link><details className="discovery-mobile-nav"><summary>Menu <span aria-hidden="true">☰</span></summary><nav aria-label="Mobile navigation"><Link href="/groups">Browse all twelve groups →</Link>{groups()}</nav></details>
  </header>{segments.length > 1 && <nav className="site-breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span>{segments.map((segment, index) => { const current = index === segments.length - 1, site = current ? featuredSites.find((site) => site.id === segment) : undefined, href = `/${segments.slice(0, index + 1).join("/")}`; return <span className="breadcrumb-item" key={href}>{current ? <span aria-current="page">{currentLabel ?? (site ? getPublicSiteName(site.name) : routeLabels[segment] ?? segment.replaceAll("-", " "))}</span> : <Link href={href}>{routeLabels[segment] ?? segment.replaceAll("-", " ")}</Link>}{!current && <span aria-hidden="true">/</span>}</span>; })}</nav>}<PageReadingTools /></>;
}
