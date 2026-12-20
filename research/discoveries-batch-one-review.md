# Five new discoveries — owner-review preview

**Nothing published or pushed.** Branch: `codex/discoveries-batch-one`. Baseline/main: `6ff84f7ae4fc87a29b7703b3515271b6eb4e14a3`.

Review the collection at http://localhost:3130/discoveries or try **Another fact** at http://localhost:3130/#did-you-know. There are now six source-checked entries in this preview: the unchanged Bethlehem shoreline discovery plus the five additions below. “Approved” in the existing data model means eligible after source checking; owner publication approval is still pending and the branch is not deployed.

## New material and evidence

| Permanent preview page | Verified finding | Source and locator | Important limitation |
|---|---|---|---|
| [Times Beach](http://localhost:3130/discoveries/times-beach-dredged-material-bird-habitat) | The disposal facility received Buffalo River navigation-channel sediment in 1972–1976; vegetation and birding followed. | [USACE, October 6, 2014](https://www.usace.army.mil/Media/News/NewsSearch/Article/503312/restoring-quality-habitat-and-combating-invasive-plants-at-times-beach/), opening disposal/history paragraphs. | Habitat is not proof that contaminants were removed; the article is not a current safety assessment. |
| [Scajaquada Creek](http://localhost:3130/discoveries/scajaquada-creek-underground-reaches) | The creek has underground, straightened, widened and concrete-armored reaches. | [Buffalo Niagara Waterkeeper feasibility-study page](https://bnwaterkeeper.org/scajaquada-feasibility-study/), Background. Waterkeeper is the non-federal project sponsor. | This is not a parcel-level pipe map or a water-quality finding. No exact buried length or completed restoration is claimed. |
| [Buffalo River](http://localhost:3130/discoveries/buffalo-river-fire-january-1968) | The river burned January 24, 1968; subsequent projects removed contaminated sediment and restored habitat. | [John Hartig / IAGLR presentation, hosted by EPA](https://www.epa.gov/sites/production/files/2019-12/documents/how_restoring_polluted_waters_leads_to_rebirth_of_great_lakes_communities.pdf), PDF pages 9–10. | Historical fire and later restoration do not establish current swimming safety or removal of every contaminant. The presentation is attributed to its author, not represented as EPA-authored. |
| [Linde](http://localhost:3130/discoveries/linde-wartime-uranium-processing) | Linde processed uranium ore in Tonawanda for the Manhattan Engineer District during 1942–1946. | [DOE Tonawanda site](https://www.energy.gov/lm/tonawanda-new-york-site), History; cross-checked against [USACE Linde history](https://www.lrd.usace.army.mil/Missions/Projects/Display/Article/3612342/linde-site/). | No inference of uranium in unrelated fill or an unverified destination. Liquid and solid waste routes remain distinct. |
| [Love Canal](http://localhost:3130/discoveries/love-canal-unfinished-power-project) | An unfinished power-canal/model-city proposal preceded waste disposal. | [Eckardt C. Beck, EPA Journal, January 1979](https://www.epa.gov/archive/epa/aboutepa/love-canal-tragedy.html), opening historical account; linked from the existing [EPA history index](https://www.epa.gov/history/epa-history-love-canal). | The 1979 account is historical, not a statement of current conditions or later cleanup status. Its medical anecdotes and disputed historical particulars are not repeated in the discovery. |

Source checking occurred December 19, 2026 in America/New_York (December 20 UTC). Each addition stores its immutable ID, optional display title, parent record ID, full-record fingerprint, citation ID, source URL, precise source locator, caveat, reviewer/status and recheck date. The existing Bethlehem entry is preserved field for field.

The original DEC Love Canal page was readable through the research reader but returned 403 to direct and automated-browser requests. The new discovery therefore links to the accessible official EPA historical account and retains the source-index chain. The date range from DEC was removed from the new copy because the replacement article does not establish that precise range. Existing DEC citations in the full research record were not changed.

The Buffalo River PDF was read through the research reader and initially retrieved directly as a valid PDF (HTTP 200). Later native requests intermittently failed TLS negotiation; the original URL and its observed redirect remain recorded, without a claim that every client can always fetch it. Other checked source pages returned 200. Detailed access attempts are in private `tmp/discoveries/source-access.json` and `source-retry.json`.

## Changes to the Atlas

- Five entries added through companion `src/data/discovery-batch-one.ts`; no original site or update entry rewritten.
- Optional title/source-locator/direct-document fields let the existing discovery page and social image identify each fact clearly. The source-index link remains when a direct supporting document is supplied.
- Every new entry gets its own `/discoveries/<immutable-id>` page, initial-HTML Open Graph metadata, 1200 × 630 social PNG, Copy link, Facebook target and supported native sharing. No new image licensing or historical-photo claim is introduced.
- The homepage now exercises its existing **Another fact** control. Rotation preserves keyboard focus and updates both the permanent link and sharing target. Refresh returns to the stable daily selection based on the New York date.
- The current live site remains unchanged. Preview share controls correctly contain future production URLs; Facebook cannot retrieve unpublished additions until a later approved deployment. Local page and PNG previews are available now.

## Validation and preservation

Build/TypeScript, lint, original record equality, new fact/citation/fingerprint checks and sharing/rotation browser checks were run. Coverage includes zero/one/multiple eligibility, draft/withdrawn/expired/stale facts, New York midnight and DST, all six permanent pages and social images, all six rotation/copy/Facebook targets, focus, reload stability, fresh-tab permanence, no JavaScript, and expanded sharing at 320, 390, 768 and 1440 pixels.

Fresh baseline: 508 URLs and 146 protected files. The preview adds five URLs, reaching 513. All 235 original places, 21 original updates, 29 original place images, original source/citation relationships, geometry and original Bethlehem fact remain. Of 146 protected original files, 143 remain identical; the three reviewed changes are the additive fact catalog import, optional fact fields and title helper. Homepage fact text and links now rotate, while the original permanent Bethlehem page remains intact. Generated React form IDs are not editorial fragments. The reviewed checker rejects other unexplained changes.

Private recovery bundle `tmp/discoveries/baseline.bundle` was verified and restored cleanly at `6ff84f7` into sibling `../baseline-restore`. No environment secrets were bundled. Detailed results, source-access records, mobile screenshots and six sample card PNGs are in `tmp/discoveries/`. Original field snapshots are in `tmp/phase-two/`, freshly captured for this batch.

```powershell
pnpm.cmd preview:build
pnpm.cmd lint
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/test-discovery-batch.mjs
# Set PLAYWRIGHT_MODULE and EDGE_PATH for the installed Playwright/Edge:
node scripts/check-discovery-batch-browser.mjs
$env:ATLAS_URL='http://localhost:3130'
$env:ATLAS_PRESERVATION_DIR='tmp/discoveries'
$env:ATLAS_BASELINE_COMMIT='6ff84f7'
$env:ATLAS_REQUIRE_READING_LAYOUT='1'
node scripts/redesign-preservation.mjs compare
node scripts/review-discovery-preservation.mjs
```

The raw comparison reports the deliberately changed catalog fields and rotating homepage content. Use the reviewed comparison to assess research preservation. Existing six baseline 404s remain unchanged. Automated Edge/mobile viewports were used; physical devices, real OS share sheets, screen readers and Facebook's logged-in composer/cache were not certified or posted to.

## Reopen or release later

Checkout: `C:/Users/ScottThompson/.codex/worktrees/discoveries-batch-one/wnyatlas`. Run `pnpm.cmd preview:start` after building if the local server stops. The ignored preview environment enables the banner/noindex and disables production measurement. Source changes are isolated, reversible commits; main needs no rollback because it has not changed. Before any approved publication, fetch/reconcile current main and rerun these checks. Preserve newer research rather than replacing it with a historical snapshot.
