# Canalside geometry and waste destinations — December 14, 2026

User request: verify the cleanup boundaries and CSO 017 outlet, add confirmed geometry, commit and deploy, and identify the waste destinations. Follow-up questions concern Chaffee acceptance and why soil classified nonhazardous was removed.

## Cleanup-boundary verification

Queried DEC's [Remediation Boundaries layer](https://services6.arcgis.com/DZHaqZm9cxOD4CWM/ArcGIS/rest/services/Remediation_Sites_Group_new/FeatureServer/2) for C915406 and C915347, exporting WGS84 GeoJSON directly from the agency service. Both return separate closed polygons with matching regulatory identities. Their outlines were visually checked against the [North Aud December 2025 decision, PDF p. 16](https://extapps.dec.ny.gov/data/DecDocs/C915406/Decision%20Document.BCP.C915406.2025-12-10.Final_DD.pdf#page=16) and [Heritage Point's certificate survey, PDF pp. 6, 8](https://extapps.dec.ny.gov/data/DecDocs/C915347/Certificate%20of%20Completion.BCP.C915347.2022-12-30.COC.pdf#page=8).

DEC's returned area attributes are approximately 7,743.87 square meters for North Aud and 1,995.92 square meters for Heritage Point (approximately 1.91 and 0.493 acres). These differ from the decision's 1.870 acres and certificate's 0.491 acres. The map explicitly retains the differences: agency GIS is a location aid, not a substitute for legal survey measurements or proof of contamination extent. North Aud's method is 1.1 (original submission / unverified processes); Heritage Point's is 4.2 (GIS/existing spatial data). Do not describe either polygon as a newly field-verified survey.

[DEC's documentation](https://dec.ny.gov/environmental-protection/site-cleanup/database-search/remediation-site-boundaries-downloadable-gis-files) explains that BCP outlines identify program properties, accuracy varies, and the dataset has not been field-verified. It requests attribution and disallows secondary dataset distribution. The public map therefore loads the filtered polygons directly from DEC's service; raw polygon data is not bundled or proxied by the Atlas. The existing site markers remain representative DEC points.

## CSO 017 verification

The [BSA capital-project outfall layer](https://maps.buffalosewer.org/server/rest/services/BSA_Website/CapitalProjectsLandingPage/MapServer/1) returns CSOID 017, OBJECTID 48, longitude **-78.87962355087458**, latitude **42.87687592244692**, street Naval Park Cove, receiving water Buffalo River, description “Outlet in Buffalo River from Hamburg Canal Drain.” Its GPSstatus is **1 - Manually Digitized**.

The independent [BSA public-notification point layer](https://maps.buffalosewer.org/server/rest/services/BSA_Website/CSOPublicNotification_Reader/FeatureServer/0), CSO 017 / OBJECTID 5, returns longitude -78.87962039346633, latitude 42.87686745287073: approximately **0.98 meter** away. Both agree with the annual report's rounded coordinate and the Harbor study's slip/outlet identity. Use the capital-project point for the map and state its agency-digitized accuracy. Do not infer a pipe alignment, overflow footprint, exposure or current activation.

The notification source has changing weather/risk fields; those are deliberately excluded from the map's requested fields. The new sewer layer is a location layer, not a live notification service.

## Heritage Point disposal: actual destinations and amounts

Retrieved the 4,482-page [December 2022 final engineering report](https://extapps.dec.ny.gov/data/DecDocs/C915347/Report.BCP.C915347.2022-12-22.FER.pdf). PDF pp. 21–22 / printed pp. 14–15 identify actual disposed material and Table 4-2 totals:

| Receiver | Reported tons | Reported classification |
|---|---:|---|
| Waste Management landfill, Chaffee, NY | 12,688.50 | Nonhazardous contaminated soil / historic fill |
| Modern Landfill, Model City, NY | 11,601.35 | Nonhazardous contaminated soil / historic fill |
| Total | 24,289.85 | Basis for the rounded 24,290-ton cleanup figure |

Appendix G-2 contains Modern's January 14, 2022 approval **M22-3385**, explicitly at Model City, and the Chaffee profile amendment **125501NY**, describing nonhazardous soil/urban fill. This resolves an incorrect “Modern Landfill in Tonawanda” reference repeated elsewhere in the narrative. The public account follows the disposal section and original acceptance letter, not that erroneous location.

Appendix G-3, PDF pp. **1868–1873**, tabulates Chaffee's load weights. Decimal arithmetic over 633 extracted rows totals **12,688.50 tons** and agrees with the final running total. PDF pp. **1874–1881** tabulate Modern's weights; 559 extracted rows total **11,601.35 tons** and agree with the final running total. These independently corroborate Table 4-2. Selected pages, the main table and acceptance documents were rendered. This is a check of the tabulated weight-ticket summaries, not an assertion that every original scale ticket, signature or chain-of-custody entry was individually audited.

The report also discusses two early TCLP lead results, subsequent excavation-grid sampling and acceptance of those grids; do not turn that chronology into a claim that hazardous loads were knowingly accepted. Historical authorizations are not a statement about every waste a landfill may accept today.

### Why remove nonhazardous soil?

Waste classification and on-site cleanup objectives answer different questions. Heritage Point pursued Track 1 unrestricted use. Soil/fill could exceed those cleanup objectives while qualifying for a nonhazardous disposal stream after characterization. Nonhazardous does not mean uncontaminated, harmless in every setting or suitable to leave on site. The publication states this distinction without converting cleanup exceedances into a hazardous-waste designation.

For the user's Chaffee question, DEC-hosted landfill reports independently list contaminated-soil categories, including petroleum-contaminated cover: [2021 annual report](https://extapps.dec.ny.gov/fs/projects/SWMF/Annual%20Reports_Solid%20Waste%20Management%20Facility/Annual%20Reports_by%20Activity%20Type/Landfill/Landfill%20Annual%20Reports%20-%202021/R9/15S14_Chaffee_LF_msw_R9_2021.2022-03-01.AR.pdf#page=188). The Heritage Point amount is established by the site's final report and load summaries, not inferred from countywide annual landfill totals.

## North Aud disposal

The [November 2, 2026 draft, PDF p. 1](https://extapps.dec.ny.gov/data/DecDocs/C915406/Work%20Plan.BCP.C915406.2026-11-02.draft_Dual-Track_Excavation_Work_Plan.pdf#page=1) states that excavated soil/fill was disposed at **Allied Waste Niagara Falls Landfill**. The reviewed document does not supply a reconciled final site-wide tonnage. Keep that attributed destination separate from Heritage Point's two receivers and from any unverified waste route for the Great Lawn, wharf or slip.

## Implementation and checks

The main atlas adds independently switchable DEC cleanup outlines and a BSA sewer-outfall point, a Canalside camera view, a keyboard-accessible CSO button/popup and source/accuracy notes. Selecting either cleanup site frames its boundary; site filters also filter the cleanup outlines, while the sewer layer is independent. Raw agency GeoJSON loads directly from agency hosts, and source failures have a separate notice.

The main map needed the same explicit MapLibre worker URL already used by the Atlas's other vector maps. Browser verification caught and corrected that requirement before deployment.

`scripts/audit-canalside-geometry.mjs` checks agency feature IDs, polygon closure, finite coordinates, expected bounds, area consistency within the disclosed GIS/survey tolerance and agreement of independent BSA point layers. The audit passes. Production build (314 pages), TypeScript and changed-file lint pass. Headless Edge loaded both live agency responses, rendered both polygons and the outlet, tested independent toggles, popup removal and filtered site focus, and checked mobile width and disposal content. Map and table screenshots were inspected. Production status and live behavior are rechecked after push against the exact commit.

Remaining: detailed pipe alignment, event activation logs, final North Aud mass balance, and original lawn/wharf disposal evidence. The overlays do not resolve those separate questions. No records requests were sent.
