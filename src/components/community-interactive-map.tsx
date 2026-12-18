"use client";
import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import { communityBounds, type CommunityGeometry } from "@/lib/community-geography";
import type { CommunityMapPoint } from "@/components/community-map";
export function CommunityInteractiveMap({ geometry, points }: { geometry: CommunityGeometry; points: CommunityMapPoint[] }) {
  const container = useRef<HTMLDivElement>(null), map = useRef<maplibregl.Map | null>(null), markers = useRef<maplibregl.Marker[]>([]);
  const [nearby, setNearby] = useState(false), [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!container.current) return;
    maplibregl.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
    const instance = new maplibregl.Map({ container: container.current, bounds: communityBounds(geometry), fitBoundsOptions: { padding: 30 }, cooperativeGestures: true, maxZoom: 17, style: { version: 8, sources: { base: { type: "raster", tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"], tileSize: 256, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>' }, boundary: { type: "geojson", data: { type: "Feature", properties: {}, geometry } } }, layers: [{ id: "base", type: "raster", source: "base" }, { id: "municipal-fill", type: "fill", source: "boundary", paint: { "fill-color": "#277d78", "fill-opacity": .1 } }, { id: "municipal-outline", type: "line", source: "boundary", paint: { "line-color": "#155f5b", "line-width": 3 } }] } });
    map.current = instance; instance.addControl(new maplibregl.NavigationControl(), "top-right"); instance.on("error", () => setFailed(true));
    for (const point of points) {
      const link = document.createElement("a"); link.href = `/sites/${point.id}`; link.className = `community-pin is-${point.kind}`; link.dataset.kind = point.kind; link.title = point.name; link.setAttribute("aria-label", `${point.name} · ${point.kind} location · open record`); if (point.kind === "nearby") link.style.display = "none";
      markers.current.push(new maplibregl.Marker({ element: link }).setLngLat(point.coordinates).addTo(instance));
    }
    return () => { markers.current.forEach((marker) => marker.remove()); markers.current = []; instance.remove(); map.current = null; };
  }, [geometry, points]);
  useEffect(() => {
    markers.current.forEach((marker) => { const element = marker.getElement(); if (element.dataset.kind === "nearby") element.style.display = nearby ? "" : "none"; });
    if (nearby && map.current) {
      const bounds = new maplibregl.LngLatBounds(...communityBounds(geometry));
      points.filter((point) => point.kind === "nearby").forEach((point) => bounds.extend(point.coordinates));
      map.current.fitBounds(bounds, { padding: 35, duration: 0 });
    } else map.current?.fitBounds(communityBounds(geometry), { padding: 30, duration: 0 });
  }, [nearby, geometry, points]);
  return <><div className="community-interactive-canvas" ref={container} aria-label="Interactive municipal boundary and Atlas reference points" /><div className="community-map-controls"><label><input type="checkbox" checked={nearby} onChange={(event) => setNearby(event.target.checked)} /> Show nearby points outside the boundary</label><button type="button" onClick={() => map.current?.fitBounds(communityBounds(geometry), { padding: 30, duration: 0 })}>Reset to boundary</button></div>{failed && <p role="status">Some map resources could not load. Use the location overview and complete record lists.</p>}</>;
}
