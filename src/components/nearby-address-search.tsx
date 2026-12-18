"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { nearbyGeocodingUrl, parseNearbyGeocoding } from "@/lib/nearby-geocoding";
import type { NearbyOrigin } from "@/lib/nearby-search";

export function NearbyAddressSearch({ onStart, onSelect }: { onStart: () => void; onSelect: (origin: NearbyOrigin) => void }) {
  const [query, setQuery] = useState(""), [pending, setPending] = useState(false);
  const [message, setMessage] = useState(""), [results, setResults] = useState<NearbyOrigin[]>([]);
  const request = useRef<AbortController | null>(null), lastRequest = useRef(0);
  useEffect(() => () => { request.current?.abort(); }, []);
  async function lookup(event: FormEvent) {
    event.preventDefault();
    const text = query.trim();
    if (text.length < 3) { setMessage("Enter an address with its town or a 5-digit ZIP code."); return; }
    if (Date.now() - lastRequest.current < 1200) { setMessage("Please wait a moment before another lookup."); return; }
    lastRequest.current = Date.now(); onStart(); request.current?.abort();
    const controller = new AbortController(); request.current = controller;
    setPending(true); setResults([]); setMessage("Looking up Western New York matches…");
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    try {
      // ZIP+4 searches use their five-digit area, never a household point.
      const lookupText = /^\d{5}-\d{4}$/.test(text) ? text.slice(0, 5) : text;
      const response = await fetch(nearbyGeocodingUrl(lookupText), { signal: controller.signal, credentials: "omit", cache: "no-store", referrerPolicy: "no-referrer" });
      if (!response.ok) throw new Error("Lookup unavailable");
      const matches = parseNearbyGeocoding(await response.json(), text);
      if (controller.signal.aborted) return;
      setResults(matches); setMessage(matches.length ? "Choose a match to search nearby. Check the town and map location." : "No Western New York matches found. Try a full address with town and NY, or a 5-digit ZIP. You can also choose an Atlas place or map point.");
    } catch {
      if (request.current === controller) setMessage("Address lookup is unavailable or timed out. Try again, or choose an Atlas place or map point.");
    } finally { window.clearTimeout(timeout); if (request.current === controller) setPending(false); }
  }
  return <div className="nearby-address-search">
    <form onSubmit={lookup} aria-label="Address or ZIP lookup">
      <label htmlFor="nearby-address">Start from an address or ZIP code</label>
      <input id="nearby-address" value={query} maxLength={200} autoComplete="off" placeholder="65 Niagara Square, Buffalo, NY or 14202" aria-describedby="nearby-address-help" onChange={(event) => { request.current?.abort(); request.current = null; setPending(false); setQuery(event.target.value); setResults([]); setMessage(""); }} />
      <button type="submit" disabled={pending}>{pending ? "Looking up…" : "Find address or ZIP"}</button>
    </form>
    <p id="nearby-address-help">Western New York addresses and ZIP codes. Submitting sends this text to <a href="https://photon.komoot.io/" target="_blank" rel="noreferrer">Photon</a> (OpenStreetMap). ZIP searches use an approximate area center.</p>
    {message && <p role="status">{message}</p>}
    {results.length > 0 && <ul className="nearby-address-results" aria-label="Address matches">{results.map((result, index) => <li key={index}><button type="button" onClick={() => onSelect(result)}>{result.label}<small>{result.kind === "zip" ? "Approximate ZIP-area center" : "Approximate lookup point"}</small></button></li>)}</ul>}
    <p className="nearby-address-credit">Geocoding: Photon · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a></p>
  </div>;
}
