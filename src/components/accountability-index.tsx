"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { matchesAccountability, overlapsEventDates, emptyAccountabilityFilters, type AccountabilityFilters } from "@/lib/accountability-search";
import type { AccountabilityStory } from "@/types/accountability";

const counties = ["Allegany", "Cattaraugus", "Chautauqua", "Erie", "Genesee", "Niagara", "Orleans", "Wyoming"];

export function AccountabilityIndex({ stories, initialFilters }: { stories: AccountabilityStory[]; initialFilters: AccountabilityFilters }) {
  const [filters, setFilters] = useState(initialFilters);
  const choices = (key: "place" | "evidence" | "outcome") => [...new Set(stories.map((story) => story[key]))].sort();
  const topics = [...new Set(stories.flatMap((story) => story.topics))].sort();
  const filtered = useMemo(() => stories.filter((story) =>
    matchesAccountability(story, filters.q) &&
    (!filters.county || story.counties.includes(filters.county as AccountabilityStory["counties"][number])) &&
    (!filters.place || story.place === filters.place) &&
    (!filters.topic || story.topics.includes(filters.topic)) &&
    (!filters.evidence || story.evidence === filters.evidence) &&
    (!filters.outcome || story.outcome === filters.outcome) &&
    overlapsEventDates(story.eventDate, filters.from, filters.to) &&
    (filters.view !== "enforcement" || story.enforcement),
  ).sort((a, b) => filters.sort === "oldest" ? a.eventDate.localeCompare(b.eventDate) : b.eventDate.localeCompare(a.eventDate)), [stories, filters]);

  function update(next: AccountabilityFilters) {
    setFilters(next);
    const params = new URLSearchParams();
    Object.entries(next).forEach(([key, value]) => { if (value && value !== emptyAccountabilityFilters[key as keyof AccountabilityFilters]) params.set(key, value); });
    window.history.replaceState(null, "", `/accountability${params.size ? `?${params}` : ""}#records`);
  }
  const change = (key: keyof AccountabilityFilters, value: string) => update({ ...filters, [key]: value });
  return <section className="accountability-collection" id="records">
    <div className="accountability-view" aria-label="Record view">
      <button type="button" aria-pressed={filters.view !== "enforcement"} onClick={() => change("view", "")}>All accountability stories</button>
      <button type="button" aria-pressed={filters.view === "enforcement"} onClick={() => change("view", "enforcement")}>Enforcement</button>
      <Link href="/enforcement">Financial actions and amounts →</Link>
    </div>
    <form className="accountability-filters" role="search" aria-label="Search accountability" onSubmit={(event) => event.preventDefault()}>
      <label className="accountability-query">Search people, places or events<input type="search" value={filters.q} onChange={(event) => change("q", event.target.value)} placeholder="Love Canal, false statements, penalties…" /></label>
      <label>County<select value={filters.county} onChange={(event) => change("county", event.target.value)}><option value="">All eight counties</option>{counties.map((county) => <option key={county}>{county}</option>)}</select></label>
      <label>Place<select value={filters.place} onChange={(event) => change("place", event.target.value)}><option value="">All places</option>{choices("place").map((place) => <option key={place}>{place}</option>)}</select></label>
      <label>Topic<select value={filters.topic} onChange={(event) => change("topic", event.target.value)}><option value="">All topics</option>{topics.map((topic) => <option key={topic}>{topic}</option>)}</select></label>
      <label>Evidence<select value={filters.evidence} onChange={(event) => change("evidence", event.target.value)}><option value="">All evidence stages</option>{choices("evidence").map((evidence) => <option key={evidence}>{evidence}</option>)}</select></label>
      <label>Outcome<select value={filters.outcome} onChange={(event) => change("outcome", event.target.value)}><option value="">All outcomes</option>{choices("outcome").map((outcome) => <option key={outcome}>{outcome}</option>)}</select></label>
      <label>Event date from<input type="date" value={filters.from} onChange={(event) => change("from", event.target.value)} /></label>
      <label>Event date through<input type="date" value={filters.to} onChange={(event) => change("to", event.target.value)} /></label>
      <label>Order<select value={filters.sort} onChange={(event) => change("sort", event.target.value)}><option value="newest">Newest event first</option><option value="oldest">Oldest event first</option></select></label>
      <button type="button" onClick={() => update(emptyAccountabilityFilters)}>Clear filters</button>
    </form>
    <p className="accountability-count" aria-live="polite">{filtered.length} of {stories.length} stories</p>
    <div className="accountability-grid">
      {filtered.map((story) => <article key={story.id}>
        <p className="eyebrow">{story.counties.join(" / ")} · {story.topics[0]}</p>
        <p className="accountability-dates">Event: <time dateTime={story.eventDate}>{story.eventDateLabel ?? story.eventDate}</time> · Source published: {story.publishedDate}</p>
        <h2><Link href={`/accountability/${story.id}`}>{story.title}</Link></h2>
        <p>{story.summary}</p>
        <div className="accountability-tags"><span>{story.outcome}</span><span>{story.evidence}</span></div>
        <p className="accountability-dates">Last checked: {story.checkedDate}</p>
        <a className="accountability-source" href={story.sources[0].url}>{story.sources[0].publisher}: source record ↗</a>
      </article>)}
    </div>
    {filtered.length === 0 && <p className="accountability-empty">No stories match these filters. Coverage is still growing; browse the <Link href="/places">place histories</Link> or clear a filter.</p>}
  </section>;
}
