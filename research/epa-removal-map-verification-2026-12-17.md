# Ten EPA removal locations — map verification

All ten removal records now have mapped place records and reciprocal links to their existing Accountability articles. Place totals now derive from 235 records. These are representative location points; no contamination polygons, plume arrows or waste routes were added.

## Method and evidence

The committed `epa-removal-location-evidence-2026-12-17.json` stores the queried URLs, address candidates, selected coordinates, relevant county parcel geometry and DEC site responses. `src/data/coordinate-reviews.json` records the authority and precision of each point. Site pages display that explanation. Historical county parcel records were used to corroborate addresses, not current ownership.

Nine address queries returned score-100 matches. Eight were PointAddress matches corroborated by matching county parcels; Leslie was a StreetAddress match and is explicitly approximate. The garage instead uses the official DEC 932163 representative point. Visually checked Figure 2 of the garage feasibility study, PDF p. 70, and Figure 2 of the Tifft/Hopkins investigation, PDF p. 23. Drew and inspected a parcel sketch for Leslie to avoid assigning the historical record to a neighboring residential property.

| Site | Adopted reference | Qualification |
| --- | --- | --- |
| Niagara Highway Garage | DEC 932163, −78.98365143439673, 43.12098006960522 | Official regulatory point, checked against municipal parcel and rear-yard plan; reject conflicting EPA point. Does not delineate buried waste or cover. |
| Hazsorb | PointAddress, corroborated by parcel 130.18-2-15 | EPA point is about 130 m west of adopted address reference and outside the matching parcel. Initial suspicion of a much larger displacement was resolved by the parcel/address check. |
| Lorrain | PointAddress / parcel 90.48-1-57 | EPA supplies address without coordinates. |
| Stollberg | PointAddress / parcel 130.15-4-10.2 | Nearby EPA point agrees at address scale; exact railcar position unknown. |
| Buffalo Weaving | PointAddress / parcel 77.84-4-6 | EPA point about 180 m east; do not conflate with 215 Chandler. |
| Tifft/Hopkins trailer | PointAddress / parcel 133.09-1-3; 2004 plan | EPA coordinate outside Buffalo rejected. Adopted point locates 666 Tifft property, not the exact 1997 trailer position. Nearby DEC 915131 point corroborates. |
| Leslie | Approximate historical 50 Leslie Street address reference | EPA point about 20 m north on the same street. No separate current parcel numbered 50 found. Adjacent 52 Leslie is not labeled as an asbestos parcel; Genesee alias receives no second marker. |
| 21st Street | PointAddress / parcel 144.41-4-1 | 2101 North Avenue; nearby EPA point. Does not map settlement scope. |
| Memorial | PointAddress / parcel 112.13-1-1.2 | Address reference distinct from neighboring assessment parcel; no plume inferred. |
| 379 Genesee | PointAddress / parcel 111.40-4-8.1 | EPA point about 490 m southwest rejected. |

## Validation

Coordinate bounds, duplicates and all ten recorded authority explanations checked. Search regression includes EPA and DEC identifiers, alternate names and addresses. Accountability checks confirm ten reciprocal place links and unchanged 35-story count. Official DEC coordinate audit found no differences over 250 m. Build and browser results are recorded in the completion report.

Unresolved waste origins, inquiry replies, removal quantities, signed manifests and current conditions retain their prior qualifications. Mapping an address does not resolve those questions. No external records requests were sent.
