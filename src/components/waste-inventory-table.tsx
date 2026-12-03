import Link from "next/link";
import type { WasteInventoryRecord } from "@/data/waste-infrastructure";

export function WasteInventoryTable({ records, caption }: { records: WasteInventoryRecord[]; caption: string }) {
  return <div className="research-table-scroll"><table className="waste-inventory-table">
    <caption>{caption}</caption>
    <thead><tr><th scope="col">Facility / location</th><th scope="col">Evidence</th><th scope="col">Finding and next step</th></tr></thead>
    <tbody>{records.map(record => <tr key={record.id}>
      <th scope="row">{record.siteId ? <Link href={`/sites/${record.siteId}`}>{record.name}</Link> : record.name}<p>{record.location}</p></th>
      <td>{record.classification}</td>
      <td><p>{record.finding}</p><p><strong>Follow-up:</strong> {record.nextStep}</p>{record.source && <a href={record.source.url}>{record.source.publisher}: {record.source.title}</a>}</td>
    </tr>)}</tbody>
  </table></div>;
}
