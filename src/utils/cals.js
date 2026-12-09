// ALL the formulas of the dashboard live here (and only here).

// API values can arrive as strings ("1234.5"), so always convert first
export const toNumber = (value) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

// Achievement %: actual / target. No target means "not available" (null)
export const pct = (actual, target) =>
  target > 0 ? Math.round((actual / target) * 100) : null;

// Growth % against last year (one decimal). No last year means 0
export const growth = (actual, last) =>
  last > 0 ? Math.round(((actual - last) / last) * 1000) / 10 : 0;

// green >= 100, yellow >= 90, red below that, na = no target
export const statusOf = (p) =>
  p == null ? 'na' : p >= 100 ? 'green' : p >= 90 ? 'yellow' : 'red';

export const sumOf = (rows, key) => rows.reduce((total, r) => total + r[key], 0);

// One API row (a site or a TM) -> clean numbers
export const normalizeRow = (row) => ({
  code: String(row.code),
  name: String(row.description),
  valTarget: toNumber(row.target),
  valActual: toNumber(row.achievement),
  volTarget: toNumber(row.target_qty),
  volActual: toNumber(row.achievement_qty),
});

// Many rows -> one total. The % comes from the TOTALS, never from adding row %s.
export const summarize = (rows) => {
  const valTarget = sumOf(rows, 'valTarget');
  const valActual = sumOf(rows, 'valActual');
  const volTarget = sumOf(rows, 'volTarget');
  const volActual = sumOf(rows, 'volActual');
  const valPct = pct(valActual, valTarget);
  const volPct = pct(volActual, volTarget);
  return {
    count: rows.length,
    valTarget, valActual, valPct, valStatus: statusOf(valPct),
    volTarget, volActual, volPct, volStatus: statusOf(volPct),
  };
};

// main-channel-monthly-wise answer -> the overall KPIs with growth.
// MTD = the requested month's row, YTD = all the months added together.
export const overallFromMonthly = (answer, { period, month }) => {
  const months = answer.data.map((r) => ({
    month: Number(r.month),
    valTarget: toNumber(r.target),
    valActual: toNumber(r.achievement),
    valLastYear: toNumber(r.previous_year_achievement),
    volTarget: toNumber(r.target_qty),
    volActual: toNumber(r.achievement_qty),
    volLastYear: toNumber(r.previous_year_achievement_qty),
  }));
  const rows = period === 'mtd' ? months.filter((r) => r.month === month) : months;

  const t = summarize(rows);
  const valLastYear = sumOf(rows, 'valLastYear');
  const volLastYear = sumOf(rows, 'volLastYear');
  return {
    ...t,
    valLastYear, valGrowth: growth(t.valActual, valLastYear),
    volLastYear, volGrowth: growth(t.volActual, volLastYear),
  };
};

// Order for the leaderboards: best value achievement first, no target last
export const byValuePct = (a, b) => (b.valPct ?? -1) - (a.valPct ?? -1);
