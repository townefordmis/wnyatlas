# Homepage preview — Phase 6

Status: local review only. Branch `codex/phase-six-homepage`, based on production commit `5cc98d4ea50057600e410544c049b0bb1e52ab38`. No push, merge or deployment is part of this preview.

The homepage now opens with “What happened here?”, the existing credited Buffalo River photograph and a short introduction. One prominent search form follows, with shortcuts to groups, the map, Places A–Z, community browsing and Near me. The header Search shortcut focuses that same field, including on phones.

The existing verified discovery appears next, with its full statement and limitation visible. Another fact retains the original daily selection and six-fact rotation; source, permanent discovery link and sharing controls remain available through Source & share. There are no new claims or rotation algorithms.

All twelve groups retain their names, order, descriptions, memberships and destinations. The same three featured stories follow. Community browsing, the full map and nearby controls, updates, original topic shortcuts, evidence standards, archive links and all existing photograph/source links remain available. No research data was edited.

Search preservation required a small extraction compatibility hook: `data-archive-heading` pins the two pre-existing homepage index labels while native visible headings are reorganized. The legacy main label was inferred from the first group heading. Keeping it stable avoids silently changing search matches during a presentation-only update. Matching, scoring, filters and query handling are unchanged. Other pages do not use the new attribute.

Validation completed:

- Production-mode two-pass `pnpm preview:build`, including TypeScript and regenerated search index.
- Full comparison of all 1,982 indexed records, allowing only ordering differences in set-valued metadata produced by concurrent source extraction. Every searchable section, claim, source, group assignment and address is preserved.
- `node scripts/test-homepage-search-preservation.mjs tmp/phase-six/before-index.json`: all original title, alias, agency-ID and address queries plus representative searches return the same record ordering and scores.
- Exact parsed content, section IDs, source associations and links matched on 390 non-homepage content pages.
- Original 308 structured research records, 132 protected data/asset files and seven aerial evidence collections matched their baseline.
- All original homepage link destinations remain; all twelve group cards match the original order and destinations.
- Browser checks at 320, 360, 390, 768, 1280, 1363 and 1440 pixels: one mounted query field, one H1 and no horizontal overflow. Keyboard suggestions, Escape, selected-result Enter, full-search submission, header focus and query retention passed.
- All six discovery rotations, permanent sharing URLs and evidence links passed. No-JavaScript search form, groups and native evidence disclosure remain usable.
- Mobile menu/resizing preserves the query. Near me opens and focuses the existing controls, exposes address/ZIP input and requests device location only after an explicit tap.

At 390 pixels wide, search begins around y=272 and group shortcuts are visible on the first screen. The daily discovery precedes the full group grid; with the longer Bethlehem Steel fact, the first group cards begin around y=975. At 1363 pixels, the cards begin around y=826. These measurements include the preview banner. Screenshots and baseline/comparison artifacts are in ignored `tmp/phase-six/`; phone checks use browser emulation rather than physical devices.

Review at http://localhost:3130/ while `pnpm preview:start` is running. Publishing requires the user's review and further instruction. To abandon the preview, production remains at the baseline commit above.
