# Phase 2 preview — December 18, 2026

Initial preview: http://localhost:3130/. The owner subsequently said “Publish it,” explicitly approving production publication and superseding this handoff’s original preview-only restriction. See the production release record for the final preflight and publication procedure. Statements below about an unchanged live checkout describe the preview checkpoint.

Branch: `codex/phase-two-refinements`, checkout `C:/Users/ScottThompson/.codex/worktrees/redesign-preview/wnyatlas`.
Starting/live revision: `3f97614ec91fab1b3595c57fe39f68fa052a696e`. Production checkout remains at that revision.

## What changed

1. **Communities:** 72 canonical municipal choices grouped by county, using Census GEOIDs. The seven existing guides retain their municipal boundaries, nearby lists and review rules. Other choices open classified research results, rather than empty guides. Regional and ambiguous labels have a visible results route. Native forms work without scripts; the chosen municipality survives Back navigation. The old map query format remains supported.
2. **Featured stories:** Bethlehem Steel, Love Canal and Buffalo River now lead with their names and a separate hook. Positions, photographs, original text, credits and record destinations remain. Original headlines remain visible in the expandable homepage reading and searchable.
3. **Recent updates:** three distinct reader-facing stories. Both December 17 EPA entries remain separate, dated archive entries with new stable fragment links. The original filtered accountability URL, query and fragment are unchanged. Cherry Farm copy retains uncertainty and distinguishes the later Sump 4 blockage from older repairs.
4. **Footer:** one shared footer, four groups, original unique destinations and contact control, full unchanged human/AI disclosure, and preserved deep links. The homepage evidence statement has one main evidence link; additional original reading remains expandable.
5. **Did you know:** one verified Bethlehem shoreline fact, tied to a stable record fingerprint and EPA citation. It includes the separate uranium limitation. Daily selection uses America/New_York, remains stable during reading, renders without scripts, and supports approved/withdrawn/expired items. A changed source record automatically withholds the fact pending recheck. No rotation button appears with one eligible item.
6. **Reading/media batch:** audited all 235 introductions. None were missing; 233 original summaries were shorter than 60 words. Added 60–90-word, source-linked introductions to Cherry Farm and Southtowns AWTF. Complete original summaries, technical articles and review dates remain. All 29 original place images, credits and URLs remain; no new photographs were added without verified rights and location. Other short summaries remain candidates for later review, not automatically approved rewrites.

## Crosswalk and geographic limits

The actual baseline has **73 original labels**, rather than the 70 estimated in an early progress note. Every original exact result set remains available. [Machine-readable crosswalk](../src/data/community-directory.json) contains every original ID, canonical destination, explicitly retained unresolved ID and newly included ID. Canonical municipal results naturally add records compared with a single original spelling; these additions are itemized, not hidden by equal totals.

All 73 unions of mapped destinations plus retained unresolved results contain every original ID: **zero missing IDs**. All 73 exact legacy result pages were independently checked. Each of the 72 canonical destinations was checked for record identity or correct guide redirection. Village county grouping uses interior samples against official municipal geometry; a shared border alone does not establish membership. Gowanda appears in a combined Cattaraugus / Erie grouping. Villages and towns remain different municipalities.

Five legacy memberships require explicit retained unresolved results: Woodlawn Beach under Blasdell; Anderson Cleaners under Jamestown; NFSS under Lewiston; Pettit Flume under North Tonawanda; and the regional Niagara River record. This is a discovery crosswalk, not a correction to the original research wording. Original unqualified Niagara and Tonawanda wording also remains flagged for interpretation review. Verified point containment never establishes the jurisdiction or contaminated boundary of an entire waterway or parcel.

Existing guide counts are unchanged:

| Guide | Inside | Nearby | Wider area | Review |
|---|---:|---:|---:|---:|
| Buffalo | 47 | 50 | 3 | 0 |
| Hamburg | 3 | 27 | 0 | 0 |
| Lackawanna | 3 | 35 | 0 | 0 |
| Town of Tonawanda | 19 | 46 | 1 | 2 |
| City of Tonawanda | 3 | 48 | 1 | 0 |
| Niagara Falls | 24 | 34 | 2 | 0 |
| Cheektowaga | 7 | 56 | 2 | 0 |

Identification and new point checks: [Census municipal layer](https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Places_CouSub_ConCity_SubMCD/MapServer/1), [incorporated-place layer](https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Places_CouSub_ConCity_SubMCD/MapServer/4). Existing Tonawanda guides retain the previously verified Erie County geometry rather than replacing it with Census outlines. Snapshot inputs are in private `tmp/phase-two/census-*-geometry.json`; regenerate with `node scripts/build-community-crosswalk.mjs` after refreshing those inputs and reviewing changes.

## Editorial evidence

- **Bethlehem:** [EPA site description](https://www.epa.gov/hwcorrectiveactioncleanups/hazardous-waste-cleanup-tecumseh-redevelopment-incorporated-lackawanna) directly describes approximately 440 acres of manmade land containing slag and plant wastes. The fact uses this existing citation, not the DEC landing page as if it contained that figure. The existing federal uranium sources and limitations remain in the full record.
- **Cherry Farm:** DEC's [current directory](https://extapps.dec.ny.gov/data/DecDocs/915063/) lists the March 2026 review, May pipe-replacement plan and October shoreline submission. The existing review extract states Sump 4 water was not processed in fourth-quarter 2025. The [May plan](https://extapps.dec.ny.gov/data/DecDocs/915063/Work%20Plan.HW.915063.2026-05-05.Sump_Line_Replacement_WP.pdf) was retrieved again; SHA-256 `d86c92ea1548c1a6f5cce2e0bb842f90bcbcdc53044e100488a388d641d74ef00` matches the earlier checked PDF. It proposes replacement, not completed construction. Older Sump 4 and Sumps 1–3 reports remain separately linked. No new claim of current blockage, untreated discharge or completed repair was added.
- **Southtowns:** [county bid notice](https://www3.erie.gov/dsm/sites/www3.erie.gov.dsm/files/2025-05/d3c82_ashland-notice.pdf) and [February 13, 2026 contract closeout memorandum](https://www3.erie.gov/dsm/sites/www3.erie.gov.dsm/files/2026-04/item5c_closeout82.pdf). The closeout memo reports satisfactory contract completion; its repository path is April, which is not the event date. No unverified disposal quantity or receiving landfill was added.
- **Featured hooks and EPA/accountability news:** paraphrase existing linked records; they introduce no new locations, event dates, financial findings or waste-origin conclusions. Full dated entries remain unchanged. The Leslie Street location limitation remains visible.
- **Canalside:** original North Aud buried-soil / Great Lawn surface-soil distinction, source relationships, overlays and CSO 017 geometry were not edited.

## Validation and evidence

Run from this preview checkout:

```powershell
pnpm.cmd preview:build
pnpm.cmd lint
pnpm.cmd test:search
pnpm.cmd test:communities
pnpm.cmd test:nearby
pnpm.cmd test:nearby-geocoding
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/test-phase-two.mjs
$env:ATLAS_URL='http://localhost:3130'
$env:ATLAS_BASELINE_COMMIT='3f97614'
$env:ATLAS_PRESERVATION_DIR='tmp/phase-two'
$env:ATLAS_REQUIRE_READING_LAYOUT='1'
node scripts/redesign-preservation.mjs compare
node scripts/review-phase-two-preservation.mjs
node scripts/redesign-preservation.mjs self-test
# Set PLAYWRIGHT_MODULE and EDGE_PATH for your local Playwright / Edge installation:
node scripts/phase-two-browser-check.mjs
node scripts/phase-two-screenshots.mjs after
```

Build, lint, search, community, nearby/geocoding, Phase 2 data checks and preservation self-test passed. TypeScript also passed in the optimized build. The original search test was updated only to expect the newly available North Tonawanda municipal result; exact Town and City guide searches remain isolated.

Browser checks cover 40 page/viewport combinations at 320, 390, 768 and 1440 pixels, no horizontal overflow or duplicate IDs, one H1, keyboard story navigation, exact record identity, Back restoration, legacy and DEC-number searches, both dated EPA entries, archived fragment reveal, footer targets, 200% desktop zoom, and no-JavaScript municipal browsing and fact display. Daily-fact unit cases cover zero/one/multiple selection, future review, withdrawn/expired sources, repeat selection, and winter/summer New York midnight. Only one fact is currently approved, so the optional multiple-fact button is not exercised on the real homepage.

Preservation: **505 baseline URLs retained**, 506 URLs in the final ordinary-link crawl, **133 of 134 protected file hashes identical**. The only changed protected module is the reviewed additive community search wrapper; underlying search/research stores are unchanged. Every original article, claim/citation association, date, image, original link target, title, canonical and anchor is retained. The raw strict checker intentionally flags removed footer navigation descriptions and the replaced homepage update display blocks. The reviewed checker permits only those exact presentation strings and that one search module; it reports **zero unexplained changes**. It does not exempt original research paragraphs or citations. The checker self-test detects missing records, sources, anchors and altered citation relationships.

Item-level results: private `tmp/phase-two/unit-results.json`, `browser-results.json`, `reviewed-preservation.json`, `comparison.json`, `preview.json`, `introduction-media-audit.json`. Complete original field equality is checked independently against `content-baseline.json`.

Before/after screenshots: `tmp/phase-two/before/` and `tmp/phase-two/after/`, including desktop/mobile homepage, menu, selector, Hamburg, full Canalside record, updates and footer. These are local review artifacts, not public media.

## Limits and existing issues

- Six baseline URLs already returned 404 and still do: `/health/county`, `/research`, `/research/radiological`, `/risks`, `/sites`, `/sites/diaz-chemical`. No new internal response-status regression was found among the baseline routes. These are existing breadcrumb/legacy gaps, not evidence of new missing place records.
- A web-reader could not open the Cherry PDFs or the USACE Hamburg landing page. The May Cherry plan was independently retrieved with the native HTTP client and verified as above. No new Hamburg Nike introduction was approved from that inaccessible page. External source links were retained; the full third-party archive was not individually retested and is not reported as universally accessible.
- Tests used automated desktop Edge with mobile viewport emulation. Physical phones and a human screen-reader session remain untested. This is a review preview, not a claim of complete assistive-technology certification.
- No new image acquisition, 235-record rewrite, new repair-completion finding, or publication occurred. The owner can review later without keeping this chat open.

## Restore and release

Baseline bundle: private `tmp/phase-two/baseline.bundle`, verified by restoring cleanly to sibling `../phase-two-baseline-restore` at `3f97614`. Environment files/secrets were not included. Each refinement has a separate reversible commit; original footer and selector components remain in source for rollback.

To reopen locally: `pnpm.cmd preview:build`, then `pnpm.cmd preview:start`. The ignored `.env.local` enables the preview banner/noindex and disables production analytics/counter behavior. Do not use these preview settings for an approved production build.

Before any later approved publication, fetch current main, preserve and reconcile newer research, refresh the baseline and crosswalk, and rerun these checks. Revert affected presentation commits if needed; never overwrite newer live research with the baseline snapshot. This brief explicitly stops at preview.
