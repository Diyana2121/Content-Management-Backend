export function sendList(res, data) {
  res.json({ success: true, count: data.length, data });
}

export function sendOne(res, data) {
  res.json({ success: true, data });
}