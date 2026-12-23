import { curatedAccountability } from "@/data/accountability-curated";
import { epaRemovalStories } from "@/data/epa-removal-accountability";
import { enforcementActions, type EnforcementAction } from "@/data/enforcement-actions";
import type { AccountabilityStory } from "@/types/accountability";

export const accountabilityCheckedDate = "2026-12-17";
const financialDates: Record<string, string> = {
  "Tonawanda Coke oil-spill prevention settlement": "1999-01-21",
  "Love Canal cost recovery": "1995-12-21", "Tonawanda Coke civil settlement": "2015-05-11",
  "102nd Street Landfill settlement": "1999-07-19", "Buffalo River natural-resource settlement": "2021-11-15",
  "Battaglia Demolition": "2022-08-25", "Allied Waste Niagara Falls Landfill": "2024-01-08",
  "Great Lakes Cheese / Ischua Creek": "2025-10-06", "Cascades Containerboard": "2021-09-30",
  "Buffalo Municipal Housing Authority": "2025-04-16", "DuPont Yerkes air settlement": "2014-07-22",
};

export function getEnforcementStoryId(action: EnforcementAction) {
  if (action.name === "21st Street asbestos response costs") return "21st-street-asbestos";
  return action.name === "Tonawanda Coke criminal sentence" ? "tonawanda-coke-criminal"
    : `financial-${action.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`;
}

const financialStories: AccountabilityStory[] = enforcementActions
  .filter((action) => !["Tonawanda Coke criminal sentence", "21st Street asbestos response costs"].includes(action.name))
  .map((action) => {
    const isNiagara = action.place.includes("Niagara County");
    const isCheese = action.name.startsWith("Great Lakes");
    const isBmha = action.name === "Buffalo Municipal Housing Authority";
    const proposed = /Allied Waste|Buffalo River/.test(action.name);
    const money = [{ amount: action.amount, category: action.type, status: proposed ? "Terms announced as a proposal; final entry and payment unverified" : isBmha ? "Waived following compliance, not a collected fine" : "Announced obligation; payment receipt not independently audited" }];
    if (isCheese) {
      money.splice(0, 1,
        { amount: "$250,000", category: "Civil penalty", status: "Paid according to DEC’s October 2025 announcement" },
        { amount: "$75,000", category: "Suspended penalty", status: "Conditional on compliance; not recorded as collected" },
        { amount: "$150,000", category: "Environmental-benefit project", status: "Project value; completion not verified here" },
      );
    }
    return {
      id: getEnforcementStoryId(action), title: action.name, place: action.place,
      counties: [isNiagara ? "Niagara" : isCheese ? "Cattaraugus" : "Erie"],
      siteIds: action.relatedSiteId ? [action.relatedSiteId] : [], topics: ["Public money", "Enforcement"],
      eventDate: financialDates[action.name], publishedDate: financialDates[action.name], checkedDate: action.name === "Tonawanda Coke oil-spill prevention settlement" ? "2026-12-23" : accountabilityCheckedDate,
      evidence: "Primary records reviewed", outcome: isBmha ? "Penalty waived" : proposed ? "Final status unverified" : "Announced financial terms",
      enforcement: true, summary: action.note,
      significance: "The amount, legal purpose and disposition matter: a fine, reimbursement, land value, suspended obligation and waived penalty are different things.",
      actors: [action.name, action.source.publisher],
      response: "The cited publication describes the proceeding and announced result. Agreement terms are attributed to that record; later collections or completion are not presumed.",
      sections: [
        { heading: "How the action developed", paragraphs: [action.proceeding], sourceIndexes: [0] },
        { heading: "Documented result and limits", paragraphs: [action.result], sourceIndexes: (action.additionalSources?.length ? [0, 1] : [0]) },
      ],
      timeline: [{ date: financialDates[action.name], event: action.note, sourceIndexes: [0] }], money,
      unresolved: proposed ? ["The cited announcement and lodged proposal do not verify final decree entry, payment or termination. The historical comment period is not presented as open."] : ["This record is not an independent payment-receipt or completion audit."],
      sources: [action.source, ...(action.additionalSources ?? [])],
    };
  });

export const accountabilityStories: AccountabilityStory[] = [...curatedAccountability, ...financialStories, ...epaRemovalStories];

export function getAccountabilityForSite(siteId: string) {
  return accountabilityStories.filter((story) => story.siteIds.includes(siteId));
}
