import assert from 'node:assert/strict';
import fs from 'node:fs';
import {require} from './archive-loader.mjs';

// Supply an index captured before a presentation-only change. This checks both
// the full searchable corpus and actual ordering, rather than only top results.
const baseline = process.argv[2];
if (!baseline) throw new Error('Usage: node scripts/test-homepage-search-preservation.mjs BEFORE_INDEX.json');
const before = JSON.parse(fs.readFileSync(baseline, 'utf8'));
const after = JSON.parse(fs.readFileSync('src/data/generated/archive-index.json', 'utf8'));
const {searchArchive} = require('../src/lib/archive-matching.ts');
const setFields = ['aliases', 'counties', 'municipalities', 'groups', 'addresses', 'agencyIds', 'relatedIds'];
function canonical(record) {
  const copy = structuredClone(record);
  for (const field of setFields) if (copy[field]) copy[field].sort();
  // Git checkouts may use different line endings in verbatim local documents.
  if (copy.sourceMode === "local-document-text") {
    copy.sections = copy.sections.map(section => ({...section, text: section.text.replace(/\r\n/g, "\n")}));
  }
  return copy;
}
assert.deepEqual(after.records.map(canonical), before.records.map(canonical), 'Searchable content or metadata changed');
const queries = [...new Set(before.records.flatMap(r => [r.title, ...r.aliases, ...r.agencyIds, ...r.addresses]).filter(Boolean))];
queries.push('Waterfront', 'Tapestry', 'Hamburg', 'C915279', 'Buffalo', 'water', 'schools', 'radiation', 'landfill', 'Love Canal', 'Bethlehem Steel', 'What happened here?');
for (const query of new Set(queries)) {
  const ranked = index => searchArchive(index, query).map(hit => [hit.id, hit.score]);
  assert.deepEqual(ranked(after), ranked(before), `Ranking changed for ${query}`);
}
console.log(`PASS ${before.records.length} unchanged searchable records and ${new Set(queries).size} queries with identical result order and scores.`);
