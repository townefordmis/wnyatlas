# Navigation repairs and preservation preview

The owner approved publication in chat after reviewing the repair preview. Runtime changes were validated at `8ea8cd2`; the approval update changes this document only. Private audit captures remain outside the published site.

## Changes

- Desktop, mobile and community links share the same rule for whether Open questions exists. Buffalo River and Cherry Farm have meaningful `#research` sections containing evidence limits already published in their full records, with citations. Their old missing fragments did not establish deleted research.
- Mobile menus use short labels grouped into Introduction and Full research record, natural page scrolling, Escape and close-on-selection. Jumps expand disclosures and focus destination headings while retaining original fragment IDs.
- Aerial years wrap on narrow screens. Existing periods, images, captions, source links, cautions and previous/next controls remain intact.
- Old menu/search bookmarks target the current controls. Seventeen Changed Waters bookmarks have meaningful targets in the server-rendered research record summaries.
- The no-JavaScript map fallback again explains that cleanup boundaries are not contamination plumes and the sewer point does not establish live discharge. Nearby search has an explanatory fallback.
- Six broken destinations are repaired: county profiles, research and exposure indexes, plus permanent redirects from `/sites`, `/sites/diaz-chemical` and `/research/radiological` to their relevant existing destinations.

## Preservation evidence

Checkpoints: A `96622fe` (last release before the original redesign), B `4be1093` (last before Phase 3), C `0351d78` (production before repair), and D (this branch). Eight successful production releases from A through C were verified against GitHub deployment statuses. All eight have source inventories. A/B/C/D have HTML inventories; intermediate releases were not separately rebuilt or browser-tested.

The known source union retains 235 places, 35 accountability records, four trails, 21 updates, seven community guides and six discoveries. Forty-one original public files retain their paths and bytes. No missing research record or original local asset was identified. The documented River Road and Mineral Springs corrections remain in place.

Comparisons cover records, public paragraphs and their attached citation URLs, tables, image references/captions, fragments, exports, geometry and explicit relationships. Query strings, PDF page fragments, dates, numbers and qualifications are preserved. Nested elements and query variants repeat text: CSV totals are **comparison occurrences, not independent facts**.

The earlier homepage redesign's promotional copy and map selection/loading labels are documented editorial changes. Research pages are checked independently. Community note paragraphs remain verbatim; 231 link-label occurrences now accurately point to existing original records and sources instead of absent research sections.

Private manifests, CSVs, deployment evidence and screenshots are in ignored `tmp/preservation/`. Its README describes the exact inputs and coverage. They are not included in the published site.

## Reproduction

1. Restore frozen A/B/C checkouts at the revisions above. Use the same lockfile and preview environment, disable analytics, and build with webpack. Serve each on its own port.
2. Run `node scripts/preservation-source-inventory.mjs ROOT OUTPUT.json` for each snapshot. It inventories checked-in exports, original public files and aerial definitions.
3. Run `node scripts/historical-crawl.mjs BASE ROOT OUTPUT_DIR SOURCE.json [RETAINED_BASELINE.json]`. Set `PYTHON_EXE` to Python 3; HTML parsing uses the standard library.
4. Build and serve D with `pnpm preview:build` and `pnpm preview:start`; export `tmp/preservation/D-source.json` and crawl into `tmp/preservation/D/`.
5. Set `PLAYWRIGHT_MODULE` and `EDGE_PATH` for Playwright/Chromium. Run `preservation-route-check.mjs`, `preservation-navigation-browser.mjs` and `phase-three-browser-check.mjs` from `scripts/`. The focused test expects C at port 3134; override with `ATLAS_BEFORE_URL`.
6. Run `node scripts/historical-preservation-audit.mjs`. It consumes the named private manifests and `published-union.json`, and fails for unresolved final regressions, missing records/assets, broken internal targets, duplicate IDs or unsuccessful negative controls.

Checks: webpack build, targeted lint, search/community/nearby tests, 45 existing Phase 3 layouts, 28 focused layouts, all 34 aerial panels, direct fragments/refresh/Back/Forward, emulated touch, keyboard, no-JavaScript and print. Negative controls remove a paragraph, detach an inline citation while retaining the bibliography, delete a fragment, substitute wrong-record content, substitute HTML/truncated PDF bytes, remove a real map feature and hide the last mobile option. Fixtures never modify production or the historical snapshots.

## Limits

The dated baseline starts at the verified A release. Earlier unknown releases/private bookmarks and external database/CMS history are not exhaustively audited. Twenty of 1,720 unique external references were sampled with bounded GETs: three transport failures remain unverified and 1,700 were not requested. All original references remain. PDF signature checks do not establish full-file validity or page counts. Headless Edge and emulated touch do not replace physical-phone or screen-reader testing; 720 CSS pixels is a reflow approximation, not physical browser zoom. New photographic pairs and discovery expansion are outside this navigation/preservation repair.
