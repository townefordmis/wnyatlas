# Group-page usability production release

Scott approved publication of the reviewed twelve-group preview with “publish.” This supersedes the preview-only restrictions in `docs/group-usability-preview.md`.

Approved implementation: `a91e99a`. Main and origin/main were confirmed at `26b86229aa6cb3ada4ce1d1834770c6dfc6aad5a`, with no intervening changes, before main was fast-forwarded to the preview.

Scope: all twelve group detail pages receive compact openings, native group switching, prominent scoped search, clearer records/source views, active filter disclosure and responsive result cards. Existing card content, research, evidence limits, source links, group memberships, result order, page size and pagination anchors are preserved. Source views keep the search/filter/sort state. The full school coverage note remains available and prints. Homepage, group index, global search and other page layouts remain unchanged.

Preview verification passed: two-pass build and TypeScript, changed-component ESLint, all 1,982 searchable records, 2,451 identical query rankings/scores, 135 paginated group views and 3,707 preserved cards, 15 unchanged homepage/directory/search cases, 390 unchanged non-group content pages, 48 responsive group layouts, scoped/global search, filters, source navigation, pagination, no-script and print. Original research data/assets are unchanged. See the preview document for precise scope and browser-emulation limits.

Release procedure: build with `WNYATLAS_REDESIGN_PREVIEW=0` and `VERCEL_ENV=production`, verify the matching generated index and production-mode pages, then push main through the existing Vercel Git integration. Confirm a successful Production deployment for the exact pushed SHA and verify all twelve live group pages, source/filter navigation, production metadata and representative searches.

Rollback baseline: successful production deployment `8738451847` at `26b8622`. Revert the group-page implementation and rebuild pages plus index if necessary, preserving later research changes.

Production-mode checks passed before publication: build/TypeScript, 1,982 preserved indexed records, 2,451 identical rankings/scores, all 135 group pagination views with 3,707 preserved cards and links, 15 unchanged page/search cases, 48 responsive layouts and native/no-script/print flows. All twelve group pages and supporting-source routes passed production canonical/robots checks; preview banners are absent. The preservation test handles parsed county-only labels without changing any application content. Live verification follows the push.
