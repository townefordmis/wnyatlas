import { getPfasSearchText } from "@/lib/pfas-evidence";
import type { AtlasSite } from "@/types/site";

export function getDecSiteNumbers(site: AtlasSite): string[] {
  if (site.decSiteNumbers) return site.decSiteNumbers;
  // Older records keep regulatory identifiers in their DEC source links.
  return [...new Set((site.sources ?? []).flatMap(({ url }) =>
    [...url.matchAll(/(?:DecDocs\/|SiteCode=)([A-Z]?\d{5,6}[A-Z]?)(?=[/?&#.]|$)/gi)]
      .map((match) => match[1].toUpperCase()),
  ))];
}

function normalize(value: string) {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function matchesSiteSearch(site: AtlasSite, query: string, extraTerms: string[] = []) {
  const normalized = normalize(query);
  if (!normalized) return true;
  const numbers = getDecSiteNumbers(site);
  const numberQuery = query.replace(/^\s*(?:nys)?dec\s*(?:site\s*)?(?:no\.?|number|#)?\s*/i, "")
    .replace(/[^a-z0-9]/gi, "").toUpperCase();
  if (/^[A-Z]?\d{5,6}[A-Z]?$/.test(numberQuery)) {
    return numbers.some((number) => number.toUpperCase() === numberQuery);
  }
  const text = normalize([
    site.name, site.id, ...(site.aliases ?? []), ...numbers,
    site.municipality, site.county, site.category, site.summary,
    getPfasSearchText(site), ...extraTerms,
  ].join(" "));
  return normalized.split(/\s+/).every((term) => text.includes(term));
}
