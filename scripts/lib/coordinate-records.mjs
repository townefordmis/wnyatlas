import ts from "typescript";

// Read each site object's own syntax node. Text ranges between IDs can accidentally
// include the next file's imports and assign an unrelated regulatory identity.
export function extractCoordinateRecords(source, file = "sites.ts") {
  const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  const records = [];
  function visit(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const property = (name) => node.properties.find((p) => p.name &&
        (ts.isStringLiteral(p.name) ? p.name.text : p.name.getText(ast)) === name)?.initializer;
      const id = property("id"), name = property("name"), coordinates = property("coordinates");
      if (id && ts.isStringLiteral(id) && name && ts.isStringLiteral(name) && coordinates && ts.isArrayLiteralExpression(coordinates)) {
        const values = coordinates.elements.map((e) => Number(e.getText(ast)));
        if (values.length !== 2 || !values.every(Number.isFinite)) throw new Error(`Invalid coordinates: ${id.text}`);
        const block = node.getText(ast);
        const declaredCodes = property("decSiteNumbers");
        const codes = declaredCodes && ts.isArrayLiteralExpression(declaredCodes)
          ? declaredCodes.elements.filter(ts.isStringLiteral).map((code) => code.text.toUpperCase())
          : [
          ...block.matchAll(/DecDocs\/([A-Z]?\d{6}[A-Z]?)/gi),
          ...block.matchAll(/siteSources\("([A-Z]?\d{6}[A-Z]?)"/gi),
        ].map((m) => m[1].toUpperCase());
        records.push({ id: id.text, name: name.text, longitude: values[0], latitude: values[1], decCodes: [...new Set(codes)] });
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(ast);
  return records;
}
