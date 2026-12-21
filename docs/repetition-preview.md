# Three-page repetition cleanup — preview

Preview only. Published baseline: 732252acf03fa9519e9749896cd538a6d1d5fa44. Scope is Love Canal, Bethlehem Steel and Buffalo River.

Review:
- http://localhost:3130/sites/love-canal#full-research-record
- http://localhost:3130/sites/bethlehem-steel#full-research-record
- http://localhost:3130/sites/buffalo-river#full-research-record

The main summary, essential qualification, trail callout, sharing and quick facts remain at the top. Love Canal and Bethlehem Steel keep the existing shorter reading guide in a labeled native disclosure; their primary section links now lead to the full history, cleanup and sources. Mobile section navigation puts the full research first and retains every introduction link under Optional short guide.

On these three pages, the repeated archive title/location/summary and review notes remain in Original introduction and review notes. All original text and credits remain in the HTML and are available without JavaScript. Love Canal and Bethlehem Steel show their existing lead image once by default; the original archive image/credit is retained in the disclosure. Buffalo River retains its single archive image visibly in the main flow. Print reveals the original archive introduction and sources. The transition heading is more compact. Other place introductions are unchanged.

No research text, claim, date, source URL, trail membership, recommendation, map feature or asset file was rewritten. Existing #reader-* guide anchors automatically open the retained guide through the existing anchor handler. Full research and source sections remain directly accessible.

Validation passed: build/TypeScript; changed-file ESLint; git diff --check; 12 phone/tablet/desktop layouts and seven flow checks; keyboard and no-script disclosures; original/legacy anchors; print; original text/link/credit preservation on the three pages; unchanged sample introductions elsewhere. On the 390 CSS pixel phone layout, the full-research transition moved from 4,758 to 2,073 px on Love Canal and 4,219 to 1,949 px on Bethlehem Steel. Buffalo River's opening stays in place while its archive restart is condensed.

Sitewide preservation and search checks passed: 353 story pages, all 706 Explore next links, 22,845 original research blocks, 2,961 citation occurrences and original indexed text/group memberships remain. Physical devices and screen readers were not tested; the walkthrough used headless Edge with emulated touch. External document availability was not exhaustively rechecked.

Commands: pnpm preview:build; pnpm preview:start; node scripts/repetition-browser-check.mjs; node scripts/test-explore-next-sitewide.mjs; node scripts/test-phase-four-search.mjs. Set PLAYWRIGHT_MODULE and EDGE_PATH for the local Playwright/Edge installation. Before/after screenshots, source manifests, layout measurements and browser results are under tmp/repetition/. Index version: f982a72b79d1a239bfa3.

No publication is authorized. Rollback discards/reverts this preview commit to 732252a. If approved later, publish pages and the matching generated index together; rollback must restore the matching build/index without overwriting later research.
