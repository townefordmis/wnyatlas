"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useNearbySearch } from "@/components/nearby-search-context";
const InteractiveMap = dynamic(() => import("@/components/atlas-map").then((module) => module.AtlasMap), { ssr: false, loading: () => <p className="map-loading" role="status">Opening the full map and research controls…</p> });
const mapAnchors = new Set(["map", "nearby", "sites", "map-heading", "atlas-search", "atlas-county", "atlas-category", "atlas-evidence"]);
export function LazyAtlasMap({ children }: { children: React.ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);
  const { setOrigin } = useNearbySearch();
  const [active, setActive] = useState(false), [community, setCommunity] = useState("");
  useEffect(() => {
    function reveal() { const hash = decodeURIComponent(location.hash.slice(1)); const params = new URLSearchParams(location.search); if (mapAnchors.has(hash) || params.get("map") === "canalside") { if (params.get("map") === "canalside") setOrigin(null); setCommunity(params.get("community") ?? ""); if (details.current) details.current.open = true; setActive(true); } }
    queueMicrotask(reveal); window.addEventListener("hashchange", reveal); window.addEventListener("popstate", reveal);
    return () => { window.removeEventListener("hashchange", reveal); window.removeEventListener("popstate", reveal); };
  }, [setOrigin]);
  return <details className="discovery-full-map" id="map" ref={details} onToggle={(event) => { if (event.currentTarget.open) setActive(true); }}><summary><span><strong>Explore the full map</strong><small>All places, county filters and original research layers</small></span><span aria-hidden="true">↗</span></summary>{active ? <InteractiveMap initialCommunity={community} /> : children}</details>;
}
