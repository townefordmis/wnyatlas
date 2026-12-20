# Phase 3 production release

The owner approved the reviewed preview and explicitly requested publication followed by live sharing/link verification. This supersedes the preview-only restriction in `phase-three-preview-review.md`.

Approved scope: compact mobile search and record navigation; orientation-safe header search; canonical Copy link, Facebook and supported device-share controls; permanent discovery URLs with caveats and review notices; page-specific initial-HTML social metadata and 1200 × 630 images across place records, investigations, research articles, connected stories and communities. It does not include the deferred photography, additional fact research or relationship expansion.

Before publication, fetching origin confirmed main still at `4be10930a8be03d8e03ec2b7e60b10bd62b10d8c`, with no intervening production research to reconcile. The reviewed preview passed build/TypeScript, lint, existing search/community/nearby checks, 45 responsive layouts, control-clipping and accessibility interaction checks, 369 metadata/image destinations, and preservation of 506 original URLs and all 140 protected original file hashes. All 235 original records, citations, images and map geometry remain.

Publication procedure: fast-forward the primary main checkout to the approved branch, preserving its unrelated `.tmp/` and `outputs/`; build with production settings; push main through the existing Vercel Git integration. The preview checkout's ignored `.env.local` is not merged or pushed. Confirm Production deployment success for the exact pushed SHA before checking the public site.

Live verification must cover public canonical and Facebook share destinations, selectable/copyable links, disclosure and review notices, initial social metadata, valid public PNG responses, discovery permanence, production indexing and absence of the preview banner. Test Facebook-style crawler access without posting to any account. Supplying valid public metadata/images does not guarantee immediate refresh of a platform's existing preview cache. Physical devices, real operating-system share sheets and a logged-in Facebook composer remain outside automated validation.

Post-release evidence is retained privately in the preview checkout's `tmp/phase-three/` and summarized to the owner after verification. Existing six baseline 404s and other review limitations remain documented in the preview report. Roll back the affected presentation commits or restore production at `4be1093` if a regression occurs; preserve newer research instead of overwriting it with an old snapshot.
