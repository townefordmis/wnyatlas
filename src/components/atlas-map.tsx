"use client";
import { matchesSiteSearch } from "@/lib/site-search";
import { useArchiveSearch } from "@/components/use-archive-search";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import type { Map as MapLibreMap, Marker } from "maplibre-gl";

import { featuredSites } from "@/data/featured-sites";
import { canalsideBoundaryUrl, canalsideOutfallUrl, canalsideOutfallCoordinates, canalsideBounds, canalsideSiteBounds, canalsideCodeToSite } from "@/data/canalside-geometry";
import { getPublicSiteName } from "@/lib/site-name";

import { distanceMiles, formatNearbyDistance, nearbyCircle, nearbyRadii, nearbySites, validNearbyPoint, type NearbyOrigin, type NearbyRadius } from "@/lib/nearby-search";
import { useNearbySearch } from "@/components/nearby-search-context";
import { NearbyAddressSearch } from "@/components/nearby-address-search";
import {
  getPfasCompoundSummary,
  getPfasEvidenceLabel,
} from "@/lib/pfas-evidence";
import type { AtlasSite } from "@/types/site";

const regionCenter: [number, number] = [-78.84, 42.8];
const SITE_LIST_PAGE_SIZE = 30;
const nearbyPlaceOptions = [...featuredSites].sort((a, b) => getPublicSiteName(a.name).localeCompare(getPublicSiteName(b.name)));
const countyOptions = [...new Set(featuredSites.map((site) => site.county))].sort(
  (a, b) => a.localeCompare(b),
);
const quickCounties = countyOptions
  .map((name) => ({ name, count: featuredSites.filter((site) => site.county === name).length }))
  .sort((a, b) => b.count - a.count)
  .slice(0, 4)
  .map(({ name }) => name);

const categoryLabels: Record<AtlasSite["category"], string> = {
  cleanup: "Cleanup",
  industry: "Industry",
  pfas: "PFAS / forever chemicals",
  radiological: "Radiological history",
  waterway: "Waterway",
};

const evidenceLabels: Record<AtlasSite["evidenceStatus"], string> = {
  "well-documented": "Documented atlas record",
  "research-in-progress": "Research in progress",
  "research-lead": "Research lead",
};

const markerColors = {
  cleanup: "#b6462c",
  industry: "#263943",
  pfas: "#c2185b",
  pfasReview: "#f08ab4",
  radiological: "#7b3f86",
  waterway: "#176b87",
} as const;

function hasPfasRecord(site: AtlasSite) {
  return site.category === "pfas" || Boolean(site.pfasStatus);
}

function getMarkerColor(site: AtlasSite) {
  if (site.pfasStatus === "under-review") return markerColors.pfasReview;
  if (hasPfasRecord(site)) return markerColors.pfas;
  return markerColors[site.category];
}

export function AtlasMap({ initialCommunity = "" }: { initialCommunity?: string } = {}) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const detailPanel = useRef<HTMLDivElement>(null);
  const map = useRef<MapLibreMap | null>(null);
  const markers = useRef<Map<string, Marker>>(new Map());
  const { origin: nearbyOrigin, setOrigin: setNearbyOrigin, radius: nearbyRadius, setRadius: setNearbyRadius } = useNearbySearch();
  const [pickingNearby, setPickingNearby] = useState(false);
  const [locationPending, setLocationPending] = useState(false);
  const [nearbyMessage, setNearbyMessage] = useState("");
  const [lookupVersion, setLookupVersion] = useState(0);
  const pickingNearbyRef = useRef(false), locationRequest = useRef(0);
  const nearbyMarker = useRef<Marker | null>(null);
  const [selectedSite, setSelectedSite] = useState<AtlasSite>(featuredSites[0]);
  const [highlightedSiteId, setHighlightedSiteId] = useState<string | null>(null);
  const [query, setQuery] = useState(nearbyOrigin ? "" : initialCommunity);
  const [legacyCommunity, setLegacyCommunity] = useState(Boolean(initialCommunity));
  const [county, setCounty] = useState("all");
  const [category, setCategory] = useState("all");
  const [evidence, setEvidence] = useState("all");
  const [visibleSiteCount, setVisibleSiteCount] = useState(SITE_LIST_PAGE_SIZE);
  const [mapUnavailable, setMapUnavailable] = useState(false);
  const [scrollZoomEnabled, setScrollZoomEnabled] = useState(false);
  const [showCleanupBoundaries, setShowCleanupBoundaries] = useState(true);
  const [showSewerOutfalls, setShowSewerOutfalls] = useState(true);
  const [agencyLayerUnavailable, setAgencyLayerUnavailable] = useState(false);
  const agencyPopup = useRef<maplibregl.Popup | null>(null);

  const beginNearby = useCallback((origin: NearbyOrigin) => {
    if (!validNearbyPoint(origin.coordinates)) return;
    locationRequest.current++; pickingNearbyRef.current = false;
    setLookupVersion((version) => version + 1);
    setPickingNearby(false); setLocationPending(false); setNearbyMessage(""); setNearbyOrigin(origin);
    setQuery(""); setCounty("all"); setCategory("all"); setEvidence("all"); setVisibleSiteCount(SITE_LIST_PAGE_SIZE);
    const url = new URL(window.location.href);
    url.searchParams.delete("community");
    if (url.searchParams.get("map") === "canalside") url.searchParams.delete("map");
    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
  }, [setNearbyOrigin]);

  function clearNearby() {
    setLookupVersion((version) => version + 1);
    locationRequest.current++; pickingNearbyRef.current = false;
    setPickingNearby(false); setLocationPending(false); setNearbyMessage(""); setNearbyOrigin(null);
    map.current?.jumpTo({ center: regionCenter, zoom: window.matchMedia("(max-width: 620px)").matches ? 7.15 : 7.8 });
  }

  function useDeviceLocation() {
    setLookupVersion((version) => version + 1);
    if (!navigator.geolocation) { setNearbyMessage("Device location is unavailable. Choose an Atlas place or a point on the map instead."); return; }
    const request = ++locationRequest.current;
    pickingNearbyRef.current = false; setPickingNearby(false); setLocationPending(true); setNearbyMessage("Requesting device location…");
    navigator.geolocation.getCurrentPosition((position) => {
      if (locationRequest.current !== request) return;
      const coordinates: [number, number] = [position.coords.longitude, position.coords.latitude];
      if (!validNearbyPoint(coordinates)) { setLocationPending(false); setNearbyMessage("The device returned an invalid location. Choose an Atlas place or map point instead."); return; }
      beginNearby({ coordinates, label: "Your device location", kind: "device", ...(Number.isFinite(position.coords.accuracy) && position.coords.accuracy >= 0 ? { accuracyMeters: position.coords.accuracy } : {}) });
    }, (error) => {
      if (locationRequest.current !== request) return;
      setLocationPending(false);
      setNearbyMessage(error.code === 1 ? "Location access was not allowed. You can still choose an Atlas place or a point on the map." : "Your location could not be found. Choose an Atlas place or a point on the map instead.");
    }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 });
  }

  useEffect(() => () => { locationRequest.current++; }, []);
  useEffect(() => { if (mapContainer.current) mapContainer.current.style.cursor = pickingNearby ? "crosshair" : ""; if (map.current) map.current.getCanvas().style.cursor = pickingNearby ? "crosshair" : ""; }, [pickingNearby]);
  useEffect(() => { if (location.hash === "#nearby") requestAnimationFrame(() => { document.getElementById("nearby")?.scrollIntoView({ block: "start" }); document.getElementById("nearby-place")?.focus({ preventScroll: true }); }); }, []);

  const nearbyDistances = useMemo(() => new Map(nearbyOrigin ? featuredSites.map((site) => [site.id, distanceMiles(nearbyOrigin.coordinates, site.coordinates)] as const) : []), [nearbyOrigin]);

  const showCanalsideOutfall = useCallback(() => {
    if (!map.current) return;
    agencyPopup.current?.remove();
    const content = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = "CSO 017 · Hamburg Canal Drain";
    const note = document.createElement("p");
    note.textContent = "BSA mapped outlet at Naval Park Cove / Buffalo River. Agency point is manually digitized, not survey GPS. Location does not establish an active discharge.";
    const link = document.createElement("a");
    link.href = "/research/canalside#commercial-slip";
    link.textContent = "Sources, modeled overflow and waste history";
    content.append(title, note, link);
    agencyPopup.current = new maplibregl.Popup({ maxWidth: "310px" }).setLngLat(canalsideOutfallCoordinates).setDOMContent(content).addTo(map.current);
  }, []);

  const archiveQuery = useArchiveSearch(query, { type: "place", mode: "ids", minimum: 1 });
  const filteredSites = useMemo(() => {
    const matches = featuredSites.filter((site) => {
      const matchesQuery = !query.trim() || (legacyCommunity && query === initialCommunity ? matchesSiteSearch(site, initialCommunity, [categoryLabels[site.category]]) : archiveQuery.status === "ready" && archiveQuery.ids?.includes(site.id));
      const matchesCounty = county === "all" || site.county === county;
      const matchesCategory =
        category === "all" ||
        site.category === category ||
        (category === "pfas" && hasPfasRecord(site));
      const matchesEvidence =
        evidence === "all" || site.evidenceStatus === evidence;

      return matchesQuery && matchesCounty && matchesCategory && matchesEvidence;
    });
    return nearbyOrigin ? nearbySites(matches, nearbyOrigin.coordinates, nearbyRadius).map((record) => record.site) : matches;
  }, [category, county, evidence, query, nearbyOrigin, nearbyRadius, archiveQuery.ids, archiveQuery.status, legacyCommunity, initialCommunity]);
  const listedSites = filteredSites.slice(0, visibleSiteCount);
  const displayedSite =
    filteredSites.find((site) => site.id === selectedSite.id) ??
    filteredSites[0] ??
    selectedSite;

  const revealSelectedPlace = useCallback(() => {
    const isStackedViewport = window.matchMedia("(max-width: 960px)").matches;
    if (!isStackedViewport) return;

    const isMobileViewport = window.matchMedia("(max-width: 620px)").matches;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    window.requestAnimationFrame(() => {
      detailPanel.current?.scrollIntoView({
        behavior,
        block: isMobileViewport ? "start" : "nearest",
      });
    });
  }, []);

  const selectSite = useCallback(
    (site: AtlasSite) => {
      setSelectedSite(site);
      revealSelectedPlace();
    },
    [revealSelectedPlace],
  );

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    maplibregl.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
    const isMobileViewport = window.matchMedia("(max-width: 620px)").matches;
    const mapInstance = new maplibregl.Map({
      container: mapContainer.current,
      center: regionCenter,
      zoom: isMobileViewport ? 7.15 : 7.8,
      minZoom: 7,
      maxZoom: 16,
      cooperativeGestures: isMobileViewport,
      attributionControl: false,
      style: {
        version: 8,
        sources: {
          openStreetMap: {
            type: "raster",
            tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution:
              '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          },
          "nearby-search-area": { type: "geojson", data: nearbyCircle(null, 5) },
          "canalside-cleanup-boundaries": { type: "geojson", data: canalsideBoundaryUrl },
          "canalside-sewer-outfalls": { type: "geojson", data: canalsideOutfallUrl },
        },
        layers: [
          {
            id: "openStreetMap",
            type: "raster",
            source: "openStreetMap",
          },
          { id: "canalside-boundary-fill", type: "fill", source: "canalside-cleanup-boundaries", paint: { "fill-color": ["match", ["get", "SITECODE"], "C915406", "#dc6b23", "#277db3"], "fill-opacity": 0.2 } },
          { id: "nearby-radius-fill", type: "fill", source: "nearby-search-area", paint: { "fill-color": "#62a8c0", "fill-opacity": .1 } },
          { id: "nearby-radius-outline", type: "line", source: "nearby-search-area", paint: { "line-color": "#176c94", "line-width": 2, "line-dasharray": [3, 2] } },
          { id: "canalside-boundary-outline", type: "line", source: "canalside-cleanup-boundaries", paint: { "line-color": ["match", ["get", "SITECODE"], "C915406", "#a4400c", "#075b92"], "line-width": 3 } },
          { id: "canalside-outfall-point", type: "circle", source: "canalside-sewer-outfalls", paint: { "circle-radius": 8, "circle-color": "#7a2ba2", "circle-stroke-color": "#ffffff", "circle-stroke-width": 2 } },
        ],
      },
    });

    map.current = mapInstance;
    mapInstance.scrollZoom.disable();
    const resizeMap = () => {
      window.requestAnimationFrame(() => mapInstance.resize());
    };
    const resizeObserver = new ResizeObserver(resizeMap);
    resizeObserver.observe(mapContainer.current);
    window.addEventListener("resize", resizeMap);
    window.visualViewport?.addEventListener("resize", resizeMap);
    mapInstance.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      "top-right",
    );
    mapInstance.addControl(
      new maplibregl.AttributionControl({ compact: true }),
      "bottom-left",
    );
    mapInstance.on("error", (event) => {
      const sourceId = "sourceId" in event && typeof event.sourceId === "string" ? event.sourceId : "";
      if (sourceId.startsWith("canalside-")) setAgencyLayerUnavailable(true);
      else setMapUnavailable(true);
    });
    mapInstance.on("click", "canalside-boundary-fill", (event) => {
      if (pickingNearbyRef.current || event.originalEvent.defaultPrevented) return;
      const code = event.features?.[0]?.properties?.SITECODE;
      const site = featuredSites.find((record) => record.id === canalsideCodeToSite[code]);
      if (site) {
        selectSite(site);
        mapInstance.fitBounds(canalsideSiteBounds[site.id], { padding: 45, maxZoom: 16, duration: 600 });
      }
    });
    mapInstance.on("click", "canalside-outfall-point", (event) => { if (!pickingNearbyRef.current && !event.originalEvent.defaultPrevented) showCanalsideOutfall(); });
    mapInstance.on("click", (event) => {
      if (!pickingNearbyRef.current) return;
      event.originalEvent.preventDefault();
      beginNearby({ coordinates: [event.lngLat.lng, event.lngLat.lat], kind: "map", label: "Chosen map point" });
    });
    for (const id of ["canalside-boundary-fill", "canalside-outfall-point"]) {
      mapInstance.on("mouseenter", id, () => { mapInstance.getCanvas().style.cursor = pickingNearbyRef.current ? "crosshair" : "pointer"; });
      mapInstance.on("mouseleave", id, () => { mapInstance.getCanvas().style.cursor = pickingNearbyRef.current ? "crosshair" : ""; });
    }
    if (new URLSearchParams(window.location.search).get("map") === "canalside") {
      mapInstance.fitBounds(canalsideBounds, { padding: 40, maxZoom: 16, duration: 0 });
    }

    if (initialCommunity) {
      const matches = featuredSites.filter((site) => site.municipality === initialCommunity);
      if (matches.length) mapInstance.fitBounds([[Math.min(...matches.map((site) => site.coordinates[0])) - .005, Math.min(...matches.map((site) => site.coordinates[1])) - .005], [Math.max(...matches.map((site) => site.coordinates[0])) + .005, Math.max(...matches.map((site) => site.coordinates[1])) + .005]], { padding: 50, maxZoom: 13, duration: 0 });
    }
    const markerStore = markers.current;
    featuredSites.forEach((site) => {
      const marker = new maplibregl.Marker({
        color: getMarkerColor(site),
        scale: 0.72,
        subpixelPositioning: true,
      })
        .setLngLat(site.coordinates)
        .addTo(mapInstance);
      const element = marker.getElement();
      element.classList.add("atlas-native-marker");
      element.setAttribute("aria-label", `Show ${getPublicSiteName(site.name)}, ${site.municipality}`);
      element.addEventListener("click", () => { if (!pickingNearbyRef.current) selectSite(site); });
      markerStore.set(site.id, marker);
    });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", resizeMap);
      window.visualViewport?.removeEventListener("resize", resizeMap);
      markerStore.forEach((marker) => marker.remove());
      markerStore.clear();
      agencyPopup.current?.remove();
      nearbyMarker.current?.remove(); nearbyMarker.current = null;
      mapInstance.remove();
      map.current = null;
    };
  }, [selectSite, showCanalsideOutfall, initialCommunity, beginNearby]);

  useEffect(() => {
    const instance = map.current;
    if (!instance) return;
    const draw = () => {
      const area = nearbyCircle(nearbyOrigin?.coordinates ?? null, nearbyRadius);
      (instance.getSource("nearby-search-area") as maplibregl.GeoJSONSource | undefined)?.setData(area);
      nearbyMarker.current?.remove(); nearbyMarker.current = null;
      if (!nearbyOrigin) return;
      const element = document.createElement("div"); element.className = "nearby-origin-marker";
      element.setAttribute("role", "img"); element.setAttribute("aria-label", "Nearby search starting point");
      nearbyMarker.current = new maplibregl.Marker({ element }).setLngLat(nearbyOrigin.coordinates).addTo(instance);
      const ring = area.features[0].geometry.coordinates[0];
      instance.fitBounds([[Math.min(...ring.map((point) => point[0])), Math.min(...ring.map((point) => point[1]))], [Math.max(...ring.map((point) => point[0])), Math.max(...ring.map((point) => point[1]))]], { padding: 45, maxZoom: 14, duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 650 });
    };
    if (instance.getSource("nearby-search-area")) draw(); else instance.once("load", draw);
    return () => { instance.off("load", draw); };
  }, [nearbyOrigin, nearbyRadius, initialCommunity]);

  useEffect(() => {
    const instance = map.current;
    if (!instance) return;
    const update = () => {
      for (const id of ["canalside-boundary-fill", "canalside-boundary-outline"]) {
        instance.setLayoutProperty(id, "visibility", showCleanupBoundaries ? "visible" : "none");
        instance.setFilter(id, ["in", ["get", "SITECODE"], ["literal", filteredSites.flatMap((site) => Object.entries(canalsideCodeToSite).filter(([, siteId]) => siteId === site.id).map(([code]) => code))]]);
      }
      instance.setLayoutProperty("canalside-outfall-point", "visibility", showSewerOutfalls ? "visible" : "none");
    };
    if (instance.isStyleLoaded()) update();
    else instance.once("load", update);
    return () => { instance.off("load", update); };
  }, [showCleanupBoundaries, showSewerOutfalls, filteredSites]);

  useEffect(() => {
    const activeId = highlightedSiteId ?? displayedSite.id;
    markers.current.forEach((marker, siteId) => {
      marker.getElement().classList.toggle("is-highlighted", siteId === activeId);
    });
  }, [displayedSite.id, highlightedSiteId]);

  useEffect(() => {
    const visibleIds = new Set(filteredSites.map((site) => site.id));
    markers.current.forEach((marker, siteId) => {
      marker.getElement().style.display = visibleIds.has(siteId) ? "" : "none";
    });
  }, [filteredSites]);

  function focusSite(site: AtlasSite) {
    selectSite(site);
    if (canalsideSiteBounds[site.id]) {
      map.current?.fitBounds(canalsideSiteBounds[site.id], { padding: 45, maxZoom: 16, duration: 650 });
      return;
    }
    map.current?.flyTo({
      center: site.coordinates,
      zoom: 11.5,
      essential: false,
    });
  }

  function resetMap() {
    const isMobileViewport = window.matchMedia("(max-width: 620px)").matches;
    map.current?.flyTo({
      center: regionCenter,
      zoom: isMobileViewport ? 7.15 : 7.8,
      essential: false,
    });
  }

  function selectCounty(countyName: string) {
    setCounty(countyName);
    setVisibleSiteCount(SITE_LIST_PAGE_SIZE);
    if (countyName === "all") {
      resetMap();
      return;
    }
    const sites = featuredSites.filter((site) => site.county === countyName);
    if (!sites.length) return;
    const longitudes = sites.map((site) => site.coordinates[0]);
    const latitudes = sites.map((site) => site.coordinates[1]);
    map.current?.fitBounds([[Math.min(...longitudes), Math.min(...latitudes)], [Math.max(...longitudes), Math.max(...latitudes)]], { padding: 55, maxZoom: 11, duration: 650 });
  }

  function toggleScrollZoom() {
    const next = !scrollZoomEnabled;
    setScrollZoomEnabled(next);
    if (next) map.current?.scrollZoom.enable();
    else map.current?.scrollZoom.disable();
  }

  function clearFilters() {
    clearNearby();
    setQuery("");
    setCounty("all");
    setCategory("all");
    setEvidence("all");
  }

  return (
    <section className="map-shell" aria-labelledby="map-heading">
      <div className="map-toolbar">
        <div>
          <p className="eyebrow">
            Every place is supported by documented public records ·{" "}
            {featuredSites.length} places
          </p>
          <h2 id="map-heading">Explore the region</h2>
        </div>
        <button className="map-reset" type="button" onClick={resetMap}>
          Reset region
        </button>
      </div>

      <div className="explorer-view-switch" aria-label="Browse view">
        <span aria-current="page">Map and filtered list</span>
        <Link href="/places">Complete A–Z index →</Link>
      </div>

      <div className="county-quick-jump" aria-label="Quickly filter by county">
        <strong>Quick county jump</strong>
        <button type="button" className={county === "all" ? "is-active" : ""} aria-pressed={county === "all"} onClick={() => selectCounty("all")}>All counties</button>
        {quickCounties.map((countyName) => <button type="button" key={countyName} className={county === countyName ? "is-active" : ""} aria-pressed={county === countyName} onClick={() => selectCounty(countyName)}>{countyName}</button>)}
        <a href="#atlas-county">More counties ↓</a>
      </div>

      <fieldset className="atlas-agency-layers">
        <legend>Canalside agency layers</legend>
        <label><input type="checkbox" checked={showCleanupBoundaries} onChange={(event) => setShowCleanupBoundaries(event.target.checked)} />Cleanup boundaries · DEC</label>
        <label><input type="checkbox" checked={showSewerOutfalls} onChange={(event) => { setShowSewerOutfalls(event.target.checked); if (!event.target.checked) agencyPopup.current?.remove(); }} />Sewer outfalls · BSA</label>
        <button type="button" onClick={() => { clearFilters(); setShowCleanupBoundaries(true); setShowSewerOutfalls(true); map.current?.fitBounds(canalsideBounds, { padding: 40, maxZoom: 16, duration: 650 }); }}>Show Canalside</button>
        <button type="button" onClick={() => { setShowSewerOutfalls(true); map.current?.fitBounds(canalsideBounds, { padding: 40, maxZoom: 16, duration: 650 }); showCanalsideOutfall(); }}>Show CSO 017</button>
        <Link href="/research/canalside#mapped-evidence">Geometry sources and limits</Link>
        <p>Cleanup outlines identify program properties, not contamination plumes. The sewer point shows an outlet location, not a live discharge.</p>
        {agencyLayerUnavailable && <p role="status">An agency overlay could not load. Use the geometry source links to check the agency map.</p>}
      </fieldset>
      <div className="map-layout">
        <div className="map-stage">
          <button className={`map-interaction-toggle${scrollZoomEnabled ? " is-active" : ""}`} type="button" aria-pressed={scrollZoomEnabled} onClick={toggleScrollZoom}>{scrollZoomEnabled ? "Disable scroll zoom" : "Enable map zoom"}</button>
          <div
            className="map-canvas"
            ref={mapContainer}
            aria-label={`Interactive map of ${featuredSites.length} featured Western New York sites`}
          />
          <div className="atlas-map-legend" aria-label="Map pin colors">
            {nearbyOrigin && <span><i style={{ background: "#176c94" }} /> Nearby search radius</span>}
            <span><i style={{ background: markerColors.cleanup }} /> Cleanup</span>
            <span><i style={{ background: markerColors.industry }} /> Industry</span>
            <span><i style={{ background: markerColors.waterway }} /> Waterway</span>
            <span><i style={{ background: markerColors.radiological }} /> Radiological</span>
            <span><i style={{ background: markerColors.pfas }} /> PFAS documented</span>
            <span><i style={{ background: markerColors.pfasReview }} /> PFAS under review</span>
            <span className="atlas-boundary-key"><i style={{ background: "#dc6b23" }} /> North Aud boundary</span>
            <span className="atlas-boundary-key"><i style={{ background: "#277db3" }} /> Heritage Point boundary</span>
            <span className="atlas-outfall-key"><i style={{ background: "#7a2ba2" }} /> CSO 017 outlet</span>
          </div>
          {mapUnavailable && (
            <p className="map-status" role="status">
              The base map is unavailable. The site list remains fully accessible.
            </p>
          )}
        </div>

        <aside className="map-sidebar" aria-label="Featured places">
          <fieldset className="nearby-controls" id="nearby">
            <legend>Find nearby sites</legend>
            <NearbyAddressSearch key={lookupVersion} onStart={() => { locationRequest.current++; pickingNearbyRef.current = false; setPickingNearby(false); setLocationPending(false); setNearbyMessage(""); }} onSelect={beginNearby} />
            <label htmlFor="nearby-place">Start from an Atlas place</label>
            <select id="nearby-place" value={nearbyOrigin?.kind === "place" ? nearbyOrigin.label : ""} onChange={(event) => { const site = featuredSites.find((site) => site.id === event.target.value); if (site) beginNearby({ coordinates: site.coordinates, kind: "place", label: site.id }); else clearNearby(); }}>
              <option value="">Choose a place or use the options below</option>
              {nearbyPlaceOptions.map((site) => <option value={site.id} key={site.id}>{getPublicSiteName(site.name)} · {site.municipality}</option>)}
            </select>
            <div className="nearby-actions"><button type="button" onClick={useDeviceLocation} disabled={locationPending}>{locationPending ? "Finding location…" : "Use my location"}</button><button type="button" aria-pressed={pickingNearby} onClick={() => { setLookupVersion((version) => version + 1); locationRequest.current++; setLocationPending(false); const next = !pickingNearby; pickingNearbyRef.current = next; setPickingNearby(next); setNearbyMessage(next ? "Select a point on the map to start your nearby search." : ""); }}>Choose a point on map</button></div>
            <label htmlFor="nearby-radius">Search radius</label>
            <select id="nearby-radius" value={nearbyRadius} onChange={(event) => { const radius = Number(event.target.value); if (nearbyRadii.includes(radius as NearbyRadius)) { setNearbyRadius(radius as NearbyRadius); setVisibleSiteCount(SITE_LIST_PAGE_SIZE); } }}>{nearbyRadii.map((radius) => <option key={radius} value={radius}>{radius} {radius === 1 ? "mile" : "miles"}</option>)}</select>
            {nearbyMessage && <p role="status">{nearbyMessage}</p>}
            {nearbyOrigin && <div className="nearby-active" role="status"><strong>Within {nearbyRadius} {nearbyRadius === 1 ? "mile" : "miles"} of {nearbyOrigin.kind === "place" ? getPublicSiteName(featuredSites.find((site) => site.id === nearbyOrigin.label)?.name ?? "selected place") : nearbyOrigin.label}</strong><p>{filteredSites.length} matching records · nearest first</p>{nearbyOrigin.kind === "device" && nearbyOrigin.accuracyMeters !== undefined && <p>Device accuracy reported as about {Math.max(1, Math.round(nearbyOrigin.accuracyMeters))} metres.</p>}{(nearbyOrigin.kind === "zip" || nearbyOrigin.kind === "address") && <p>{nearbyOrigin.kind === "zip" ? "Distances start at an approximate ZIP-area center, not your address or the ZIP boundary." : "Distances start at an approximate geocoder point. Check its position on the map."}</p>}<button type="button" onClick={clearNearby}>Clear nearby search</button></div>}
            <p className="nearby-explanation">Distances are straight-line estimates to map markers, not property edges or contamination boundaries. Some markers are approximate. The blue circle is a search area, not an exposure or safety zone. Filters below narrow these results.</p>
            <details className="nearby-privacy"><summary>Location privacy</summary><p>Choose device location only if you want to share it with this open tab. Distance calculations run in your browser. The Atlas does not put your point in the URL, save it to browser storage or send it to analytics. It stays in this tab’s memory so you can return from a story; reload or clear the search to remove it. The basemap provider receives tile requests for the area you view. Address and ZIP lookup text is sent directly to Photon only when you submit that form. The lookup provider receives your query and network information; the Atlas does not store it.</p></details>
          </fieldset>
          <div className="atlas-filters">
            <label htmlFor="atlas-search">Search places</label>{query.trim() && archiveQuery.status === "loading" && <p role="status">Searching published place records…</p>}{archiveQuery.error && <p role="alert">Map search could not load. <a href={`/search?q=${encodeURIComponent(query)}`}>Try full archive search</a>.</p>}
            <input
              id="atlas-search"
              type="search"
              value={query}
              onChange={(event) => {
                setLegacyCommunity(false);
                setQuery(event.target.value);
                setVisibleSiteCount(SITE_LIST_PAGE_SIZE);
              }}
              placeholder="Name, DEC number, county, or keyword"
            />
            <div>
              <label htmlFor="atlas-county">
                <span>County</span>
                <select
                  id="atlas-county"
                  value={county}
                  onChange={(event) => {
                    selectCounty(event.target.value);
                  }}
                >
                  <option value="all">All counties</option>
                  {countyOptions.map((countyName) => (
                    <option key={countyName} value={countyName}>
                      {countyName}
                    </option>
                  ))}
                </select>
              </label>
              <label htmlFor="atlas-category">
                <span>Type</span>
                <select
                  id="atlas-category"
                  value={category}
                  onChange={(event) => {
                    setCategory(event.target.value);
                    setVisibleSiteCount(SITE_LIST_PAGE_SIZE);
                  }}
                >
                  <option value="all">All types</option>
                  <option value="cleanup">Cleanup</option>
                  <option value="industry">Industry</option>
                  <option value="pfas">PFAS</option>
                  <option value="radiological">Radiological</option>
                  <option value="waterway">Waterway</option>
                </select>
              </label>
              <label htmlFor="atlas-evidence">
                <span>Evidence</span>
                <select
                  id="atlas-evidence"
                  value={evidence}
                  onChange={(event) => {
                    setEvidence(event.target.value);
                    setVisibleSiteCount(SITE_LIST_PAGE_SIZE);
                  }}
                >
                  <option value="all">All records</option>
                  <option value="well-documented">Documented</option>
                  <option value="research-in-progress">Research in progress</option>
                  <option value="research-lead">Research leads</option>
                </select>
              </label>
            </div>
            <p aria-live="polite">
              {filteredSites.length} of {featuredSites.length} places
              {(query ||
                county !== "all" ||
                category !== "all" ||
                evidence !== "all" || nearbyOrigin) && (
                <button type="button" onClick={clearFilters}>
                  Clear filters
                </button>
              )}
            </p>
          </div>
          <p className="field-label">Choose a place</p>
          <div className={`map-site-list${nearbyOrigin ? " is-nearby" : ""}`}>
            {listedSites.map((site) => {
              const index = featuredSites.findIndex((record) => record.id === site.id);

              return (
                <button
                  className={displayedSite.id === site.id ? "is-selected" : ""}
                  key={site.id}
                  type="button"
                  onClick={() => focusSite(site)}
                  onFocus={() => setHighlightedSiteId(site.id)}
                  onBlur={() => setHighlightedSiteId(null)}
                  onMouseEnter={() => setHighlightedSiteId(site.id)}
                  onMouseLeave={() => setHighlightedSiteId(null)}
                  aria-pressed={displayedSite.id === site.id}
                >
                  <span>{nearbyOrigin ? formatNearbyDistance(nearbyDistances.get(site.id) ?? 0) : String(index + 1).padStart(2, "0")}</span>
                  <span>
                    <strong>{getPublicSiteName(site.name)}</strong>
                    <small>{site.municipality}{nearbyOrigin && site.id === "leslie-street-asbestos-dump" ? " · approximate street reference" : ""}</small>
                  </span>
                </button>
              );
            })}
            {filteredSites.length === 0 && (
              <p className="map-empty">{nearbyOrigin ? "No Atlas records match this radius and these filters. Try a wider radius or clear a filter. Missing records do not establish the absence of contamination or exposure." : "No places match these filters."}</p>
            )}
            {listedSites.length < filteredSites.length && (
              <p className="map-result-count">Showing {listedSites.length} of {filteredSites.length} places</p>
            )}
            {listedSites.length < filteredSites.length && (
              <button
                className="map-show-more"
                type="button"
                onClick={() =>
                  setVisibleSiteCount((count) => count + SITE_LIST_PAGE_SIZE)
                }
              >
                Show more
              </button>
            )}
          </div>

          {filteredSites.length > 0 && (
            <div
              className="map-detail"
              ref={detailPanel}
              aria-live="polite"
            >
              {displayedSite.image && (
                <Image
                  className="map-detail-image"
                  src={displayedSite.image.src}
                  alt={displayedSite.image.alt}
                  width={520}
                  height={260}
                />
              )}
              <p>
                {categoryLabels[displayedSite.category]} · {displayedSite.county}{" "}
                County
              </p>
              <h3>{getPublicSiteName(displayedSite.name)}</h3>
              <p>{displayedSite.summary}</p>
              {displayedSite.pfasStatus && (
                <p className={`map-pfas-status is-${displayedSite.pfasStatus}`}>
                  <strong>PFAS:</strong>{" "}
                  {displayedSite.pfasStatus === "documented"
                    ? `Documented basis: ${getPfasEvidenceLabel(displayedSite) ?? "site record"}`
                    : `Under review: ${getPfasEvidenceLabel(displayedSite) ?? "records and sampling"}; no PFAS source conclusion is presented`}
                  {getPfasCompoundSummary(displayedSite) && (
                    <> · <strong>Named record:</strong> {getPfasCompoundSummary(displayedSite)}</>
                  )}
                </p>
              )}
              {displayedSite.atomicLegacy && (
                <p>
                  <strong>{displayedSite.atomicLegacy.era}:</strong>{" "}
                  {displayedSite.atomicLegacy.role}
                </p>
              )}
              <span>{evidenceLabels[displayedSite.evidenceStatus]}</span>
              <Link
                className="map-story-link"
                href={`/sites/${displayedSite.id}`}
              >
                Read the full place record →
              </Link>
              {displayedSite.sources && (
                <div className="map-sources">
                  <strong>Official sources</strong>
                  {displayedSite.sources.map((source) => (
                    <a
                      href={source.url}
                      key={source.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {source.publisher}: {source.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
