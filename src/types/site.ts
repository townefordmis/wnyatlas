export type EvidenceStatus =
  | "well-documented"
  | "research-in-progress"
  | "research-lead";

export type AtlasSource = {
  title: string;
  publisher: string;
  url: string;
};

export type AtlasNewsEvent = {
  date: string;
  headline: string;
  summary: string;
  publisher: string;
  url: string;
  reach: "National" | "Regional" | "Local";
};

export type AtlasImage = {
  src: string;
  alt: string;
  caption: string;
  date: string;
  credit: string;
  sourceUrl: string;
  rights: string;
};

export type AtlasStory = {
  lastReviewed: string;
  background: string[];
  timeline: {
    period: string;
    event: string;
  }[];
  documentedImpacts: string[];
  cleanupAndControls: string[];
  presentDay: string[];
  researchNotes: string[];
};

export type PfasFinding =
  | "detected"
  | "documented-use"
  | "analyzed-not-detected"
  | "sampling-planned"
  | "compound-not-specified";

export type PfasCompoundRecord = {
  name: string;
  abbreviation: string;
  finding: PfasFinding;
  medium?: string;
  note?: string;
};

export type AtlasSite = {
  id: string;
  name: string;
  aliases?: string[];
  decSiteNumbers?: string[];
  municipality: string;
  county:
    | "Erie"
    | "Niagara"
    | "Cattaraugus"
    | "Chautauqua"
    | "Genesee"
    | "Orleans"
    | "Allegany"
    | "Wyoming";
  category: "industry" | "cleanup" | "radiological" | "waterway" | "pfas";
  pfasStatus?: "documented" | "under-review";
  pfasEvidence?: Array<"production" | "use" | "detection" | "investigation">;
  pfasCompounds?: PfasCompoundRecord[];
  pfasScopeNote?: string;
  summary: string;
  evidenceStatus: EvidenceStatus;
  featuredOrder?: number;
  updateNote?: string;
  coordinates: [longitude: number, latitude: number];
  sources?: AtlasSource[];
  newsEvents?: AtlasNewsEvent[];
  image?: AtlasImage;
  story?: AtlasStory;
  atomicLegacy?: {
    era:
      | "Manhattan Project"
      | "Early Atomic Energy Commission"
      | "Manhattan Project-derived material"
      | "FUSRAP — origin unconfirmed";
    role: string;
  };
};
