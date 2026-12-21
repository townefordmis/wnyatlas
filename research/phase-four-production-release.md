# Phase 4 production release

Scott approved the groups-first Phase 4 preview and explicitly requested publication followed by live search and group verification. This supersedes the preview-only restriction in docs/phase-four-preview.md.

Approved commits: 43d78e0 and be20206. Scope: unified generated public archive search, twelve browse groups at the top of the homepage, one responsive header search area, full original school campus records with canonical sharing, and preserved original research, URLs, citations and map features. Production baseline: e5fc0295015308bc87a9558aaaebc1f8a3990005, also confirmed as origin/main before release.

The reviewed preview passed the two-stage production build, critical school and DEC-number regressions, 3,114 retrieval cases, 48 responsive layouts and 13 browser flow checks. The latest preservation capture contains 727 baseline URLs and 974 after URLs, with zero unresolved research losses or broken internal targets. Original 308 structured records, 41 public assets and 235 map markers remain. Coverage and test limits are recorded in docs/phase-four-preview.md.

Publish by fast-forwarding the primary main checkout, building with WNYATLAS_REDESIGN_PREVIEW=0 and VERCEL_ENV=production under Node 24, then pushing main through the existing Vercel Git integration. The ignored preview environment file is not pushed. The build pipeline must generate and package the index together with the pages; do not substitute bare next build.

Confirm a successful Production deployment for the exact pushed SHA. Then check public Waterfront School/Waterfront Elementary/Tapestry suggestions and submitted results, DEC C915279 matching, all twelve group routes and group record links, homepage groups-first order, responsive single search, production indexing, and school canonical/social metadata. Preserve evidence privately under tmp/phase-four/. External PDF availability and actual iOS/Android devices are not claimed tested.

Rollback: restore the prior successful production deployment or revert the complete Phase 4 change and rebuild pages plus matching index together. Preserve any later research rather than overwriting it.
