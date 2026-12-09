// Reads ?period=mtd|ytd&year=2026&month=12 (defaults: mtd and today's month)
export function readPeriod(query) {
  const now = new Date();
  const period = String(query.period ?? 'mtd').toLowerCase();
  const year = Number(query.year ?? now.getFullYear());
  const month = Number(query.month ?? now.getMonth() + 1);

  if (!['mtd', 'ytd'].includes(period)) return { error: 'period must be mtd or ytd' };
  if (!Number.isInteger(year) || !Number.isInteger(month) || month < 1 || month > 12) {
    return { error: 'year and month must be valid numbers' };
  }
  return { value: { period, year, month } };
}

// Controller helper: runs fn(value) with the parsed period, answers 400 when it is wrong
export function withPeriod(handler) {
  return async (req, res) => {
    const { value, error } = readPeriod(req.query);
    if (error) return res.status(400).json({ success: false, message: error });
    await handler(req, res, value);
  };
}
