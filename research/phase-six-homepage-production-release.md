# Homepage production release

Scott approved publication of the reviewed Phase 6 homepage preview with “publish.” This supersedes the preview-only restriction in `docs/phase-six-homepage-preview.md`.

Approved implementation: `86d5dda7bb3c46b1b66dbeda3d9d9a4d1324de16`. Production and origin/main were confirmed at `5cc98d4ea50057600e410544c049b0bb1e52ab38`, with no intervening commits. Main was fast-forwarded to the approved preview.

Scope: compact homepage introduction and credited archival image; one prominent search with header focus shortcut; existing six discoveries and original evidence/sharing links; all twelve groups in the same order; existing three featured stories, communities, map/nearby controls, topic shortcuts, research and sources retained. Search scoring and rankings remain unchanged. Other page layouts are unchanged.

Preview verification passed: production-mode build and TypeScript; all 1,982 searchable records preserved; 2,451 queries retained identical order and scores; exact content/source/link comparison on 390 other content pages; all original protected research and assets preserved; seven browser widths, keyboard and no-script flows; all six discovery sharing links; explicit-only geolocation and address/ZIP availability. See the preview record for measured layout details and physical-device testing limits.

Release procedure: build with `WNYATLAS_REDESIGN_PREVIEW=0` and `VERCEL_ENV=production`; verify the production build; push main through the existing Vercel Git integration; confirm a successful Production deployment for the exact pushed SHA; verify the public homepage, canonical/robots, all twelve group destinations, existing discoveries, live search and representative stories.

Rollback baseline: successful production deployment `8737575610` at `5cc98d4`. Revert the homepage implementation and rebuild pages plus index if needed, preserving any later research updates.

Production build and pre-publication verification passed: TypeScript, all 1,982 index records, 2,451 identical rankings/scores, 390 unchanged content pages, seven responsive widths, original homepage destinations, six discovery rotations and no-script functionality. The cross-checkout test normalizes CRLF/LF only in verbatim local-document text; no content was changed. Live deployment verification follows the push.
