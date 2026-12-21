# Prominent trails and Near me — preview

Preview only. Base preview: beb9dde; production remains d0f051fcc6d9159dffb6fd6f17f7208726cb659e. This includes the previously reviewed sitewide Explore next expansion, which is also still unpublished.

- Homepage: http://localhost:3130/ — Near me sits beside Browse groups. It links to the existing nearby controls with a visible note that device location is optional. No duplicate query field was added and the twelve groups retain their order.
- http://localhost:3130/sites/love-canal#story-trails — links to both existing trails containing Love Canal.
- http://localhost:3130/sites/bethlehem-steel#story-trails — prominent Steel, coke, and the Lake Erie shore link.

Trail invitations appear in the opening presentation of all 17 places already included in the four curated trails (19 memberships). Membership, trail order, trail descriptions and all original research remain unchanged. Each callout links directly to its trail and keeps the separate histories/evidence limits clear. Nonmember stories do not receive an invented trail association.

Near me opens the existing lazy map and nearby controls. Visitors can choose an Atlas place, address, ZIP or optional device location. The shortcut itself makes no geolocation request. Existing location privacy, provider disclosure, radius controls and straight-line-distance limits remain. Without JavaScript, it opens the retained nearby fallback; trail links remain ordinary links. Callouts are hidden in print while original research and sources remain available.

Validation: build/TypeScript, changed-file ESLint and git diff --check passed. The focused browser test passed 24 layouts, all 17 member stories/19 links, the Love Canal and Bethlehem trail/Back flows, explicit-only geolocation, visible address lookup and no-script fallback. Tests used headless Edge with emulated touch and a simulated device location, not physical phones. Sitewide comparison again preserved 22,845 original blocks and 2,961 citation occurrences across 353 stories, all 706 Explore next targets/anchors, and all original indexed text/group memberships. Critical school, DEC-number and wrong-house-number searches passed. External report availability was not exhaustively rechecked.

Reproduce: pnpm preview:build; pnpm preview:start; node scripts/trails-nearby-browser-check.mjs; node scripts/test-explore-next-sitewide.mjs; node scripts/test-phase-four-search.mjs. Set PLAYWRIGHT_MODULE and EDGE_PATH for the local Playwright/Edge installation. Private before/after research and browser results/screenshots are under tmp/trails-nearby/. The broader source/link audit remains under tmp/explore-sitewide/.

Index version: 4c6ce5f35820d7fc1ef4. Keep generated pages and index together. No push, merge or deployment was performed. Discard/revert this preview commit to restore beb9dde while retaining its sitewide Explore next links. Restoring the published site uses d0f051f and its matching build/index.
