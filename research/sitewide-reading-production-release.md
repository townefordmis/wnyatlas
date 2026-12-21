# Sitewide reading cleanup production release

Scott explicitly requested publication of the completed sitewide reading cleanup. This supersedes the preview-only restrictions in docs/repetition-preview.md and docs/sitewide-reading-preview.md.

Approved implementation commits: c9952a2 and 38d2e89. Production and origin/main were confirmed at 732252acf03fa9519e9749896cd538a6d1d5fa44 before release, with no intervening changes.

Scope: reduce repeated archive introductions across 235 place records; retain shorter pilot guides in native disclosures; keep single visible photographs, original image credits and review notes; simplify duplicated name/address blocks on 23 school detail pages while retaining original campus identification and embedded map previews. Main research, essential qualifications, source links, dates, bookmarks, trails, Explore next and homepage groups are preserved. Other narrative templates retain their single-opening layouts.

Preview checks passed: build/TypeScript, changed-file lint, all place/school routes, 48 responsive layouts and ten keyboard/deep-link/no-script/print flows. Legacy guide and school-reading anchors open retained details. A 353-story comparison preserved 22,845 original research blocks, 2,961 citation occurrences, original source/section targets, all 706 Explore next links and indexed text/group memberships. Original 308 structured records, 132 protected data/asset/configuration files, photographs and aerial evidence are unchanged. Critical school, DEC-number and incorrect-house-number searches passed. Physical phones, printers and screen readers were not tested; external report availability was not exhaustively rechecked.

Publish by fast-forwarding primary main, building with WNYATLAS_REDESIGN_PREVIEW=0 and VERCEL_ENV=production, then pushing through the existing Vercel Git integration. Ignored preview settings are not pushed. Generated pages and the matching search index must be deployed together.

Confirm successful Production deployment for the exact pushed SHA, then check public place/school disclosures, legacy bookmarks, single visible photographs, printed original introductions/sources, representative navigation, all preserved stories, critical search suggestions/submissions, groups and production metadata. Private evidence is kept under tmp/repetition-sitewide/release.

Rollback: restore the successful production deployment at 732252a or revert the complete reading-cleanup implementation and rebuild pages plus index. Preserve any later research.
