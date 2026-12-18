"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import type { CommunityGeometry, CommunityPoint } from "@/lib/community-geography";
export type CommunityMapPoint = { id: string; name: string; coordinates: CommunityPoint; kind: "within" | "nearby" | "shared" | "review" };
const InteractiveMap = dynamic(() => import("@/components/community-interactive-map").then((module) => module.CommunityInteractiveMap), { ssr: false, loading: () => <p role="status">Opening the community map…</p> });
export function CommunityMap({ geometry, points, children }: { geometry: CommunityGeometry; points: CommunityMapPoint[]; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return <div className="community-map">{open ? <><InteractiveMap geometry={geometry} points={points} /><button className="community-map-open" type="button" onClick={() => setOpen(false)}>Return to location overview</button></> : <>{children}<button className="community-map-open" type="button" onClick={() => setOpen(true)}>Open interactive map</button><p className="community-map-note">The outline and location overview load without a basemap. Open the interactive map for street context; the complete record lists remain below.</p></>}</div>;
}
