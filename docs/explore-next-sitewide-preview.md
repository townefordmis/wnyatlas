# Sitewide Explore next — preview

Preview only; production remains at d0f051fcc6d9159dffb6fd6f17f7208726cb659e.

Two next-story links now appear on 353 published story pages: 235 places, 23 school campuses, 35 accountability investigations, 23 chemical profiles, seven community guides, four trails, six discoveries and 20 research articles. The six previously approved recommendations on Buffalo River, Waterfront School and the UB reactor are retained verbatim. The homepage, groups, search results and directories keep their existing navigation.

The cards prioritize published site connections, linked investigations/trails, explicit place relationships and links already present in the story body. Remaining slots use labeled broader topics or wider regional reading. Connection summaries keep their existing evidence limits. A suggested topic does not establish a waste shipment, shared plume, exposure or legal finding. Withdrawn/review-needed discoveries retain their pages but are not newly promoted as destinations.

The shared server component reads the checked-in, reviewable src/data/explore-next-links.json. It adds no client-side recommendation script. Self-links and duplicate destinations are excluded. Existing, server-rendered destination anchors are retained; optional client-only fragments use the complete record as the new card destination. Original links in the research are untouched. Search excludes navigation text as before.

## Review links

- http://localhost:3130/sites/bethlehem-steel#explore-next-heading
- http://localhost:3130/sites/love-canal#explore-next-heading
- http://localhost:3130/groups — choose a subject and open a full record.

## Verification and evidence

The baseline is captured in tmp/explore-sitewide/before-source.json, before-index.json and before-pages.json. The review manifest with per-story destinations/reasons is coverage.json; after-pages.json and preservation.json hold the rendered comparison. Browser screenshots/results are in tmp/explore-sitewide/browser/.

Commands: pnpm preview:build; pnpm preview:start; node scripts/test-explore-next-sitewide.mjs; node scripts/explore-next-sitewide-browser-check.mjs; node scripts/test-phase-four-search.mjs. Set PLAYWRIGHT_MODULE and EDGE_PATH to the available local Playwright and Edge installation. Tests use headless Edge and emulated touch; physical phones and screen readers are not claimed tested. Existing external source availability is not exhaustively rechecked.

To refresh recommendations after later content changes, serve the current built content locally, run scripts/generate-explore-next.mjs with ATLAS_URL set to that local origin, review the manifest changes, and rebuild pages and the matching search index. The original three curated pairs live in src/data/explore-next-curated.json. This is navigation data; the Phase 4 public-content index remains the search system.

The story scope excludes search/group/place directories, public-health data dashboards, contact/methodology pages, and legacy redirects; canonical story destinations receive the new links. No original story, research section, source list, map data or attachment is replaced.

## Publication and rollback

No deployment is authorized. Keep this branch isolated for review. If approved later, publish the complete change and generated index together using the existing release workflow. Rollback restores the complete prior revision at d0f051f, or reverts only this sitewide navigation commit while preserving any newer research.

Card descriptions use the destination’s original published summary where available, or retain the full published connection note and its qualifications. When a story links both narrative records and chemical definitions, the narrative reading is offered first. This affects discovery links only; search ranking is unchanged.


## Final verification

Build/TypeScript, changed-file ESLint and git diff --check passed. All 353 story pages render one block with two distinct non-self destinations; all 706 targets and retained destination anchors passed. The comparison preserved 22,845 original research blocks, 2,961 citation occurrences, all original story anchors, all 1,982 indexed records/text/group memberships, 308 original structured records, 130 protected original data/asset/configuration files, 41 public assets and the original aerial evidence. The six original recommendations remain verbatim. Browser checks passed 40 responsive layouts and eight keyboard/Back-position flows, with no-script links across every story type. Critical school, DEC-number and wrong-house-number searches passed. Index version: 927d152752a0b79f4e39. No deployment performed.

