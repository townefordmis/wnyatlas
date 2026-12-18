# Nearby search preview

Added at Scott's request on December 18, 2026, on `codex/redesign-preview`. Local review entry: `http://localhost:3130/#nearby`. Production remains unchanged; owner review is required before release.

Visitors can start from any of the 235 Atlas places, choose a map point, or explicitly request device location. The default radius is 5 miles, with 1- and 10-mile options. Both markers and the list use the same distance filter, and results appear nearest first with distance labels. Existing county, category, text and evidence controls can narrow the results. Starting a new nearby search resets those filters to avoid silently excluding nearby records.

Distances use the Haversine formula and refer to existing map markers. They are straight-line estimates, not road distances or distances to property edges. The search circle is not a contamination boundary or safety assessment. Existing approximate markers remain approximate; the Leslie Street result explicitly identifies its street reference. No records in a radius does not establish the absence of contamination.

Device location is requested only after a button press. Denial, unavailable location and timeout leave the place and map-point options available. A request token prevents late responses from overwriting a subsequent manual choice. A visible device-accuracy estimate is included when available.

The origin is held in React memory within the tab. It survives client-side navigation to a story and back, but clearing or reloading removes it. Coordinates are not placed in URLs, history state, browser storage or analytics. Distance calculations run locally. The basemap provider still receives tile requests for the area viewed, as disclosed in the controls. No address-geocoding service was added.

Browser checks also identified and corrected a zero-height map canvas caused by competing loaded stylesheet rules; the preview now explicitly sizes its canvas within the map stage.

## Validation

- Production-mode Webpack build, changed-file ESLint and TypeScript checks.
- Distance tests cover an independent equatorial reference, zero distance, radius boundaries, nearest-first ordering, empty results, invalid coordinates, the antimeridian and geodesic-circle accuracy and closure.
- Existing site-search tests, coordinate audit (235 places) and accountability audit (35 stories) passed.
- The preservation comparison passed for all 495 baseline URLs and 124 original content, asset and configuration hashes, including original research text, citations, titles, canonical URLs and anchors.
- Edge browser automation passed for place, map-point and mocked device origins; all three radii; nearest-first ordering; identical map/list filtering; combined filters; empty results; denied permission; late-response cancellation; story/back navigation; clearing on reload; and absence of precise coordinates in URLs, history state, storage and network request URLs. No page JavaScript errors were observed. Phone/tablet reflow passed at 320, 390 and 768 CSS pixels after map resize; desktop and phone control screenshots were inspected in `tmp/redesign/nearby-desktop.png` and `nearby-mobile.png`.
- The existing redesign browser suite passed for the homepage and four pilot pages at 320, 390, 768 and 1440 CSS pixels, keyboard menus, original anchors, aliases, no-JavaScript research/search, deferred map loading, all 235 markers and print generation. Nearby itself requires JavaScript; the complete place index and original research remain available without it.

These checks do not replace a physical phone, screen-reader or full accessibility review. Production release and any future address search remain separate decisions.
