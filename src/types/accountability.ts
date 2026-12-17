import type { AtlasSite, AtlasSource } from "@/types/site";

export type AccountabilityStory = {
  id: string;
  title: string;
  place: string;
  counties: AtlasSite["county"][];
  siteIds: string[];
  topics: string[];
  eventDate: string;
  eventDateLabel?: string;
  publishedDate: string;
  checkedDate: string;
  evidence: "Primary records reviewed" | "Reporting and disputed claims" | "Inventory verified; full texts unverified";
  outcome: string;
  enforcement: boolean;
  summary: string;
  significance: string;
  actors: string[];
  response: string;
  sections: { heading: string; paragraphs: string[]; sourceIndexes: number[] }[];
  timeline: { date: string; event: string; sourceIndexes: number[] }[];
  unresolved: string[];
  sources: AtlasSource[];
  money?: { amount: string; category: string; status: string }[];
  people?: { name: string; role: string; result: string }[];
  documents?: { date: string; description: string; access: string }[];
  upcoming?: { date: string; label: string; sourceUrl: string };
};
