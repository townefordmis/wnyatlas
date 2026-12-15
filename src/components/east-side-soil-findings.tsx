import { decemberSources as s } from "@/data/december-2026-sources";

export function EastSideSoilFindings() {
  return <section id="east-side-soil" className="soil-project-findings">
    <p className="eyebrow">Documented sampling results · Reviewed December 14, 2026</p>
    <h2>East Side yards: the original soil report</h2>
    <p>Open Buffalo sampled residential yards during June–October 2025 and released its report March 31, 2026. Renewed November reporting describes the earlier findings, rather than a new sampling round.</p>
    <div className="research-table-scroll"><table><caption>Open Buffalo East Side Soil Project · participating properties</caption><thead><tr><th scope="col">Measurement</th><th scope="col">Report result</th></tr></thead><tbody>
      <tr><th scope="row">Residential properties</th><td>138</td></tr>
      <tr><th scope="row">Soil samples</th><td>249 (135 front yard, 114 backyard)</td></tr>
      <tr><th scope="row">Reported mean soil lead</th><td>642 ppm</td></tr>
      <tr><th scope="row">At least one sample above 200 ppm</th><td>126 of 138 properties (91%) on results page 17</td></tr>
      <tr><th scope="row">At least one sample above 400 ppm</th><td>94 of 138 (68%)</td></tr>
    </tbody></table></div>
    <p>The executive summary and results page contain conflicting percentages. The count 126/138 is approximately 91.3%; the executive-summary percentage is withheld pending clarification of its denominator, threshold, exclusions and sampling depth. Some properties contributed multiple samples, so sample percentages and property percentages can differ. These findings describe participating properties, not all East Side homes.</p>
    <p>The report describes Masten Park areas of concern and cautions that its map is deliberately not to scale to protect confidentiality. It says the study cannot determine how results relate to particular industrial activities. Historical paint, gasoline and industrial emissions are potential contributors; the findings do not identify a factory source for an individual yard. Kermit Avenue parcel attribution remains in the research queue.</p>
    <p><a href={s.soilReport.url}>{s.soilReport.publisher}: {s.soilReport.title}</a><br /><a href={s.soilRelease.url}>{s.soilRelease.title}</a></p>
  </section>;
}
