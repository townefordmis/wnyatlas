# Verified location corrections — December 18, 2026

The user authorized verification, correction, community updates, commit and production deployment for 5565 River Road and Mineral Springs. Baseline: `1b58219` (505 URLs, 235 place records).

## 5565 River Road: municipal-outline error

DEC site **915239** currently publishes `[-78.90891654885094, 43.0029359160936]`, only about five metres from the older Atlas point. It is inside DEC's site polygon. Moving the marker substantially just to fit the Census outline would have been incorrect.

Erie County parcel **52.06-3-8**, PIN **1464890520600003008000**, address **5565 River Rd**, is Town-assessed under SWIS **146489** and covers approximately 37 acres. The point is inside this parcel and the county's Town of Tonawanda municipal geometry, outside the county's City geometry. The [March 27, 2025 investigation plan, PDF pages 1 and 10](https://extapps.dec.ny.gov/data/DecDocs/915239/Work%20Plan.HW.915239.2025-03-27.Supplemental_Remedial_Investigation.pdf#page=1) confirms the Town and depicts the defined site area within the larger parcel. The source map was visually inspected.

The Town and City guides now use [Erie County municipal geometry](https://gis.erie.gov/server/rest/services/OGIS/ErieCountyNY/MapServer/7), including both returned Town polygon parts. Other five municipal outlines remain byte-for-byte unchanged. Stable Census jurisdiction IDs remain identifiers; the two Tonawanda outline sources are now explicitly attributed to the county in the overview and methods. The earlier Census source remains linked for transparency. The record's municipality is clarified to **Town of Tonawanda**, and its marker uses the current DEC point. It is counted locally in the Town, not the City, and removed from unresolved-location groups.

County parcel checks used [the county parcel layer](https://gis.erie.gov/server/rest/services/OGIS/Parcels/MapServer/0) with point-intersection queries, retrieving only parcel identifiers, address, municipality and acreage rather than ownership information. A raw address/street query was unreliable because the service's STREET field differed from its ADDRESS field; the spatial parcel match resolved that issue.

## Mineral Springs: displaced generalized point

DEC **V00195**, NFG–Mineral Springs MGP, publishes **365 Mineral Springs Road, West Seneca** and `[-78.79594324689191, 42.858805603419]`. This replaces the older `[-78.807, 42.878]` generalized marker in Buffalo. The new point is inside DEC's site polygon, county parcel **123.16-2-8** (SWIS **146800**), and both county and Census West Seneca municipal outlines. The [March 21, 2025 work plan, PDF pages 1 and 20](https://extapps.dec.ny.gov/data/DecDocs/V00195/Work%20Plan.VCP.V00195.2025-03-21.SVI_WP.pdf#page=20) identifies West Seneca and shows the facility between Mineral Springs Road and the eastern railroad; the plan was visually inspected.

Buffalo now lists this as nearby, outside its boundary, with a resolved-location note. No West Seneca community guide was invented for this change. Both site markers remain representative reference points, not property outlines, contaminated areas or sampling locations. Cleanup, exposure and health narratives are unchanged.

## Verification and scope

- Official point source: [DEC remediation points](https://services6.arcgis.com/DZHaqZm9cxOD4CWM/ArcGIS/rest/services/Remediation_Sites/FeatureServer/1); footprint corroboration: [DEC remediation boundaries](https://services6.arcgis.com/DZHaqZm9cxOD4CWM/ArcGIS/rest/services/Remediation_Sites_Group_new/FeatureServer/2). DEC geometries remain in private evidence files rather than redistributed as a public dataset.
- Both sites have dated coordinate-review entries. All 235 original records were compared field by field with the baseline: only the two coordinates and the River Road municipal label changed; original research, images, dates and source arrays are unchanged.
- County boundary changes were audited across all memberships. Gastown now clears the City edge-review buffer. The existing approximate DuPont/Yerkes and FMC references are outside or close to the county outline and remain visibly separated for further source-specific location review; they were not silently moved or relabeled.
- All five other municipal geometries are unchanged. Existing `#location-review` anchors are retained with resolved notes where needed. Original source URLs remain accessible.
- Community geometry/search tests, coordinate bounds/duplicates (235 records, 179 connection memberships), and the live DEC coordinate-authority audit passed (155 comparisons, no discrepancies over 250 metres). Build, browser and deployment verification are recorded in the publishing session.

Private evidence and reproducible field/parcel/containment checks are in `tmp/location-fixes/`; `scripts/check-location-corrections.mjs` validates the captured baseline and source fixtures. There were no other research or cleanup-status updates.
