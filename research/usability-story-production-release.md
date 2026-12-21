# Usability and story navigation production release

Scott approved the reviewed usability cleanup, three story introductions and Explore next links, then explicitly requested publication and live verification. This supersedes the preview-only restriction in docs/usability-story-preview.md.

Approved implementation commits: 88f9d11 and cf824d6. Published baseline and origin/main were confirmed at eee9808d5bed3b7406540264d300c9fc5a78d6eb before release. No intervening research commits were found.

Scope: one search field per task on results/group/place directories; readable school breadcrumbs; removal of the redundant full-school self-link; sourced reading introductions for Buffalo River, Waterfront School and the UB reactor; two curated Explore next links on each of those stories. Original research, citations, review dates, group order and map assets remain intact. The homepage groups stay at the top.

Preview validation: production-mode build/TypeScript and changed-file ESLint passed; 24 usability layouts and six flow checks, plus nine Explore next layouts and all six destination/Back checks passed. No-script reading, print and source/anchor preservation were checked. All 308 original structured records, 129 original protected files and existing indexed records/text/group memberships were preserved. See the preview notes and private tmp/usability artifacts for details and limitations.

Publication uses the established Vercel Git integration: fast-forward primary main, build with WNYATLAS_REDESIGN_PREVIEW=0 and VERCEL_ENV=production, then push main. Ignored preview environment files are not published. Pages and the generated index must be built and restored together.

After successful Production deployment of the exact pushed SHA, repeat the usability and Explore next browser checks against https://www.wnyatlas.com. Also verify production indexing, no preview banner, school and agency-number searches, all twelve groups, and school sharing metadata. Test visits block analytics. External report availability is not exhaustively rechecked; emulated touch is not physical phone testing.

Rollback: restore the previous successful production deployment at eee9808, or revert the complete usability/story-navigation implementation and rebuild pages plus index. Preserve any later research rather than overwriting it.
