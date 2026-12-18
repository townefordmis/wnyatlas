# WNY Atlas redesign preview — December 18, 2026

Production baseline: `96622fe`. Work branch: `codex/redesign-preview`.

**Owner review only. Nothing was pushed, merged or deployed.** The production checkout remains on the baseline with its existing untracked `.tmp/` and `outputs/` left untouched.

## Open the preview

The local review server runs at <http://localhost:3130>. It is bound to this computer, has a visible preview banner, blocks indexing and disables analytics and the homepage visitor counter.

Pilot pages:

- <http://localhost:3130/sites/bethlehem-steel>
- <http://localhost:3130/sites/canalside-north-aud-block>
- <http://localhost:3130/sites/love-canal>
- <http://localhost:3130/sites/leslie-street-asbestos-dump>

To restart: run `pnpm.cmd preview:start` from this worktree. `.env.local` contains only preview flags, is ignored by Git and must remain set to `WNYATLAS_REDESIGN_PREVIEW=1` and `VERCEL_ENV=preview` while reviewing. Build with `pnpm.cmd preview:build`.

## What changed

- One shared header with six navigation groups, native disclosure menus, keyboard Escape/focus return, persistent access to search and an expanded evidence/footer index. The 17 old header destinations are mapped in `redesign-navigation-crosswalk.json`.
- A new homepage with one prominent search field, nine topic links, three featured stories, a community selector and list, a lightweight location overview, recent updates and evidence standards. Original landmark links, homepage reading, important qualifications and source links remain accessible in a disclosure.
- The original full map opens on demand. `#map`, legacy map-control anchors and `?map=canalside#map` still activate it. Its existing controls, 235 markers, boundaries and CSO 017 layer remain available. No new geocoder or visitor-location collection was added. The community selector uses existing municipality labels; it is not a new community-boundary dataset.
- Four optional presentation records add 70–74-word introductions, scoped status, dated review information, inline source links and a short reading sequence. Complete original research remains expanded below them. Other place renderings retain their existing research structure.
- North Aud's outline is rendered directly from the existing DEC service, with geographic proportions retained and a clear property-versus-contamination explanation. Its agency folder was rechecked; the November 2, 2026 draft remains the newest listed work plan.
- A grouped search results page supports ordinary GET forms, including with JavaScript disabled. Original names, EPA/DEC numbers, aliases, Trails and Enforcement searches remain usable.

## Preservation results

| Item | Baseline | Preview | Result |
| --- | ---: | ---: | --- |
| Mapped places | 235 | 235 | Unchanged source data and coordinate audit |
| Accountability stories | 35 | 35 | Unchanged source data and audit |
| Captured URLs / query views | 495 | 497 | Every baseline URL retained with the same status |
| Original content, asset and configuration hashes checked | 124 | 124 | All match |
| Original header destinations | 17 | 17 | All reachable through ordinary links |
| Pilot summaries | 0 | 4 | New optional data; originals untouched |

The repeatable comparison checks original site-article text in full, source-to-claim links within original paragraphs/list items/table cells/captions, source URLs including PDF fragments, original section IDs, images, titles and canonical URLs. Controlled original data, library, type, database-schema, public-asset, lockfile and Next configuration hashes are checked separately. The fixture self-test detects a removed citation, removed anchor, changed URL/record identity, changed source hash, reassigned claim citation and removed research text.

Only hostnames and generated favicon cache-busting queries are normalized in the link comparison. The favicon file and its public path were not changed. Newly added presentation markup and preview-only indexing/analytics behavior are intentional differences.

The six pre-existing 404 paths are retained as identified baseline issues, not newly introduced regressions: `/health/county`, `/research`, `/research/radiological`, `/risks`, `/sites`, `/sites/diaz-chemical`. They are listed in the comparison report for separate repair. This is not a claim that every external citation or every original link was already working.

## Checks performed

- Baseline and final production builds passed using Next 16.2.11's Webpack builder. Turbopack rejected the dependency junction used to isolate this worktree; the production Next configuration and dependency lockfile were not changed. This local builder distinction needs rechecking before a production release.
- Changed-file ESLint, existing site-search tests, coordinate bounds/duplicate checks and Accountability audit passed.
- Preservation crawl passed: 495 original URL/status/title/canonical/link/anchor comparisons and 124 original content/asset/config hashes. Final item-level report: `tmp/redesign/comparison.json`.
- Edge browser automation passed at 320, 390, 768 and 1440 CSS pixels for the homepage and all four pilots; no horizontal overflow, duplicate IDs or extra H1 headings were found. No page JavaScript errors remained.
- Menus, Escape and focus return; exact-name/alias/agency-number search; no-result language; native search without JavaScript; original deep links; deferred map loading; saved Canalside entry; 235 markers; and CSO layer toggles passed.
- A 720-CSS-pixel / 2×-density context checked 200%-equivalent reflow. This is not a substitute for a human browser-zoom or screen-reader review.
- Original source sections and research stayed readable with scripts disabled on all four pilot pages.
- Printed Love Canal to PDF and inspected first/final pages and extracted text. All 16 pages, captions and final source URLs were present. Print styles omit preview controls and expand disclosure content.
- Preview robots metadata, lack of Google Analytics script and lack of visitor-counter requests were checked.
- The live DEC outline was successfully rendered in the North Aud pilot.

## Evidence, screenshots and recovery

Private local test artifacts are in ignored `tmp/redesign/`: baseline manifest, comparison report, before/after desktop and phone screenshots, full homepage screenshot, agency-outline screenshot and Love Canal print PDF. `redesign-preservation-results.json` records a compact review result without duplicating all original article text.

`tmp/redesign/baseline.bundle` contains recoverable tracked code/content/assets/history. It passed `git bundle verify`. A separate clone was checked out at `96622fe`, had a clean status and matched the original Git tree `54f39fc5d3ad0cded68bb1b810ae10c55ff70a69`. That disposable restored checkout is outside the TypeScript project at the sibling `baseline-restore` directory. The production checkout was not restored or modified.

This snapshot covers Git-controlled material, not live external databases or agency-hosted documents. External mutable data stores were left unchanged and were not exported. The preview retained their existing readers and URLs; preservation of their remote contents is unverified. External citations were retained; this work did not exhaustively revalidate every remote document.

## Before release

Scott should review navigation wording, homepage emphasis and the four summaries. No first-time reader or screen-reader user participated in this work, and no physical phone browser was tested. A full WCAG 2.2 AA audit, native browser zoom, broader remote-link review and real-device testing remain outstanding.

Community pages, stable jurisdiction IDs, a glossary, full map-state persistence, additional imagery and template rollout beyond the four pilots are deferred. Nearby-distance tools and optional geolocation were subsequently added to the local preview; see `nearby-search-preview-review.md`. The original map's research controls remain available; no promise of full saved-state behavior is implied.

Release still requires explicit owner approval. Before release, compare against the then-current production commit and incorporate newer research. Roll back presentation changes through this branch or rebuild the original commit; do not replace newer research with this baseline snapshot.
