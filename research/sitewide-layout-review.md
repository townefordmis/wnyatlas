# Sitewide reading layout — December 18, 2026

Request: apply the new layout throughout the site while retaining research and source links, and explain which GPT recommendations remain. This is a local preview on `codex/sitewide-layout`; the deployed release remains `65b377c`. No deployment of this follow-up was requested or performed.

## Relationship to the GPT brief

The original redesign handoff proposed shared templates across all records and essays after the four pilots. This pass implements that presentation phase: consistent introductions and facts for all 235 place records, shared reading controls across every page family, and common typography, spacing, link styling and narrow-screen behavior. The four separately reviewed pilot summaries remain. Other places reuse their existing published summaries; this pass does not manufacture 231 new editorial interpretations.

Every place now has a title, municipality/county, published introduction, record/evidence labels, editorial review date (or an explicit missing-date label), conditional links into its existing Today/Findings/Cleanup/Open questions sections, and a Full research record heading above the expanded original renderer. Cleanup status is not inferred from category or evidence level: the facts block links to the dated original findings, or states that the status is not established here. Original imagery, captions and source lists remain with their records.

Research essays, chemical profiles, health pages, accountability stories, connected stories and indexes use the shared reading tools and typography while retaining their narrative order and specialized maps, charts, tables and controls. The toolbar offers Back to map, places, methodology and corrections. Pages that already have section menus retain those menus; other pages receive a closed-by-default contents disclosure after hydration, with keyboard navigation and Escape/focus return. Existing anchors are untouched; headings without an ID receive a namespaced target based on their title. Original HTML, citations and existing links remain available without JavaScript. The new automatically generated contents list requires JavaScript.

## Recommendations still separate

- New community pages using stable municipality IDs and verified jurisdiction distinctions.
- A glossary and first-use definitions throughout the archive.
- Individually edited plain-language narratives, exposure/accountability summaries and timelines for every remaining record. Existing introductions are the safe fallback for this layout rollout.
- Further Connected Stories curation, documented relationship types and a nuclear-history collection.
- Dedicated simple/research map modes, licensed satellite imagery, phone Map/List switching and complete public map-state persistence.
- Comprehensive readability, physical-device, screen-reader and WCAG 2.2 AA review, plus first-time-reader usability sessions. No such human testing is claimed.

These were recommendations in the attached brief, not independent authorization to add research claims, new geography, licensed services or other unrelated features.

## Preservation and recovery

Fresh baseline: the live deployment at `65b377c`, 497 URLs with six previously documented 404 paths. Baseline source checks now cover 129 controlled data/library/type/asset/configuration files. A verified Git bundle is saved privately at `tmp/redesign/sitewide-baseline.bundle`; it was restored into the sibling `sitewide-baseline-restore` checkout with a clean status and tree `70134f062eec934568c52e4a6137ad5c0ba0e9ee`, matching production. The live baseline and paragraph/citation manifests are in ignored `tmp/sitewide/`.

The preservation script accepts `ATLAS_BASELINE_COMMIT` and `ATLAS_PRESERVATION_DIR` so this release can be compared with its actual baseline. It now compares paragraph, heading, list, table-cell and caption text with attached links on all page types, in addition to full place-article text, original source hashes, titles, canonicals, media, anchors and links. Fixture tests include deleted essay text and a citation reassigned to a different source. Existing original data, libraries, coordinates and media are not edited.

The production-mode preview build, TypeScript and changed-file lint checks passed. The final preservation comparison passed all 497 URLs and 129 protected hashes, including original paragraph/citation blocks across all page types; all 235 place pages have exactly one H1 and a full-record heading. Search-control IDs remain stable. Browser testing found a pre-existing duplicate `waterway-map` ID: the redundant wrapper ID was removed while the actual map component retains the same original anchor.

Browser layout checks passed for 43 route families at 320, 390, 768 and 1440 CSS pixels (172 layouts): no horizontal overflow, duplicate IDs, additional H1s, unresolved contents targets or page JavaScript errors. Representative place, essay, accountability and chemical-profile screenshots were inspected. After correcting an assertion that checked focus before the browser's animation frame, the focused interaction run passed: contents navigation, Escape/focus return, generated deep-link reload, client navigation through Places back to all 235 map markers, the original cleanup anchor, no-JavaScript research on five representative records/essays, and print generation. The completed layout results and focused interaction results are saved separately.

Private layout screenshots, browser results and a long-record print PDF are stored in `tmp/sitewide/`. Tonawanda Coke printed to 11 pages; the first and final pages were rendered and inspected, with the documentary image, caption, record text and final source URLs retained. External mutable stores were left unchanged; no comprehensive remote-citation revalidation, physical-device testing or screen-reader audit is claimed.

## Repeating checks

Use the configured Playwright/Edge environment for `pnpm.cmd test:sitewide` (or add `--interactions-only` to the underlying Node script for focused interaction checks). The fresh sitewide preservation manifest is local to this review checkout:

```powershell
$env:ATLAS_BASELINE_COMMIT='65b377c'
$env:ATLAS_PRESERVATION_DIR='tmp/sitewide'
$env:ATLAS_REQUIRE_READING_LAYOUT='1'
node scripts/redesign-preservation.mjs compare
```

The original `tmp/redesign/baseline.json` was restored from its pre-pass backup, so earlier comparison commands continue to use their own original baseline.
