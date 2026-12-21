# Phase 4 review preview

Review only; this branch has not been pushed, merged or deployed. Production remains at e5fc0295015308bc87a9558aaaebc1f8a3990005.

Preview: http://localhost:3130/

## Changes to review

- One generated public-content search serves suggestions, submitted searches, group directories, Places A–Z and map place matching. Waterfront School, Waterfront Elementary and both Tapestry campuses have readable full records; school/property/proximity evidence stays separate.
- Twelve browse groups immediately below the homepage navigation, one responsive header search area, persistent URL filters, pagination, keyboard/touch suggestions and no-JavaScript search. Existing topic shortcuts and shared place filters remain available.
- Twenty-three school campus detail pages reuse the original research renderer, sources and evidence classifications. New pages have canonical share links, social images and copyable citations.
- The existing visual design, map geometry, research records and citations are retained.

## Build and index

Use Node 24 and pnpm 11. `pnpm install --frozen-lockfile`, then `pnpm preview:build` and `pnpm preview:start`. `pnpm dev` also creates the index before starting development. The build first renders the content, captures public text locally on temporary port 3137, then builds the pages and matching index together. Port 3137 must be free. Do not run bare `next build` as a release build. The generated index is ignored by Git and included in Next output tracing. Only its small version token enters client components; suggestions use an API. A stale client/index version gets HTTP 409 rather than silently wrong results.

The reviewed version is 64066e3e5457ca132d71: 1,980 searchable records, including 235 physical places, 23 campuses and 1,482 unique source-reference destinations; 396 canonical content responses and five public local data documents were captured. These counts are different measures, not a count of contaminated sites. All 34 existing aerial frames are included. External reports are reference metadata unless explicitly labeled local document text.

## Validation

- Two-stage production-mode preview build passed (405 generated static pages).
- `node scripts/test-phase-four-search.mjs` passed the original failing school cases, exact DEC number and wrong-house-number controls.
- `node scripts/test-archive-coverage.mjs` passed 3,114 title/alias/address/agency retrieval cases and seven critical first-place fixtures; twelve group memberships and conservative typo controls passed.
- Existing community, nearby and site-search regressions passed. Town and City of Tonawanda remain separate.
- `node scripts/phase-four-browser-check.mjs` passed 48 responsive layouts and 13 flow checks, including first-tap results, keyboard behavior, filter/history/scroll recovery, pagination, no-script browsing, print, citation copy and distinct error/zero states. Set PLAYWRIGHT_MODULE and EDGE_PATH for the available local Playwright/Edge installation.
- `node scripts/phase-four-preservation.mjs` compared 727 baseline URLs with 974 after-capture URLs, 308 original structured records, 41 original local assets, 129,453 content comparisons, 4,324 citation occurrences and 146,675 internal-link occurrences. Zero unresolved content losses or broken internal targets.
- Targeted ESLint had zero errors and two pre-existing-in-extraction unused-import warnings. Build TypeScript validation passed.

Private reproducible audit artifacts are under `tmp/phase-four/`: before/after source manifests and rendered inventories; index-coverage.json; search-ranking.json; content-diff.csv; citation-diff.csv; attachment-and-image-diff.csv; internal-links.csv; preservation-summary.json; group-crosswalk.csv; browser/results.json and desktop/mobile PNG screenshots. The baseline checkout and matching built pages remain at the sibling phase-four-baseline/wnyatlas checkout on port 3135. `scripts/preservation-source-inventory.mjs` and `scripts/historical-crawl.mjs` produce source/render inventories; the HTML parser is `scripts/preservation_html.py`.

## Scope and remaining limits

Headless Edge/emulated touch and a developer walkthrough were used, not real student, assistive-technology or iPhone/Android testing. External citation availability was not exhaustively rechecked; preserved URLs are not claimed reachable. External PDF content was not downloaded or OCRed. There is no established daycare-only inventory. Two campuses outside the seven existing verified municipal boundaries (Lewiston-Porter and Royalton-Hartland/Middleport) retain searchable mailing addresses and verified county, with municipality unassigned rather than guessed. The sole new county supplement is Niagara for Lewiston-Porter, cited visibly to Orleans/Niagara BOCES' component-district list. Group membership describes reading topics, not contamination or exposure.

## Rollback and publication

No publication is authorized yet. Review the local preview first. Discarding this branch restores the unchanged production checkout. If deployed after approval, revert the entire Phase 4 commit and rebuild/deploy the previous revision; restore the pages and generated index together. Never roll back just the version token or just the index. Re-run the critical school, DEC-number, school-share and map queries after any authorized deployment.


