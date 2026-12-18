# Nearby search preview

Added at Scott's request on December 18, 2026, on `codex/redesign-preview`. Local review entry: `http://localhost:3130/#nearby`. Production remains unchanged; owner review is required before release.

Visitors can start from any of the 235 Atlas places, choose a map point, or explicitly request device location. The default radius is 5 miles, with 1- and 10-mile options. Both markers and the list use the same distance filter, and results appear nearest first with distance labels. Existing county, category, text and evidence controls can narrow the results. Starting a new nearby search resets those filters to avoid silently excluding nearby records.

Distances use the Haversine formula and refer to existing map markers. They are straight-line estimates, not road distances or distances to property edges. The search circle is not a contamination boundary or safety assessment. Existing approximate markers remain approximate; the Leslie Street result explicitly identifies its street reference. No records in a radius does not establish the absence of contamination.

Device location is requested only after a button press. Denial, unavailable location and timeout leave the place and map-point options available. A request token prevents late responses from overwriting a subsequent manual choice. A visible device-accuracy estimate is included when available.

The origin is held in React memory within the tab. It survives client-side navigation to a story and back, but clearing or reloading removes it. Coordinates are not placed in Atlas URLs, history state, browser storage or analytics. Distance calculations run locally. The basemap provider still receives tile requests for the area viewed, as disclosed in the controls. The subsequent address option below sends lookup text directly to Photon when submitted.

Browser checks also identified and corrected a zero-height map canvas caused by competing loaded stylesheet rules; the preview now explicitly sizes its canvas within the map stage.

## Validation

- Production-mode Webpack build, changed-file ESLint and TypeScript checks.
- Distance tests cover an independent equatorial reference, zero distance, radius boundaries, nearest-first ordering, empty results, invalid coordinates, the antimeridian and geodesic-circle accuracy and closure.
- Existing site-search tests, coordinate audit (235 places) and accountability audit (35 stories) passed.
- The preservation comparison passed for all 495 baseline URLs and 124 original content, asset and configuration hashes, including original research text, citations, titles, canonical URLs and anchors.
- Edge browser automation passed for place, map-point and mocked device origins; all three radii; nearest-first ordering; identical map/list filtering; combined filters; empty results; denied permission; late-response cancellation; story/back navigation; clearing on reload; and absence of precise coordinates in URLs, history state, storage and network request URLs. No page JavaScript errors were observed. Phone/tablet reflow passed at 320, 390 and 768 CSS pixels after map resize; desktop and phone control screenshots were inspected in `tmp/redesign/nearby-desktop.png` and `nearby-mobile.png`.
- The existing redesign browser suite passed for the homepage and four pilot pages at 320, 390, 768 and 1440 CSS pixels, keyboard menus, original anchors, aliases, no-JavaScript research/search, deferred map loading, all 235 markers and print generation. Nearby itself requires JavaScript; the complete place index and original research remain available without it.

These checks do not replace a physical phone, screen-reader or full accessibility review. Production release remains a separate decision.

## Address and ZIP option

Added later on December 18 at Scott's request. An explicitly submitted form searches Western New York through [Photon](https://photon.komoot.io/) using OpenStreetMap data. No request is sent while typing. Results require an explicit selection, including a single match. The region filter restricts candidates to US/New York points within a broad Western New York bounding box; missing matches can be handled by the original place, map-point or device options.

ZIP and ZIP+4 input use the five-digit ZIP area. Only an actual postcode feature matching that ZIP is accepted for that mode; street-number matches are rejected. The starting point is labeled as an approximate ZIP-area center, with an explanation that it is neither a home address nor the ZIP boundary. Address results are also approximate and should be checked on the map. Existing distance/radius filters apply identically after selection.

Submitting shares the lookup text and network information with Photon; its GET request contains the query. This is disclosed beside the input and in the location privacy details. Requests omit credentials and referrers and disable browser fetch caching. The Atlas does not put the query in its page URL, history state, persistent browser storage or analytics. Form text and candidates are cleared when choosing an origin, clearing the search or reloading. Selecting another origin cancels an unfinished lookup; a failed lookup preserves the existing origin.

The integration follows the [Photon API documentation](https://github.com/komoot/photon/blob/master/docs/api-v1.md). It uses a submitted request with a short repeat-request guard, at most five candidates, a 12-second timeout and no automatic retry. The public instance can throttle requests and provides no availability guarantee, as described in its [usage terms](https://github.com/komoot/photon#usage). Sustained production traffic would require reviewing provider capacity before release. No API key or new dependency was added.

Parsing tests passed for ZIP/ZIP+4 matching, rejection of wrong-region/invalid-coordinate results, deduplication, empty/malformed payloads and query encoding. The production-mode build, TypeScript and changed-file lint checks passed. Browser automation passed for submit-only requests, explicit selection, radius filtering after ZIP selection, address selection, ZIP+4 normalization, empty and failed responses, cancellation after choosing an Atlas place, absence of query text from Atlas URL/history/storage, reload clearing, and reflow at 320/390/768 CSS pixels. Real browser requests to Photon returned Buffalo results for both `14202` and `65 Niagara Square Buffalo NY`, confirming current CORS support. The control screenshot was inspected. The preservation comparison again passed for all 495 original URLs and 124 original content/asset/configuration hashes.
