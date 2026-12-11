// A list as JSON text with ONE row per line (easy to read and to edit by hand)
export const jsonLines = (rows) =>
  `[\n${rows.map((r) => `  ${JSON.stringify(r)}`).join(',\n')}\n]`;