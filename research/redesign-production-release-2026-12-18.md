# Redesign production release — December 18, 2026

Scott approved the reviewed redesign and explicitly requested deployment with nearby, address and ZIP search. This supersedes the preview-only restriction recorded in the earlier review documents.

Release content: six-group navigation and redesigned homepage; four introductory pilot pages (Bethlehem Steel, North Aud Block, Love Canal and Leslie Street); grouped site search; nearby search from Atlas places, chosen map points, device location, submitted addresses and ZIP areas. Nearby results use 1/5/10-mile straight-line radii and nearest-first ordering. Original research and source links remain intact. ZIP-area centers and geocoder points are labeled approximate; Photon query sharing is disclosed before submission.

The approved presentation commits are `4d7498c`, `d7f6f6e` and `e0221a1`. The production baseline remains `96622fe`; fetching origin confirmed no intervening production research changes. Local main was fast-forwarded to the approved branch, preserving existing untracked `.tmp/` and `outputs/` directories.

## Pre-deployment validation

- Actual default production build (`next build`, Turbopack) passed in the primary checkout: compilation, TypeScript and 366 generated pages. No dependency-junction workaround or production build configuration change was necessary.
- Build/runtime settings used `WNYATLAS_REDESIGN_PREVIEW=0` and `VERCEL_ENV=production`. Preview-only settings in the isolated review worktree remain ignored and are not pushed.
- Production-mode browser checks passed at `http://localhost:3131`: no preview banner; index/follow metadata; production canonical URL; robots allow rule; six navigation groups; actual Photon address and ZIP lookups; radius ordering; all origin methods; query absence from Atlas URL/history/storage; clearing; mobile reflow; all four pilot pages and original source sections.
- Production-mode preservation comparison passed: 495 original URLs and 124 original content/asset/configuration hashes, full original place research, citations, titles, canonical URLs, links and anchors.
- Earlier feature validation includes location denial and timeout/error fallbacks, cancellation of stale responses, ZIP+4 normalization, manual match confirmation, browser back/reload behavior, combined filters, unit tests and changed-file lint. See `nearby-search-preview-review.md` and `redesign-preview-review.md`.

Publication uses the established Vercel Git integration on `origin/main`. The exact pushed SHA, GitHub Production deployment status and public-domain smoke checks must be verified after pushing; this pre-deployment record does not itself assert deployment success. `scripts/redesign-release-check.mjs` can run against a production-mode local server or the public domain via `ATLAS_URL`; test browser visits block analytics and counter requests.

The prior six baseline 404 paths and broader physical-device/accessibility review limitations remain documented in the original review. Photon public-instance capacity remains a provider dependency. Rollback can restore the previous production deployment at `96622fe` without editing research records.
