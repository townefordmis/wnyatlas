import test from "node:test";
import assert from "node:assert/strict";
import { extractCoordinateRecords } from "./lib/coordinate-records.mjs";

test("a site cannot inherit the following site's or following file's DEC code", () => {
  const records = extractCoordinateRecords(`
    export const sites = [
      {id: "hamburg", name: "Hamburg", coordinates: [-78.9, 42.71], sources: [{url: "https://usace.army.mil/"}]},
      {id: "gibson", name: "Gibson", coordinates: [-78.96, 43.09], sources: [{url: "https://extapps.dec.ny.gov/data/DecDocs/932063/report.pdf"}]},
      {id: "no-dec-source", name: "No DEC source", coordinates: [-78.8, 42.8]},
    ];
    const nextFileImport = {url: "https://extapps.dec.ny.gov/data/DecDocs/915244/report.pdf"};
  `);
  assert.deepEqual(records.map((r) => r.decCodes), [[], ["932063"], []]);
});

test("signed multiline coordinates and helper-based site codes remain supported", () => {
  const [record] = extractCoordinateRecords(`const site = {id: "fixture", name: "Fixture", coordinates: [\n -78.9,\n 42.7,\n], sources: siteSources("C915280")};`);
  assert.equal(record.longitude, -78.9);
  assert.equal(record.latitude, 42.7);
  assert.deepEqual(record.decCodes, ["C915280"]);
});

test("invalid coordinate expressions fail instead of silently skipping the site", () => {
  assert.throws(() => extractCoordinateRecords('const site = {id: "bad", name: "Bad", coordinates: [NaN, 42]};'), /Invalid coordinates/);
});
