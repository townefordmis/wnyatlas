"use client";

import { useSyncExternalStore } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";

const subscribe = () => () => {};
const isProductionHost = () => ["wnyatlas.com", "www.wnyatlas.com"].includes(window.location.hostname);
const serverSnapshot = () => false;

export function SiteAnalytics({ measurementId }: { measurementId: string }) {
  // Keep local development, preview domains and server rendering out of reports.
  const allowedHost = useSyncExternalStore(subscribe, isProductionHost, serverSnapshot);
  return allowedHost ? <GoogleAnalytics gaId={measurementId} /> : null;
}
