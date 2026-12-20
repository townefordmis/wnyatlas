# Phase 3 preview: mobile navigation and social sharing

**Owner review only. Nothing pushed, merged into main or published.**

Preview: http://localhost:3130/  
Discovery example: http://localhost:3130/discoveries/bethlehem-shoreline-440-acres  
Social-card example: http://localhost:3130/social/communities/hamburg

Branch `codex/phase-three-preview`, checkout `C:/Users/ScottThompson/.codex/worktrees/phase-three/wnyatlas`. Baseline/main/origin-main: `4be10930a8be03d8e03ec2b7e60b10bd62b10d8c`. The primary checkout's unrelated `.tmp/` and `outputs/` remain untouched. The checkout is attached to this chat.

## This review batch

The owner prioritized mobile fixes and sharing. This batch implements those priorities; it does not claim to complete every research, photography or relationship expansion in the longer Phase 3 brief.

- Smaller narrow-phone homepage heading; a short, complete search example; full DEC-number examples below the field. Mobile search inputs use at least 16px text. Header search expands on demand, focuses the input and returns focus on Escape. Its query is shared with the desktop form so rotation does not erase entered text. The native form remains available without scripts.
- More compact interior header, breadcrumbs and utility row. Original utility destinations remain in server HTML and the shared footer. The Hamburg title and introductory information move into the first screen without hiding its municipal scope, sources or counts.
- One native **Jump to section** disclosure below 900px on place records, containing the available quick-reading and full-record destinations. Different brief/full sections have different labels; only exact duplicate targets are removed. Original menus remain for wider layouts, while their mobile controls are removed from the focus order by CSS. Real server-rendered IDs drive the disclosure. Selection closes it; the existing anchor handler expands hidden ancestors and focuses the destination. Native anchors work without scripts. Original public fragments are unchanged.
- **Share this story** on every place, accountability investigation, connected story, research article and community guide. Filtered municipality and regional views also have sharing controls. Copy link, a normal Facebook link and supported native device sharing are initiated only by the visitor. No widgets, auto-posts or account requirement for copying. A failed clipboard write offers a selectable URL; cancellation is normal, not an error.
- **Permanent discoveries**, including the existing approved Bethlehem fact. The page retains the limitation, supporting citation, original source-check metadata and link to the complete investigation. Expired, withdrawn or changed-record discoveries keep their URL and gain a review notice. Drafts are excluded. The homepage share target follows the selected immutable fact ID.
- **Page-specific social previews**, delivered in initial HTML with absolute public URLs, image alt text and original 1200 × 630 PNG cards. All existing accurate research Open Graph headlines/descriptions remain; missing images are supplied. Other pages use their existing public titles, summaries or community history. Branded text cards introduce no new historical-image rights claims. All original photos and credits remain accessible in their records.
- Sharing coverage: 235 places, 35 accountability investigations, four connected stories, 19 long-form research articles, seven guides, 65 other municipal views, the community directory, the regional listing, the discovery index and the existing discovery: **369 tested destinations and 369 valid unique images**.

## Public links and privacy

Story controls use explicitly supplied canonical paths rather than `window.location`. They exclude preview hosts, addresses, device coordinates, history, arbitrary queries and tracking parameters. The selected municipality ID or regional flag is retained only on `/communities/browse`. Existing legacy-label map URLs and research document query strings/fragments are unchanged.

No general “share my current location” or arbitrary map-state sharing was added. The saved Canalside map and original map/search implementation remain. Sharing a story intentionally identifies the canonical story; it does not expose the visitor's previous search.

The preview's metadata deliberately names future **public production URLs**. Facebook cannot scrape unpublished local additions; its public fetch/cache and actual platform rendering must be checked after a later approved deployment. The local PNG URLs show exactly the supplied image design for review. No test posted to a social account.

## Preservation

- Baseline: **506 published/discovered URLs**, 235 complete place records, 21 original dated research updates, 73 exact original municipality-label result sets and 29 original place images. Typed source stores and the rendered archive were checked; no external database or CMS was accessed or modified.
- Recoverable private snapshot: `tmp/phase-three/baseline.bundle`. It verified successfully and restored cleanly at `4be1093` into sibling `../baseline-restore`. Environment files/secrets were not copied into that bundle.
- Final crawl: **508 URLs**, with the discovery directory and permanent discovery added. Every original URL, response/redirect, original article, original text/citation block, citation edge, source link, photo path, title and public anchor is retained, apart from the explicit presentation exceptions below.
- **All 140 baseline protected data/library/type/asset/config hashes match.** Original research, geometry, source indexes, quantities and review dates are unchanged. New helper files and a generated research social catalog are additive.
- Reviewed exceptions: generated React form-control IDs changed as the header gained another form; they remain correctly paired within each render and are not public editorial fragments. The existing regional results URL now has its own title and canonical URL including `?regional=1`. The old generic browse route still works. No unexplained preservation difference remains.
- Six pre-existing 404s remain: `/health/county`, `/research`, `/research/radiological`, `/risks`, `/sites`, `/sites/diaz-chemical`. The existing Black Creek research redirect is unchanged and shares the destination place's metadata. These are not new regressions.

Machine-readable inventories and item-level comparisons are private review artifacts in `tmp/phase-three/`: `baseline.json`, `preview.json`, `comparison.json`, `reviewed-preservation.json`, `metadata-results.json`, `browser-results.json`, `unit-tests.txt`. Complete original field equality uses the freshly captured `tmp/phase-two/content-baseline.json`; this is the current Phase 3 baseline, not an older imported snapshot.

## Validation

Run from the preview checkout:

```powershell
pnpm.cmd preview:build
pnpm.cmd lint
pnpm.cmd test:search
pnpm.cmd test:communities
pnpm.cmd test:nearby
pnpm.cmd test:nearby-geocoding
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON scripts/test-phase-three.mjs
node scripts/phase-three-metadata-check.mjs
$env:ATLAS_URL='http://localhost:3130'
$env:ATLAS_PRESERVATION_DIR='tmp/phase-three'
$env:ATLAS_BASELINE_COMMIT='4be1093'
$env:ATLAS_REQUIRE_READING_LAYOUT='1'
node scripts/redesign-preservation.mjs compare
node scripts/review-phase-three-preservation.mjs
node scripts/redesign-preservation.mjs self-test
# Set PLAYWRIGHT_MODULE and EDGE_PATH to your Playwright and Edge installations:
node scripts/phase-three-browser-check.mjs
node scripts/phase-three-controls-check.mjs
node scripts/phase-three-screenshots.mjs after
```

Optimized build/TypeScript, lint, original search/community/nearby/geocoding checks, new sharing/review-state unit tests, initial-HTML metadata/image checks and reviewed preservation passed. The raw strict preservation checker intentionally flags only the reviewed generated-control-ID and regional-metadata changes; use the reviewed checker to distinguish these from research loss. Its self-test catches deleted citations, changed record IDs, broken anchors and altered source relationships.

Browser coverage includes 45 template/viewport combinations at 320, 390, 568, 768 and 1440 CSS pixels; heading and control containment; complete real section targets across all 235 place HTML responses; keyboard focus/Escape; legacy anchors and Back; mobile orientation and reduced-height keyboard approximation; real clipboard success, clipboard failure, inspected Facebook destinations, mocked native-share cancellation, no-JavaScript links/forms and print. Zoom coverage is **200%-equivalent reflow** at 720 CSS pixels/DPR 2, not a claimed physical browser-zoom or screen-reader test. A CSS `zoom:2` diagnostic was rejected as a browser-zoom substitute because it leaves desktop media queries unchanged.

Before/after screenshots with widths in their filenames are in `tmp/phase-three/before/` and `after/`. Examples cover the small-phone homepage, Hamburg title, Canalside and short-record headers, open menu, section disclosure and discovery share panel. Example social PNGs are in `tmp/phase-three/social-cards/`.

An additional control check passed at all five widths against actual clipping ancestors, rather than checking only total document width. It compared the old Canalside menus with the consolidated destinations and detected an intentionally removed menu item on a disposable browser DOM fixture. The saved Canalside map smoke check retained 235 markers and CSO 017 context.

## Review scope and remaining work

- One source-approved discovery remains one; no invented entries were added to reach 30–50. A multi-item homepage UI is supported by the existing keyed fact selection, but this public batch does not provide multiple approved facts for a real multi-item device test.
- New matched then-and-now photographs, a broader summary rewrite and new documented connection relationships are **not included in this first review batch**. All existing photography, 235 summaries, source qualifications and connection/trail order remain. The introduction/media audit still identifies each remaining short summary by ID in private `tmp/phase-two/introduction-media-audit.json`.
- Image permissions for existing media have not been newly certified. In particular, the existing Love Canal composite already discloses incomplete historical flight/current-provider attribution. It remains original research material; it was not reused for new cards or described as newly cleared.
- No new source-cleanup finding, waste shipment, relationship arrow, current exposure claim or changed editorial review date was introduced. The North Aud buried-soil / Great Lawn surface-soil distinction remains intact.
- Physical iPhone Safari, Android Chrome, operating-system share sheets, screen readers, actual on-screen keyboards and Facebook's public scraper/cache remain untested. Automated Edge used responsive viewports; native sharing was mocked for cancellation. These limitations are separate from the passing HTML/PNG and browser tests.
- External citations were preserved, not universally re-fetched or certified accessible. Existing unresolved third-party access remains unresolved.

## Preview and rollback

The ignored `.env.local` sets `WNYATLAS_REDESIGN_PREVIEW=1` and `VERCEL_ENV=preview`: visible preview banner, noindex and production measurement disabled. Start with `pnpm.cmd preview:build`, then `pnpm.cmd preview:start` if the local process stops. The shared dependency junction requires the webpack preview command; production build configuration was not changed.

Changes are small commits on the isolated branch. Discard or revert this branch to return to `4be1093`; main and production need no rollback because they were not changed. Before any later approved publication, fetch current main, reconcile newer research, refresh the comparison and run the critical journeys again. Never restore an old research snapshot over newer editorial work.
