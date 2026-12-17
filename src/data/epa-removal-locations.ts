import type { AtlasSite } from "@/types/site";

export type EpaRemovalLocation = {
  id: string; name: string; address: string; municipality: string;
  coordinates: AtlasSite["coordinates"]; kind: "dec-site" | "address";
  siteCode?: string; sourceUrl: string; reason: string; corroboration: string[];
};
const geocode = (address: string) => `https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates?SingleLine=${encodeURIComponent(address)}&outFields=Match_addr,Addr_type,Score&f=pjson`;
const niagaraParcels = "https://gis.erie.gov/server/rest/services/OGIS/ENSSO/MapServer/8";
const erieParcels = "https://services1.arcgis.com/CgOSc11uky3egK6O/arcgis/rest/services/Erie_County_Parcels/FeatureServer/0";

export const epaRemovalLocations: EpaRemovalLocation[] = [
  {
    id: "niagara-highway-garage", name: "Niagara Highway Garage", address: "7105 Lockport Road", municipality: "Town of Niagara",
    coordinates: [-78.98365143439673, 43.12098006960522], kind: "dec-site", siteCode: "932163",
    sourceUrl: "https://appfactory.dec.ny.gov/DERExternalSearch/ERDDetails?SiteCode=932163",
    reason: "Official DEC 932163 representative site point, matched to the 7105 Lockport Road municipal property and checked against Figure 2 in the 2023 feasibility study. The study distinguishes the rear highway yard, water-authority yard and adjoining parking. This marker locates the regulatory site; it does not draw an affected boundary or identify a particular waste deposit. EPA's conflicting point is not used.",
    corroboration: [niagaraParcels, "https://extapps.dec.ny.gov/data/DecDocs/932163/Report.HW.932163.2023-10-26.Feasibility%20Study%20-%20Niagara%20Highway%20Garage.pdf#page=70"],
  },
  {
    id: "hazsorb", name: "Hazsorb", address: "1731 College Avenue", municipality: "Niagara Falls",
    coordinates: [-79.03926169455, 43.121253840216], kind: "address",
    sourceUrl: geocode("1731 College Avenue, Niagara Falls, NY"),
    reason: "Score-100 PointAddress match, corroborated inside Niagara parcel 130.18-2-15 at 1731 College Avenue. EPA's listed point is about 130 metres west of this address reference and outside that parcel. The marker locates the documented property, not the historical drum or pallet positions.",
    corroboration: [niagaraParcels],
  },
  {
    id: "lorrain-buffalo-pesticide", name: "Lorrain Buffalo Pesticide", address: "667 Norfolk Avenue", municipality: "Buffalo",
    coordinates: [-78.819258277686, 42.933224282662], kind: "address",
    sourceUrl: geocode("667 Norfolk Avenue, Buffalo, NY"),
    reason: "Score-100 PointAddress match corroborated by Erie parcel 90.48-1-57 at 667 Norfolk. EPA's profile supplies the same address but no coordinate. This is an address reference, not a measured pesticide-release location.",
    corroboration: [erieParcels],
  },
  {
    id: "stollberg-aluminum", name: "Stollberg Aluminum", address: "4111 Witmer Road", municipality: "Town of Niagara",
    coordinates: [-79.032378140386, 43.123609406465], kind: "address",
    sourceUrl: geocode("4111 Witmer Road, Niagara Falls, NY"),
    reason: "Score-100 PointAddress match corroborated by Niagara parcel 130.15-4-10.2 and EPA's nearby point for 4111 Witmer Road. The marker identifies the facility address; the exact railcar position and any affected footprint are unverified.",
    corroboration: [niagaraParcels],
  },
  {
    id: "buffalo-weaving-belting", name: "Buffalo Weaving & Belting", address: "260 Chandler Street", municipality: "Buffalo",
    coordinates: [-78.883102479802, 42.943622578375], kind: "address",
    sourceUrl: geocode("260 Chandler Street, Buffalo, NY"),
    reason: "Score-100 PointAddress match corroborated by Erie parcel 77.84-4-6 at 260 Chandler. EPA's point is roughly 180 metres east. The marker identifies this address, separate from Universal Precision Machine at 215 Chandler; it is not a fire or excavation boundary.",
    corroboration: [erieParcels],
  },
  {
    id: "hopkins-avenue-abandoned-trailer", name: "Hopkins Avenue Abandoned Trailer", address: "666 Tifft Street", municipality: "Buffalo",
    coordinates: [-78.834504624286, 42.847407466195], kind: "address",
    sourceUrl: geocode("666 Tifft Street, Buffalo, NY"),
    reason: "Score-100 PointAddress match inside Erie parcel 133.09-1-3. The 2004 investigation's Figure 2 identifies the 666 Tifft building and property, and DEC 915131's representative point is nearby. EPA's point outside Buffalo is rejected. The exact 1997 trailer position is not known; this is the documented property reference, separate from Tifft Nature Preserve.",
    corroboration: [erieParcels, "https://extapps.dec.ny.gov/data/DecDocs/915131/Report.HW.915131.2004-04-01.SI-Rpt.pdf#page=23", "https://appfactory.dec.ny.gov/DERExternalSearch/ERDDetails?SiteCode=915131"],
  },
  {
    id: "leslie-street-asbestos-dump", name: "Leslie Street Asbestos Dump", address: "50 Leslie Street (historical EPA address)", municipality: "Buffalo",
    coordinates: [-78.817798963241, 42.912451077914], kind: "address",
    sourceUrl: geocode("50 Leslie Street, Buffalo, NY"),
    reason: "Score-100 StreetAddress match, not a rooftop or parcel match. EPA identifies 50 Leslie Street and supplies a point about 20 metres north on the same street. County parcels show 52 Leslie alongside this street segment but no separate current 50 Leslie parcel. This approximate historical street-address marker must not be interpreted as assigning asbestos to 52 Leslie or another current parcel. The 1698 Genesee alias remains a cross-reference, not a second marker.",
    corroboration: [erieParcels, "https://cumulis.epa.gov/supercpad/CurSites/csitinfo.cfm?id=0206271"],
  },
  {
    id: "21st-street-asbestos", name: "21st Street Asbestos", address: "2101 North Avenue", municipality: "Niagara Falls",
    coordinates: [-79.037035125791, 43.109365409757], kind: "address",
    sourceUrl: geocode("2101 North Avenue, Niagara Falls, NY"),
    reason: "Score-100 PointAddress match corroborated by Niagara parcel 144.41-4-1 and EPA's nearby point. The marker locates the worksite address, not the extent of asbestos in soil or the area covered by settlement terms.",
    corroboration: [niagaraParcels],
  },
  {
    id: "59-memorial-drive", name: "59 Memorial Drive", address: "59 Memorial Drive", municipality: "Buffalo",
    coordinates: [-78.834377554634, 42.886835226271], kind: "address",
    sourceUrl: geocode("59 Memorial Drive, Buffalo, NY"),
    reason: "Score-100 PointAddress match corroborated by Erie parcel 112.13-1-1.2 and EPA's nearby point. This address marker is separate from the neighboring assessment property and does not map a plume or the precise drum position.",
    corroboration: [erieParcels],
  },
  {
    id: "379-genesee-street", name: "379 Genesee Street", address: "379 Genesee Street", municipality: "Buffalo",
    coordinates: [-78.8609706512, 42.892765003672], kind: "address",
    sourceUrl: geocode("379 Genesee Street, Buffalo, NY"),
    reason: "Score-100 PointAddress match corroborated by Erie parcel 111.40-4-8.1. EPA's published coordinate is about 490 metres southwest and is not used. This marker identifies the documented street address, not a measured release or the original source of the shipped waste.",
    corroboration: [erieParcels],
  },
];
