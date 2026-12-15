import type { ReactNode } from "react";
import evidence from "@/data/december-14-evidence.json";
import styles from "./dated-evidence.module.css";

type Block = { type: string; text?: string; items?: string[]; headers?: string[]; rows?: string[][] };

// Editorial content supports links and emphasis only; no raw HTML is evaluated.
function inline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*.+?\*\*)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link && /^(https:\/\/|\/(?!\/))/.test(link[2])) return <a key={i} href={link[2]}>{link[1]}</a>;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

export function DatedEvidence({ section, id, showTitle = true }: { section: keyof typeof evidence; id?: string; showTitle?: boolean }) {
  const record = evidence[section];
  return <section id={id} className={styles.evidence}>
    <p className="eyebrow">Historical evidence · Reviewed December 14, 2026</p>
    {showTitle && <h2>{record.title}</h2>}
    {(record.blocks as Block[]).map((block, i) => {
      if (block.type === "heading") return <h3 key={i}>{block.text}</h3>;
      if (block.type === "table") return <div key={i} className={styles.tableWrap} role="region" aria-label={block.headers?.join(" / ")} tabIndex={0}><table><caption>{record.title} · source records</caption><thead><tr>{block.headers?.map((cell, j) => <th key={j} scope="col">{inline(cell)}</th>)}</tr></thead><tbody>{block.rows?.map((row, j) => <tr key={j}>{row.map((cell, k) => <td key={k}>{inline(cell)}</td>)}</tr>)}</tbody></table></div>;
      if (block.type === "ordered") return <ol key={i}>{block.items?.map((item, j) => <li key={j}>{inline(item)}</li>)}</ol>;
      if (block.type === "list") return <ul key={i}>{block.items?.map((item, j) => <li key={j}>{inline(item)}</li>)}</ul>;
      return <p key={i}>{inline(block.text ?? "")}</p>;
    })}
  </section>;
}
