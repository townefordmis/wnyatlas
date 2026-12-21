export type ArchiveType = "group" | "place" | "school" | "community" | "research" | "accountability" | "chemical" | "health" | "trail" | "discovery" | "update" | "source" | "page";
export type ArchiveSection = { id: string; title: string; text: string; sources: string[] };
export type ArchiveRecord = {
  id: string; type: ArchiveType; title: string; href: string; aliases: string[];
  summary: string; counties: string[]; municipalities: string[]; groups: string[];
  addresses: string[]; agencyIds: string[]; sections: ArchiveSection[];
  relatedIds: string[]; coordinates?: [number, number]; reviewed?: string;
  sourceMode?: "metadata" | "local-document-text";
  evidenceStatus?: string;
  topics?: string[];
  alternateHrefs?: {label:string;href:string}[];
};
export type ArchiveIndex = { version: string; inputHash: string; generatedAt: string; records: ArchiveRecord[]; coverage: { pages: number; sourceReferences: number; localDocuments: number; warnings: string[] } };
export type ArchiveHit = ArchiveRecord & { score: number; reason: string; excerpt: string; matchingSections: { title: string; href: string }[]; description: string; kind: "Places" | "Communities" | "Stories" | "Sources" | "Topics" };
export type ArchiveFilters = { group?: string; county?: string; municipality?: string; type?: ArchiveType; sort?: string };
