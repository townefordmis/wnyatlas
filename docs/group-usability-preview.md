# Group-page usability preview

Status: local review only, on `codex/group-page-usability`. Production remains at `26b86229aa6cb3ada4ce1d1834770c6dfc6aad5a`. No push, merge or deployment is authorized by this preview request.

All twelve `/groups/[slug]` pages use the cleanup. The homepage, `/groups` index, global search, place records, school records, stories and community pages retain their layouts.

Changes:

- Smaller opening with the original group title/description and a native Switch group disclosure containing all twelve groups in their existing order.
- One prominent scoped search, with the existing header Search shortcut focusing it. Filters remain available, open automatically when county, municipality or type filters are active, and retain their original choices and submission behavior.
- Clear Records & research / Supporting sources links. With a query, the first view is labeled All matches because the existing search includes source matches. Switching views keeps search words, county, municipality, record type and sort; pagination restarts at the first page. It does not change matching, ranking or membership.
- Two-column result cards on wider screens, one column on phones. Full existing card text, evidence-stage notes, essential qualifications, original source links, original shared-list links and full-record links remain intact. Page size, card order and pagination anchors are unchanged.
- The full original school coverage note is available under Coverage and evidence notes below search. A short visible note retains the separate school/neighboring-property distinction and the absence of a separate daycare inventory. All groups identify their role as reading paths rather than findings of contamination or exposure. The full school note prints even when its disclosure is closed.
- The original map entry and map-coverage explanation, and Store Shelves research link, remain on their respective group pages.

Verification:

- `pnpm exec tsc --noEmit` and changed-component ESLint passed.
- `scripts/group-usability-browser-check.mjs`, with the captured baseline, compares all 135 default-record and supporting-source pagination views. All 3,707 rendered cards preserve their original markup, content and result order; source-reference municipality/county lists are compared as sets because the existing concurrent index build can reorder those names. Original research text, full school coverage note and source destinations remain available.
- Fifteen homepage/group-index/place-index/global-search cases match their original parsed content and stable anchors. Generated React form IDs are excluded because they vary by build mode.
- Browser checks cover all twelve groups at 1363, 768, 390 and 320 pixels (48 layouts), one query field, no horizontal overflow, the twelve-link switcher, header focus, scoped/global search, active filters, query-preserving source views, pagination and no-result recovery. No-script group navigation, search and coverage disclosure work; full school coverage prints.
- Original 308 structured records, 132 protected research/data/asset files and seven aerial evidence collections are unchanged. Critical Waterfront, Tapestry, DEC-number and incorrect-address searches passed.

The final two-pass `pnpm preview:build` passed, including TypeScript and regenerated search data. All 1,982 indexed records and 2,451 query rankings/scores match the baseline. The final built preview passed the same 48-layout browser suite with no page or hydration errors. Content, links and stable anchors also match on 390 non-group content pages; preview banner and noindex metadata are present. Evidence and baseline files are in ignored `tmp/group-usability/`; final browser output is in `tmp/group-usability/browser/`. These are automated browser checks, not physical-phone or screen-reader testing. External report availability was not comprehensively rechecked; this update preserves their original links.

Review at http://localhost:3130/groups/industrial-sites and use Switch group to explore all twelve. The existing homepage at http://localhost:3130/ remains available for comparison. Publishing awaits Scott’s review and further instruction.
