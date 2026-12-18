"use client";
import { createContext, useContext, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { NearbyOrigin, NearbyRadius } from "@/lib/nearby-search";
type NearbyState = { origin: NearbyOrigin | null; setOrigin: Dispatch<SetStateAction<NearbyOrigin | null>>; radius: NearbyRadius; setRadius: Dispatch<SetStateAction<NearbyRadius>> };
const NearbyContext = createContext<NearbyState | null>(null);
export function NearbySearchProvider({ children }: { children: React.ReactNode }) {
  const [origin, setOrigin] = useState<NearbyOrigin | null>(null), [radius, setRadius] = useState<NearbyRadius>(5);
  return <NearbyContext.Provider value={{ origin, setOrigin, radius, setRadius }}>{children}</NearbyContext.Provider>;
}
export function useNearbySearch() { const context = useContext(NearbyContext); if (!context) throw new Error("Nearby search provider is missing"); return context; }
