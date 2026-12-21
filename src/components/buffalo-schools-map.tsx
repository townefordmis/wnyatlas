"use client";
import { SchoolCampusRecord } from "@/components/school-campus-record";

import { useEffect, useMemo, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import type { Map as MapLibreMap, Marker } from "maplibre-gl";

import {
  buffaloSchoolCampuses,
  consolidateNearbyCleanupStories,
  relationshipLabels,
  type BuffaloSchoolCampus,
} from "@/data/buffalo-school-research";

const schoolBounds = buffaloSchoolCampuses.reduce(
  (bounds, campus) => bounds.extend(campus.coordinates),
  new maplibregl.LngLatBounds(),
);
const institutionCount = buffaloSchoolCampuses.reduce(
  (count, campus) => count + campus.schools.length,
  0,
);

function campusLabel(campus: BuffaloSchoolCampus) {
  return campus.displayName ?? campus.schools.map((school) => school.name).join(" / ");
}

export function BuffaloSchoolsMap() {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<MapLibreMap | null>(null);
  const markers = useRef<Map<string, Marker>>(new Map());
  const [selected, setSelected] = useState<BuffaloSchoolCampus>(
    buffaloSchoolCampuses[0],
  );
  const [query, setQuery] = useState("");
  const [relationship, setRelationship] = useState("all");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return buffaloSchoolCampuses.filter((campus) => {
      const cleanupSearchText = campus.nearbyRemediationSites
        .map((site) =>
          [site.siteCode, site.siteName, site.siteAddress].join(" "),
        )
        .join(" ");
      const text = `${campusLabel(campus)} ${campus.address} ${cleanupSearchText}`.toLowerCase();
      const matchesText = !normalized || text.includes(normalized);
      const relationships = campus.nearbyRemediationSites.map(
        (site) => site.relationship,
      );
      const matchesRelationship =
        relationship === "all" ||
        (relationship === "none"
          ? relationships.length === 0
          : relationships.includes(
              relationship as (typeof relationships)[number],
            ));
      return matchesText && matchesRelationship;
    });
  }, [query, relationship]);

  useEffect(() => {
    if (!container.current || map.current) return;
    const instance = new maplibregl.Map({
      container: container.current,
      bounds: schoolBounds,
      fitBoundsOptions: { padding: 36, maxZoom: 10.7 },
      minZoom: 7.5,
      maxZoom: 17,
      attributionControl: false,
      style: {
        version: 8,
        sources: {
          osm: {
            type: "raster",
            tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution:
              '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          },
        },
        layers: [{ id: "osm", type: "raster", source: "osm" }],
      },
    });
    map.current = instance;
    instance.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      "top-right",
    );
    instance.addControl(
      new maplibregl.AttributionControl({ compact: true }),
      "bottom-left",
    );

    const markerStore = markers.current;
    buffaloSchoolCampuses.forEach((campus) => {
      const isProximityOnly = campus.nearbyRemediationSites.some(
        (site) => site.relationship === "within_500_ft_of_dec_boundary",
      );
      const isFormerFederalProperty = campus.nearbyRemediationSites.some(
        (site) => site.relationship === "documented_former_federal_property",
      );
      const color = isFormerFederalProperty
        ? "#6f42a6"
        : isProximityOnly
          ? "#1264d8"
          : "#9e3f2b";
      const marker = new maplibregl.Marker({
        color,
        scale: 0.62,
        subpixelPositioning: true,
      })
        .setLngLat(campus.coordinates)
        .addTo(instance);
      marker.getElement().classList.add("school-native-marker");
      marker
        .getElement()
        .classList.add(
          isFormerFederalProperty
            ? "is-former-federal"
            : isProximityOnly
              ? "is-proximity"
              : "is-property-related",
        );
      marker.getElement().setAttribute("aria-label", `Open ${campusLabel(campus)}`);
      marker.getElement().addEventListener("click", () => setSelected(campus));
      markerStore.set(campus.id, marker);
    });

    const linkedCampusId = window.location.hash.replace("#school-", "");
    const linkedCampus = buffaloSchoolCampuses.find(
      (campus) => campus.id === linkedCampusId,
    );
    if (linkedCampus) {
      requestAnimationFrame(() => setSelected(linkedCampus));
      instance.jumpTo({ center: linkedCampus.coordinates, zoom: 14 });
    }

    const resize = () => requestAnimationFrame(() => instance.resize());
    const observer = new ResizeObserver(resize);
    observer.observe(container.current);
    window.addEventListener("resize", resize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      markerStore.forEach((marker) => marker.remove());
      markerStore.clear();
      instance.remove();
      map.current = null;
    };
  }, []);

  useEffect(() => {
    const visible = new Set(filtered.map((campus) => campus.id));
    markers.current.forEach((marker, id) => {
      marker.getElement().style.display = visible.has(id) ? "" : "none";
      marker
        .getElement()
        .classList.toggle("is-selected", id === selected.id);
    });
  }, [filtered, selected.id]);

  function chooseCampus(campus: BuffaloSchoolCampus) {
    setSelected(campus);
    map.current?.flyTo({ center: campus.coordinates, zoom: 14, essential: false });
  }



  return (
    <section className="school-map-shell" aria-labelledby="school-map-title">
      <div className="school-map-toolbar">
        <div>
          <p className="eyebrow">
            {buffaloSchoolCampuses.length} physical campuses · {institutionCount}{" "}
            institutions · verified relationships
          </p>
          <h2 id="school-map-title">
            Schools with documented property history or 500-foot connections
          </h2>
        </div>
        <div className="school-map-legend" aria-label="Map legend">
          <span>
            <i className="legend-same" /> On, beside, or intersecting campus parcel
          </span>
          <span>
            <i className="legend-proximity" /> Within 500 feet — proximity only
          </span>
          <span>
            <i className="legend-federal" /> Former federal property or infrastructure
          </span>
        </div>
      </div>

      <div className="school-map-grid">
        <div className="school-map-canvas" ref={container} />

        <aside className="school-map-list" aria-label="School campuses">
          <label>
            <span>Find a campus</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="School, street, or cleanup site"
            />
          </label>
          <label>
            <span>Documented map relationship</span>
            <select
              value={relationship}
              onChange={(event) => setRelationship(event.target.value)}
            >
              <option value="all">All verified campuses</option>
              <option value="documented_campus_property">Part of cleanup property</option>
              <option value="documented_former_federal_property">
                Former federal property or infrastructure
              </option>
              <option value="documented_directly_adjacent">Directly adjacent</option>
              <option value="mapped_parcel_boundary_intersection">
                Parcel intersects mapped DEC boundary
              </option>
              <option value="within_500_ft_of_dec_boundary">
                Within 500 feet — proximity only
              </option>
            </select>
          </label>
          <p className="school-result-count">{filtered.length} campuses shown</p>
          <div className="school-campus-options">
            {filtered.map((campus) => (
              <button
                type="button"
                key={campus.id}
                id={`school-${campus.id}`}
                className={campus.id === selected.id ? "is-active" : ""}
                onClick={() => chooseCampus(campus)}
              >
                <strong>{campusLabel(campus)}</strong>
                <span>{campus.address}</span>
              </button>
            ))}
          </div>
        </aside>

        <SchoolCampusRecord campus={selected} />
      </div>
    </section>
  );
}
