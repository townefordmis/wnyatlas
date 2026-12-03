import { getPublicSiteName } from "@/lib/site-name";
import { getRecentUpdates } from "@/lib/updates";
import { researchUpdates } from "@/data/research-updates";

const escapeXml = (value: string) => value.replace(/[<>&'\"]/g, (character) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '\"': "&quot;" })[character] ?? character);
export function GET() {
  const entries = [
    ...researchUpdates.map(update => ({ title: update.title, href: update.href, date: new Date(`${update.date}T12:00:00-05:00`), note: update.summary })),
    ...getRecentUpdates().map(({ site, date, note }) => ({ title: getPublicSiteName(site.name), href: `/sites/${site.id}`, date, note })),
  ].sort((a, b) => b.date.valueOf() - a.date.valueOf()).slice(0, 50);
  const items = entries.map(({ title, href, date, note }) => `<item><title>${escapeXml(title)}</title><link>${escapeXml(`https://www.wnyatlas.com${href}`)}</link><guid>${escapeXml(`https://www.wnyatlas.com${href}${href.includes("#") ? "-" : "#"}${date.toISOString().slice(0, 10)}`)}</guid><pubDate>${date.toUTCString()}</pubDate><description>${escapeXml(note)}</description></item>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>WNYAtlas updates</title><link>https://www.wnyatlas.com/updates</link><description>Recently reviewed Western New York place records.</description>${items}</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
