import assert from "node:assert/strict";
import fs from "node:fs";

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";

const mode = process.argv[2] ?? "compare";
const base = process.env.ATLAS_URL ?? "http://localhost:3130";
const directory = process.env.ATLAS_PRESERVATION_DIR ?? "tmp/redesign";
const baselineCommit = process.env.ATLAS_BASELINE_COMMIT ?? "96622fe";
fs.mkdirSync(directory, { recursive: true });
const sha = (text) => createHash("sha256").update(text).digest("hex");
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
const clean = (html) => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
const attribute = (html, name) => [...html.matchAll(new RegExp(`\\b${name}="([^"]*)"`, "g"))].map((m) => decode(m[1]));
const textOf = (html) => decode(clean(html).replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const normalizeLink = (url) => url.replace(/^https?:\/\/(?:www\.)?wnyatlas\.com(?=\/|$)/, "").replace(new URL(base).origin, "").replace(/^\/icon\.svg\?.*$/, "/icon.svg");
function originalArticle(body) {
  const tags = /<\/?article(?:\s[^>]*)?>/g;
  let depth = 0, start = -1;
  for (const match of body.matchAll(tags)) {
    if (match[0].startsWith("</")) { if (--depth === 0 && start >= 0) return body.slice(start, match.index + match[0].length); }
    else { if (!depth) start = match.index; depth++; }
  }
  return "";
}

function sourceManifest() {
  const files = execFileSync("git", ["ls-tree", "-r", "--name-only", baselineCommit], { encoding: "utf8" }).trim().split(/\r?\n/);
  return Object.fromEntries(files.filter((file) => /^(src\/(data|types|lib)\/|public\/|database\/)/.test(file) || /^(next.config.ts|pnpm-lock.yaml)$/.test(file)).map((file) => [file, sha(fs.readFileSync(file))]));
}

function pageManifest(html, url, status) {
  const body = clean(html);
  const article = originalArticle(body);
  return {
    url, status,
    h1Count: [...body.matchAll(/<h1\b/g)].length,
    hasFullRecord: body.includes('id="full-research-record"'),
    title: decode(body.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ""),
    canonical: decode(body.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/)?.[1] ?? ""),
    ids: [...new Set(attribute(body, "id"))],
    links: [...new Set(attribute(body, "href").filter((href) => !href.startsWith("/_next/")).map(normalizeLink))],
    images: [...new Set(attribute(body, "src").filter((src) => !src.startsWith("/_next/static/")))],
    articleText: article ? textOf(article) : "",
    researchBlocks: [...body.matchAll(/<(p|li|td|th|figcaption|h[1-6])\b[^>]*>[\s\S]*?<\/\1>/g)].map((match) => ({ text: textOf(match[0]), links: attribute(match[0], "href").map(normalizeLink) })).filter((block) => block.text),
    claimLinks: [...article.matchAll(/<(p|li|td|figcaption)\b[^>]*>[\s\S]*?<\/\1>/g)].map((match) => ({ text: textOf(match[0]), links: attribute(match[0], "href").map(normalizeLink) })).filter((block) => block.links.length),
    contentHash: sha(textOf(article ?? body)),
  };
}

async function capture() {
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  const routes = [...new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => normalizeLink(decode(m[1])) || "/"))];
  const pages = [];
  let index = 0;
  await Promise.all(Array.from({ length: 8 }, async () => {
    while (index < routes.length) {
      const route = routes[index++];
      const response = await fetch(`${base}${route}`);
      const html = await response.text();
      const record = pageManifest(html, route, response.status);
      record.redirectedTo = response.url.replace(new URL(base).origin, "");
      pages.push(record);
    }
  }));
  // Include routes discovered through ordinary links, including feeds/exports.
  const known = new Set(routes);
  for (const href of pages.flatMap((page) => page.links)) {
    const target = href.split("#")[0];
    if (!target.startsWith("/") || known.has(target) || target.startsWith("/_next/") || /\.(jpg|png|webp|svg|pdf)$/i.test(target)) continue;
    known.add(target);
    const response = await fetch(`${base}${target}`);
    const html = await response.text();
    const record = pageManifest(html, target, response.status);
    record.redirectedTo = response.url.replace(new URL(base).origin, "");
    pages.push(record);
  }
  return { commit: baselineCommit, base, sources: sourceManifest(), pages: pages.sort((a, b) => a.url.localeCompare(b.url)) };
}

export function differences(before, after) {
  const issues = [];
  for (const [file, hash] of Object.entries(before.sources)) if (after.sources[file] !== hash) issues.push(`Original source changed: ${file}`);
  for (const old of before.pages) {
    const next = after.pages.find((page) => page.url === old.url);
    if (!next) { issues.push(`Route removed: ${old.url}`); continue; }
    if (old.status !== next.status) issues.push(`HTTP status changed: ${old.url} (${old.status} → ${next.status})`);
    if (old.canonical !== next.canonical) issues.push(`Canonical changed: ${old.url}`);
    for (const id of old.ids.filter((id) => !["site-search", "main-navigation"].includes(id))) if (!next.ids.includes(id)) issues.push(`Anchor removed: ${old.url}#${id}`);
    for (const link of old.links) if (!next.links.includes(link)) issues.push(`Link removed: ${old.url} → ${link}`);
    for (const image of old.images ?? []) if (!next.images?.includes(image)) issues.push(`Image removed: ${old.url} → ${image}`);
    if (old.url.startsWith("/sites/") && old.articleText && !next.articleText.includes(old.articleText)) issues.push(`Original research text changed: ${old.url}`);
    if (old.url.startsWith("/sites/")) for (const claim of old.claimLinks ?? []) if (!next.claimLinks?.some((block) => block.text === claim.text && claim.links.every((link) => block.links.includes(link)))) issues.push(`Original claim/citation association changed: ${old.url} → ${claim.text.slice(0, 70)}`);
    if (old.title !== next.title) issues.push(`Page title changed: ${old.url}`);
    for (const block of old.researchBlocks ?? []) if (!next.researchBlocks?.some((candidate) => candidate.text === block.text && block.links.every((link) => candidate.links.includes(link)))) issues.push(`Original text/citation block changed: ${old.url} → ${block.text.slice(0, 80)}`);
  }
  return issues;
}

if (mode === "self-test") {
  const before = { sources: { "source.ts": "abc" }, pages: [{ url: "/sites/a", status: 200, canonical: "/sites/a", ids: ["sources"], links: ["https://agency.gov/document.pdf#page=4"], title: "A", articleText: "Original research", claimLinks: [{ text: "Specific finding", links: ["https://agency.gov/document.pdf#page=4"] }] }] };
  for (const mutate of [
    (copy) => { copy.pages[0].links = []; },
    (copy) => { copy.pages[0].ids = []; },
    (copy) => { copy.pages[0].url = "/sites/different-id"; },
    (copy) => { copy.sources["source.ts"] = "changed"; },
    (copy) => { copy.pages[0].claimLinks[0].links = ["https://wrong.gov/other-document.pdf"]; },
    (copy) => { copy.pages[0].articleText = "Research paragraph removed"; },
  ]) { const changed = structuredClone(before); mutate(changed); assert(differences(before, changed).length > 0); }
  const essay = { sources: {}, pages: [{ url: "/research/example", ids: [], links: [], researchBlocks: [{ text: "Original qualification", links: ["https://agency.gov/source.pdf#page=3"] }] }] };
  for (const blocks of [[], [{ text: "Original qualification", links: ["https://wrong.gov/source"] }]]) { const changed = structuredClone(essay); changed.pages[0].researchBlocks = blocks; assert(differences(essay, changed).length > 0); }
  console.log("Preservation self-test passed: removed citation, anchor, ID and edited source all detected.");
} else if (mode === "baseline") {
  const manifest = await capture();
  fs.writeFileSync(`${directory}/baseline.json`, JSON.stringify(manifest, null, 2));
  console.log(`Baseline captured: ${manifest.pages.length} URLs; ${Object.keys(manifest.sources).length} original content/assets/config files.`);
  const failures = manifest.pages.filter((page) => page.status !== 200);
  console.log("Pre-existing non-200 URLs:", failures.map((page) => `${page.status} ${page.url}`));
} else {
  const before = JSON.parse(fs.readFileSync(`${directory}/baseline.json`, "utf8"));
  const after = await capture();
  fs.writeFileSync(`${directory}/preview.json`, JSON.stringify(after, null, 2));
  const issues = differences(before, after);
  if (process.env.ATLAS_REQUIRE_READING_LAYOUT === "1") {
    const places = after.pages.filter((page) => page.status === 200 && page.url.startsWith("/sites/") && !page.url.includes("?"));
    for (const page of places) if (page.h1Count !== 1 || !page.hasFullRecord) issues.push(`Place reading layout incomplete: ${page.url}`);
    console.log(`Checked reading layout for ${places.length} individual place pages.`);
  }
  fs.writeFileSync(`${directory}/comparison.json`, JSON.stringify({ beforeCount: before.pages.length, afterCount: after.pages.length, addedUrls: after.pages.filter((page) => !before.pages.some((original) => original.url === page.url)).map((page) => page.url), preExistingFailures: before.pages.filter((page) => page.status !== 200).map((page) => ({ url: page.url, status: page.status })), issues }, null, 2));
  if (issues.length) { console.error(issues.join("\n")); process.exitCode = 1; }
  else console.log(`Preservation passed: ${before.pages.length} original URLs, ${Object.keys(before.sources).length} content/assets/config hashes, original place research, titles, canonicals, links and anchors retained.`);
}
