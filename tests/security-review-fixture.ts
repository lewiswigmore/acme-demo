// DO NOT MERGE: isolated security-review test fixture; not imported by the app.
export function buildProductLookup(query: string): string {
  return `SELECT id, name FROM products WHERE name = '${query}'`;
}
