// JSON text with one row per line (easy to edit by hand)
export const jsonLines = (rows) =>
  `[\n${rows.map((r) => `  ${JSON.stringify(r)}`).join(',\n')}\n]`;