"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { canalsideBoundaryUrl } from "@/data/canalside-geometry";
type Shape = { geometry: { type: "Polygon"; coordinates: number[][][] } | { type: "MultiPolygon"; coordinates: number[][][][] }; properties: { SITECODE: string } };
export function CanalsidePreviewBoundary() {
  const [rings, setRings] = useState<number[][][]>([]), [failed, setFailed] = useState(false);
  useEffect(() => { const controller = new AbortController(); fetch(canalsideBoundaryUrl, { signal: controller.signal }).then((response) => { if (!response.ok) throw Error("Agency response unavailable"); return response.json(); }).then((data: { features: Shape[] }) => { const feature = data.features.find((feature) => feature.properties.SITECODE === "C915406"); if (!feature) throw Error("Boundary missing"); setRings(feature.geometry.type === "Polygon" ? feature.geometry.coordinates : feature.geometry.coordinates.flat()); }).catch((error) => { if (error.name !== "AbortError") setFailed(true); }); return () => controller.abort(); }, []);
  const points = rings.flat(), xs = points.map((point) => point[0]), ys = points.map((point) => point[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const midX = (minX + maxX) / 2, midY = (minY + maxY) / 2, longitudeScale = Math.cos(midY * Math.PI / 180), scale = Math.min(280 / ((maxX - minX) * longitudeScale), 190 / (maxY - minY));
  return <figure className="pilot-boundary"><p className="eyebrow">The property in this story</p>{rings.length ? <svg viewBox="0 0 360 270" role="img" aria-label="DEC cleanup boundary for North Aud Block C915406, shown alone; not a contamination plume">{rings.map((ring, index) => <polygon key={index} points={ring.map(([x, y]) => `${180 + (x - midX) * longitudeScale * scale},${125 - (y - midY) * scale}`).join(" ")} />)}<text x="180" y="260" textAnchor="middle">C915406 · NORTH AUD BLOCK</text><text x="320" y="24">↑ N</text></svg> : <div className="pilot-boundary-loading">{failed ? "Agency outline unavailable in this view." : "Loading the agency property outline…"}</div>}<figcaption><a href={canalsideBoundaryUrl}>NYSDEC property outline</a>. This identifies a cleanup property, not how far pollution spread. <Link href="/?map=canalside#map">Open the full map with separate parcels and CSO 017 →</Link></figcaption></figure>;
}
