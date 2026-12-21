# Usability and story introductions — review preview

Preview only. Production remains at eee9808d5bed3b7406540264d300c9fc5a78d6eb. This implements the owner's small cleanup request, not the broader Phase 5 document.

## Review

- http://localhost:3130/search?q=Waterfront+School — one query field; header Search focuses it without clearing the query.
- http://localhost:3130/groups/schools-daycares and /places — the same cleanup; existing filters, rankings and pagination remain.
- http://localhost:3130/schools/140600010119 — readable school breadcrumb, no link looping to the current school record, new sourced introduction.
- http://localhost:3130/sites/buffalo-river — a short fire-and-recovery introduction above the full original record.
- http://localhost:3130/research/ub-reactor — a short closure introduction above the complete existing evidence.
- http://localhost:3130/ — groups remain first, with the same twelve labels, destinations and memberships.

## Editorial checks

The new text is isolated in src/data/story-openings.ts and rendered by src/components/story-opening.tsx. Original structured research, source lists, review dates, map data and assets are untouched.

Buffalo River: the EPA-hosted John Hartig presentation, PDF page 9, confirms the January 24, 1968 fire and pollution; EPA's restoration project list supports sediment removal and habitat work. Waterfront: the DEC-hosted March 25, 2005 plan, section 2.1 / PDF page 9, identifies the filled Wilkeson Slip beneath part of the school, its filling by 1915 and the adjacent gas works. UB: the August 14, 2018 NRC Federal Register notice confirms license termination and release of the former reactor site for unrestricted use. Each introduction has visible source links and a qualification beside the summary.

The existing 2002 Waterfront investigation and its 29-test-pit findings remain intact; no newly written test-pit claim depends on fresh extraction of that scanned report. The new UB opening links the original closure notice; its existing historical wastewater evidence and unresolved route discussion remain below.

## Build and checks

Use Node 24 and pnpm 11. Run `pnpm preview:build` then `pnpm preview:start`; retain the matching generated index and pages. For local review use WNYATLAS_REDESIGN_PREVIEW=1 and VERCEL_ENV=preview in an ignored environment file.

Verification commands: changed-file ESLint; `node scripts/test-phase-four-search.mjs`; `node scripts/usability-story-browser-check.mjs` with PLAYWRIGHT_MODULE and EDGE_PATH pointing to the local Playwright/Edge installation. Private before/after captures, source manifests, index comparison and screenshots are under tmp/usability/. This is a focused check of affected pages plus preservation of all existing indexed records/text/memberships and original data/assets, not a new exhaustive external-link audit.

Browser checks use headless Edge and emulated touch; physical iOS/Android, real software keyboards and screen readers are not claimed tested. Existing external citations are retained; their availability is not exhaustively rechecked.

## Rollback

No deployment is authorized. Discard this preview branch to return to the published Phase 4 revision. If later approved and deployed, revert the usability preview commit and rebuild pages and index together. No changes to the homepage ordering, search ranking or original research need to be reconciled.

## Verified preview results

Build and TypeScript passed; changed-file ESLint and git diff --check passed. Browser checks passed 24 layouts and six flow checks, including print and no-JavaScript browsing. Original research blocks, external citation destinations and rendered reading anchors were retained on the homepage and three edited story pages. All 308 original structured records, 129 protected original data/asset/configuration files (including 41 public assets), existing aerial evidence and all 1,980 existing index records/text/memberships were preserved. The index now has 1,982 entries because two page-specific source references were added. Critical school, DEC-number and wrong-house-number regressions passed. Index version: 81fb54ef614046d76a5e.


## Explore next follow-up

Two ordinary next-story cards now appear after the research on Buffalo River, Waterfront School and the UB reactor. The links point to existing published stories; captions explain a shared topic or separate property history. The UB/Bird Island card explicitly does not establish a wastewater route. The homepage, group order, original research and source lists are unchanged. The cards work without an additional client script and are hidden in print. Focused browser command: node scripts/explore-next-browser-check.mjs.

Explore next validation passed: nine responsive layouts, all six destination and Back-position checks, no-script links and the groups-first homepage. Changed-file ESLint, full build/TypeScript and critical search/index preservation checks passed. Updated index version: 4fb914c16d1967e7543c. Nothing published.
