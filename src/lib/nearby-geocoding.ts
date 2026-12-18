import { validNearbyPoint, type NearbyOrigin, type NearbyPoint } from "./nearby-search";

export const geocoderEndpoint = "https://photon.komoot.io/api/";
export function nearbyGeocodingUrl(query: string) {
  const url = new URL(geocoderEndpoint);
  url.search = new URLSearchParams({ q: query.trim(), limit: "5", lang: "en", bbox: "-80,41.8,-77,43.8", countrycode: "US" }).toString();
  return url.toString();
}

export function parseNearbyGeocoding(data: unknown, query: string): NearbyOrigin[] {
  if (!data || typeof data !== "object" || !("features" in data) || !Array.isArray(data.features)) throw new Error("Invalid lookup response");
  const zip = /^\d{5}(?:-\d{4})?$/.test(query.trim()) ? query.trim().slice(0, 5) : null;
  const results: NearbyOrigin[] = [], seen = new Set<string>();
  for (const feature of data.features) {
    const p = feature?.properties, coordinates = feature?.geometry?.coordinates;
    if (feature?.geometry?.type !== "Point" || !Array.isArray(coordinates) || coordinates.length !== 2 || !coordinates.every((v: unknown) => typeof v === "number") || !validNearbyPoint(coordinates as NearbyPoint)) continue;
    if (!p || p.countrycode?.toUpperCase() !== "US" || p.state !== "New York" || coordinates[0] < -80 || coordinates[0] > -77 || coordinates[1] < 41.8 || coordinates[1] > 43.8) continue;
    const field = (key: string) => typeof p[key] === "string" ? p[key].trim() : "";
    // Never treat a street-number match as the center of a ZIP area.
    if (zip && !(p.osm_key === "place" && p.osm_value === "postcode" && (field("name") === zip || field("postcode") === zip))) continue;
    const street = [field("housenumber"), field("street")].filter(Boolean).join(" ");
    const label = [...new Set([zip ? `ZIP ${zip}` : field("name"), zip ? "" : street, field("city") || field("district") || field("county"), "NY", zip ? "" : field("postcode")].filter(Boolean))].join(", ");
    if (!zip && !field("name") && !street) continue;
    const identity = `${label}|${coordinates.map((value: number) => value.toFixed(4)).join(",")}`;
    if (seen.has(identity)) continue;
    seen.add(identity); results.push({ coordinates: [...coordinates] as NearbyPoint, label, kind: zip ? "zip" : "address" });
  }
  return results.slice(0, 5);
}
