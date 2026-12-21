# Sitewide exploration production release

Scott approved the combined preview and requested publication. This supersedes the preview-only restrictions in docs/explore-next-sitewide-preview.md and docs/trails-nearby-preview.md.

Approved implementation commits: beb9dde and e9b7537. Production and origin/main were confirmed at d0f051fcc6d9159dffb6fd6f17f7208726cb659e with no intervening changes before release.

Scope: two Explore next links on 353 story pages (706 destinations), prominent invitations on the 17 existing trail-member stories (19 memberships), and Near me beside the homepage groups heading. Groups retain their order; location remains optional and is requested only after Use my location. Original research, source links, anchors, data, images and map evidence are preserved.

Preview checks passed: build/TypeScript and lint; all story/card/destination checks; 22,845 original research blocks and 2,961 citation occurrences; original indexed text and group memberships; 308 structured records and original protected assets; 40 story-navigation layouts and eight keyboard/Back flows; 24 trails/nearby layouts, all memberships and explicit-only simulated geolocation; no-script links and fallback; critical school/DEC/address searches. Physical phones and exhaustive external-document availability were not tested.

Release via the existing Vercel Git integration: fast-forward primary main, run the complete build with WNYATLAS_REDESIGN_PREVIEW=0 and VERCEL_ENV=production, then push main. Publish pages and generated index together; ignored preview settings are not pushed. Confirm a successful Production deployment for the exact SHA before public verification.

Live verification: all 353 story pages/706 links, original content/source/anchor preservation, representative story cards and Back navigation, all trail memberships and Near me with no automatic geolocation, all twelve groups, critical searches and production metadata. Evidence stays private under tmp/trails-nearby/release and tmp/explore-sitewide.

Rollback: restore the successful production deployment at d0f051f or revert the complete sitewide exploration change and rebuild pages plus index together. Preserve any later research.
