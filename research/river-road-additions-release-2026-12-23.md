# River Road additions and accountability release — December 23, 2026

The user authorized adding Tank 75, 5335 and 4630 River Road, expanding Envirotek and adding the separate 1999 Tonawanda Coke penalty, with verified locations/claims, preservation, commit and deployment. Baseline: `58b84c975eb39a73ed88b405dfe382f570f69c4a`.

## New records

- `/sites/ashland-tank-75` — 915008B. DEC's February 2026 fact sheet supports the wartime gunite-lined crude-oil structure, 1.25-acre site, dated tank-water/sludge findings and incomplete liner investigation. Cleanup completion, disposal quantities, receiving facilities and off-site exposure are not asserted. Radiological screening findings remain specific to this investigation.
- `/sites/riverview-industrial-center-5335` — 915225. The October 2010 DEC report supports the 1989 license revocation, 2009–10 removal of fourteen tanks (four previously known), product found in a pipe, and remaining recommendations. The malformed historical capacity number is not repaired. Proposed restrictions and 2010 conditions are not described as verified current conditions. Unverified historical operator aliases from the handoff were omitted.
- `/sites/4630-river-road` — C915258. The December 2016 final engineering report and state COC row establish the 2.15-acre unrestricted-use cleanup/certificate history, separately from earlier investigation acreage. Section 4.3 records 8,487 tons to the Town of Tonawanda Landfill (15S29), September 19–November 15, 2016, transported by Artmeier Trucking and characterized as nonhazardous. Sections 4.4.1 and 4.6 document boundary/off-site impacts, recontamination concerns and a limited steel barrier; these are retained alongside certification. No blanket adjacent-property clearance or current ownership/use is implied.

## Existing records expanded

- Roblin Steel–Tonawanda keeps its existing canonical page, original summary (with an added sentence), original narrative, chronology and source indexes. Envirotek II aliases and 915056 identify the separate 2.5-acre subsite. Added DEC's 2008 removal inventories, remedy units and easement; the 2020 periodic review published February 15, 2021 supplies dated monitoring findings. Four of ten sampled wells exceeded groundwater criteria in November 2020; overall-improvement language and trend limitations are both retained. A monitoring horizon through 2025 does not prove monitoring ended. The existing broad Roblin marker is unchanged and is not claimed as an Envirotek unit boundary.
- Tonawanda Coke keeps its existing page, original sources/indexes, history and feature chapters. Added EPA's January 21, 1999 announcement of a $40,000 Clean Water Act spill-prevention penalty, its April 1998 complaint and September 1998 inspection confirming amended safeguards. It is separate from the later criminal sentence, community-service payments and air settlement. Payment receipt and an actual spill reaching the river are not inferred.
- The new financial/accountability page is `/accountability/financial-tonawanda-coke-oil-spill-prevention-settlement`; the enforcement table and existing Coke page link it through the normal data model. The announcement date and December 23 review date are explicit.

## Location verification

Official DEC Remediation_Sites FeatureServer/1 points were retrieved December 23, 2026:

| Record | Longitude | Latitude | Independent checks |
|---|---:|---:|---|
| Tank 75 | -78.92146955429627 | 42.993263648285975 | Inside DEC boundary polygon; February 2026 fact-sheet Figure 1-1 visually checked; Town outline inside, City outside. |
| Riverview, 5335 | -78.91420987176956 | 43.005228387958155 | DEC 2008 boundary maps and 2010 report Figure 2 / historical parcel 52.06-3-10 visually checked; Town inside, City outside. No boundary polygon for this code returned by the checked DEC boundary service. |
| 4630 | -78.92765565520338 | 43.00115157891366 | Inside DEC polygon; COC dataset point about one metre away; FER Figure 4 and Appendix A survey visually checked; Town inside, City outside. |

Only representative markers are added. No site polygons, contamination plumes, discharge paths or transport routes are newly drawn. DEC boundary data was used for checks, not redistributed as a new dataset. The 4630 point is close to the shoreline outline: a narrowly scoped verified-community annotation prevents a generic proximity flag from labeling this independently corroborated Town record as unresolved. The exception only applies to that exact reviewed point while it remains inside the verified community; existing records retain their behavior.

## Preservation and integration

All original 308 structured records remain. Only the two authorized place histories change; original paragraphs, source-array order and original chronology elements are retained. Added three places, one financial accountability story and five dated update entries: 317 structured records total, 238 places. Original photographs/assets, seven aerial evidence collections, discovery data, twelve group definitions, original Explore next entries and current layouts remain intact. Four new pages receive two Explore next links each. Existing Town/City distinctions remain.

The search build retains all 1,982 original indexed records and group memberships; added records and sources bring the generated index to 2,001 records. New cleanup-ID, address and Envirotek lookups resolve to the intended records. Dynamic directory counts and lists update naturally; the added descriptions do not delete historical research.

Source snapshots, source SHA-256 digests, figure renders, GIS/COC responses and verification outputs are in ignored `.tmp/river-road-release/`. Large source PDFs are not committed or copied into public assets. The prior handoff assessment is preserved separately in `research/river-road-corridor-gap-audit-review-2026-12-23.md`.

## Primary records

- [Tank 75 February 2026 results](https://extapps.dec.ny.gov/data/DecDocs/915008B/Fact%20Sheet.HW.915008B.2026-02-02.RIR%20Accepted.pdf), PDF pp. 1–4. No exact acceptance date is inferred solely from its filename.
- [Riverview October 2010 DEC report](https://extapps.dec.ny.gov/data/DecDocs/915225/Report.HW.915225.2010-10-06.Site_Investigation_and_Remedial_Action_Report.pdf), executive summary, §§1, 4–7 and figures; [2008 GIS maps](https://extapps.dec.ny.gov/data/DecDocs/915225/Work%20Plan.HW.915225.2008-01-03.Boundary_GIS_maps.pdf).
- [4630 certified FER](https://extapps.dec.ny.gov/data/DecDocs/C915258/Report.BCP.C915258.2016-12-10.Certified_Final_Engineering_Report.pdf), §§1 and 4.3–4.10, PDF pp. 8, 19–25, Figure 4 and Appendix A; [2013 RI](https://extapps.dec.ny.gov/data/DecDocs/C915258/Report.BCP.C915258.2013-10-23.FinalRI-TextTablesFigures.pdf); [filtered COC data](https://data.ny.gov/resource/ir93-7qzi.json?%24q=C915258).
- [Envirotek 2008 notice](https://extapps.dec.ny.gov/data/DecDocs/915056/Fact%20Sheet.HW.915056.2008-02-01.Completion_of_Cleanup.pdf); [2020 periodic review](https://extapps.dec.ny.gov/data/DecDocs/915056/Report.HW.915056.2021-02-15.2020%20Periodic%20Review.pdf), PDF pp. 4–9. Current DEC GIS separately codes 915056 Class 4; no new 2026 sampling is claimed.
- [EPA's 1999 Coke announcement](https://www.epa.gov/archive/epapages/newsroom_archive/newsreleases/253a787d558d46c085257244006e9088.html).

## Release procedure

Build production pages and their matching generated index together, complete preservation/coordinate/search/browser checks, commit the research and integration changes, fast-forward main and deploy through the existing Vercel Git integration. Confirm the exact production SHA and check all six affected/new pages, sources, sharing metadata, map searches and community membership on the public domain. User publication approval is already explicit.

Rollback baseline: deployment `8738965486`, source `58b84c9`. Revert this complete release and rebuild the index/pages together, preserving any later research. Final deployment identifiers and live-check outputs are recorded in the ignored release evidence directory.

Pre-deployment verification passed: production build/TypeScript, changed-module lint, 308 original records retained, 317 total structured records, 238 unique places, all 1,982 original indexed records and memberships retained, eight browser ID/address/alias queries, targeted map searches, verified Town membership, twelve groups, twelve desktop/mobile layouts, original public narratives/sources, no-script pages and four newly generated social images. The generated search index contains 2,001 records. No page or hydration errors were found.
