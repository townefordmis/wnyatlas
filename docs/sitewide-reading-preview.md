# Sitewide reading cleanup — preview

Preview only. This extends the three-page repetition preview at c9952a2. Production remains 732252acf03fa9519e9749896cd538a6d1d5fa44; neither reading-cleanup batch is published.

## What changed

All 235 current place records already have a separate reader introduction. Their archive restart is now compact: the repeated name, location, original summary and review notes remain in a labeled native disclosure, while the main research and sources stay directly accessible. All four pilot reading guides remain available in Short reading guide; the primary navigation leads directly to the full record. Previous reader-* anchors still open the guide automatically.

Each existing photograph remains visible once by default. Generic place photographs stay in the main flow. Pilot photos remain in the opening; Canalside's unique archive photograph, where present, stays visible beside its separate boundary presentation. Original image copies, captions, credits and review notes remain available in the archive disclosure and print. No image, factual text, source link, review date or asset file was deleted.

On all 23 standalone school records, the duplicated campus name/address block is retained in Original campus identification. A clear Property history and evidence heading introduces the unchanged research. School identity remains at the top, every institution identifier remains in the technical record, and embedded school/map previews keep their self-contained headings, addresses and full-record links.

The sitewide inventory also found repeated warnings attached to different findings and some evidence repeated between maps and their accompanying narrative. Those retain their context. Research articles, investigations, trails, chemical profiles, community guides, groups and directories keep their existing single-opening layouts.

## Review

- http://localhost:3130/sites/canalside-north-aud-block#full-research-record
- http://localhost:3130/sites/cherry-farm#full-research-record
- http://localhost:3130/schools/140600010119#campus-record
- http://localhost:3130/sites/love-canal#reader-history — retained guide link.

## Verification

Build/TypeScript, changed-file ESLint and git diff --check passed. Every place and school route was checked: 235 archive openings and 23 campus disclosures. Browser checks passed 48 phone/tablet/desktop layouts and ten keyboard/deep-link/no-script/print flows. All four pilots' old guide links, school reading anchors, embedded school records, photographs and retained print content passed.

The sitewide comparison passed on 353 stories: 22,845 original research blocks, 2,961 source-link occurrences, original anchors, all 706 Explore next links, and original indexed text/group memberships remain. Critical school, DEC-number and incorrect-house-number searches passed. Original data/asset hash comparison is retained with the source manifests.

Headless Edge and emulated touch were used. Physical phones, printers and screen readers were not tested; external report availability was not exhaustively rechecked. Index version: 16e2ff4857fddc1f9b2c.

Reproduce with pnpm preview:build, pnpm preview:start, node scripts/sitewide-reading-browser-check.mjs, node scripts/test-explore-next-sitewide.mjs and node scripts/test-phase-four-search.mjs. Set PLAYWRIGHT_MODULE and EDGE_PATH to the available local installation. Private baseline, inventory, source manifests and screenshots/results are under tmp/repetition-sitewide/; the full preserved-story comparison remains under tmp/explore-sitewide/.

No deployment is authorized. Reverting this preview commit restores the three-page version at c9952a2. Restoring the currently published presentation uses 732252a. Rebuild the pages and matching generated index together and preserve later research during any rollback.
