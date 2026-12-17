import type { AccountabilityStory } from "@/types/accountability";

export type AccountabilityFilters = { q: string; county: string; place: string; topic: string; evidence: string; outcome: string; from: string; to: string; view: string; sort: string };
export const emptyAccountabilityFilters: AccountabilityFilters = { q: "", county: "", place: "", topic: "", evidence: "", outcome: "", from: "", to: "", view: "", sort: "newest" };

export function overlapsEventDates(date: string, from: string, to: string) {
  const start = date.length === 4 ? `${date}-01-01` : date.length === 7 ? `${date}-01` : date;
  const end = date.length === 4 ? `${date}-12-31` : date.length === 7 ? `${date}-31` : date;
  return (!from || end >= from) && (!to || start <= to);
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
export function matchesAccountability(story: AccountabilityStory, query: string) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const text = normalize([story.title, story.place, ...story.counties, ...story.topics, story.outcome,
    story.summary, ...story.actors, story.response, ...story.sections.flatMap((section) => section.paragraphs),
    ...(story.people ?? []).map((person) => `${person.name} ${person.role} ${person.result}`),
    ...(story.money ?? []).map((item) => `${item.amount} ${item.category} ${item.status}`),
  ].join(" "));
  return terms.every((term) => text.includes(term));
}
