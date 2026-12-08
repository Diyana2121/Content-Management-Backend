// A list of items: { success, count, data: [...] }
export function sendList(res, data) {
  res.json({ success: true, count: data.length, data });
}

// A single object: { success, data: {...} }
export function sendOne(res, data) {
  res.json({ success: true, data });
}