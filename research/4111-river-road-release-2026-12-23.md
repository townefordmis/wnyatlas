# 4111 River Road — separate former scrapyard

Authorized scope: verify and publish the former scrapyard at 4111 River Road, keeping it separate from 4100. No Huntley fill investigation is included.

## Confirmed and published

- Erie County Legislature February 9, 2017 minutes, Resolution 21 / Comm. 2E-5, PDF pp. 11–12: former INS Scrapyard; foreclosure completed November 16, 2016; $20,000 National Grid Brownfield Program grant awarded; agreements and funding transfer authorized for remediation, demolition and cleanup. Award/authorization does not establish actual expenditures or completed cleanup.
- October 15, 2020 Economic Development Committee Report 14 / Comm. 18E-12, PDF p. 3: former INX Scrapyard at the same address; approximately $1.4 million unpaid property taxes, not a pollution fine; additional cleanup needed; proposed zero-cost transfer to the Town for composting reuse. SEQR concerned the property transfer, not cleanup certification. No completed deed date or operating facility inferred.
- Town opportunity-area plan: Table 6, site profile 78 (PDF p. 295), March 2017 survey (pp. 401–403). 4111 is SBL 64.08-1-5, separate from historical 4100 parcel 64.08-1-4. The historical plan summarizes two inactive/closed spill records; the addition attributes this to the plan rather than claiming independent verification of the underlying spill files.
- January 28, 2025 MJW work plan for 3821 River Road, pp. 3–6: Town ownership and a background sample collected at 4111. Authors call Ra-226/Ra-228/Th-232 background-comparable; U-238 unusable because alpha spectroscopy was not requested. This does not establish whole-property conditions or radioactive-waste disposal. No numerical result with uncertain printed units republished.
- March 10, 2026 MJW Site 108 work plan, p. 4: separately identifies Town-owned 4111 and scoping work for ECIDA. Consultant descriptions of prior agency ownership are attributed, not treated as a full title chain.
- County parcel GIS checked December 23, 2026 lists TOWN OF TONAWANDA for 4111 / SBL 64.08-1-5. Representative address point [-78.935442184534, 42.986449325917] is inside this parcel, outside historical 4100 parcel and inside Town/outside City boundaries. Survey/profile visually checked. Parcel geometry is not published as a contamination boundary.

All primary URLs appear on the new public record `/sites/ins-scrapyard-4111-river-road`. Research downloads and parcel responses are retained locally under `.tmp/4111-release/` rather than adding large documents to Git.

## Unresolved

Cleanup completion, actual grant spending, waste quantities/destinations, full sampling/scoping reports, completed deed date and composting operation remain unverified. No new standalone DEC site number assigned. `decSiteNumbers: []` prevents contextual sources for Site 108 / Plastics from being misidentified as this scrapyard’s own regulatory IDs. 915031 remains with the separate 4100 landfill record.

## Preservation and validation

The source inventory grows from 317 to 319 structured records: one place and one update. All 317 original records remain identical; original source/assets and aerial collections are preserved. Place count: 238 → 239. Existing coordinate reviews and Explore next entries remain identical.

Focused source tests cover parcel separation, Town/City membership, qualified aliases, regulatory identifier exclusions and existing-record preservation. The coordinate audit extractor now recognizes quoted property names and honors explicit DEC identifiers (including an empty array), consistent with runtime search.

Production build (both passes, 410 static pages), critical archive-search regressions, source preservation and desktop/mobile browser checks passed before deployment. Browser checks cover canonical/social metadata and image response, address/alias searches, correct identifier metadata, map filtering, Town membership, all twelve groups, six source links and the record without JavaScript. Identifier queries can also find the new page’s explicit explanation of neighboring sites as a “Published text match”; its `agencyIds` remain empty. Search behavior/rankings were not changed. Local evidence is saved in `.tmp/4111-release/`; the same browser checks are repeated against production after deployment.

Rollback baseline: main `7eab2810214d2f8f562513f677b06045ba6b17be`, previous production deployment 8801435186.
