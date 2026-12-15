// Render DEC's polygons directly from its service; do not redistribute its dataset.
export const canalsideBoundaryUrl = "https://services6.arcgis.com/DZHaqZm9cxOD4CWM/ArcGIS/rest/services/Remediation_Sites_Group_new/FeatureServer/2/query?where=SITECODE%20IN%20(%27C915406%27,%27C915347%27)&outFields=SITECODE,SITENAME,METHOD&outSR=4326&f=geojson";
export const canalsideOutfallUrl = "https://maps.buffalosewer.org/server/rest/services/BSA_Website/CapitalProjectsLandingPage/MapServer/1/query?where=CSOID%3D%27017%27&outFields=CSOID,FullStreetName,LocationDescription,ReceivingWater,GPSstatus&outSR=4326&f=geojson";

export const canalsideOutfallCoordinates: [number, number] = [-78.87962355087458, 42.87687592244692];
export const canalsideBounds: [[number, number], [number, number]] = [[-78.8801, 42.8765], [-78.8765, 42.8794]];
export const canalsideSiteBounds: Record<string, [[number, number], [number, number]]> = {
  "canalside-north-aud-block": [[-78.8780567011466, 42.8778729112314], [-78.8767921362393, 42.8790609280691]],
  "canalside-heritage-point": [[-78.8780090595039, 42.8773419817817], [-78.8772326204088, 42.8778696938258]],
};
export const canalsideCodeToSite: Record<string, string> = {
  C915406: "canalside-north-aud-block",
  C915347: "canalside-heritage-point",
};
