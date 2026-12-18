// ALL dashboard live here

// API numbers can arrive as strings
export const toNumber = (value) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

// no target = not available (null)
export const pct = (actual, target) =>
  target > 0 ? Math.round((actual / target) * 1000) / 10 : null;

// No last year = 0
export const growth = (actual, last) =>
  last > 0 ? Math.round(((actual - last) / last) * 1000) / 10 : 0;

// green >= 100, yellow >= 95, red below that, na = no target
export const statusOf = (p) =>
  p == null ? 'na' : p >= 100 ? 'green' : p >= 95 ? 'yellow' : 'red';

export const sumOf = (rows, key) => rows.reduce((total, r) => total + (r[key] || 0), 0);

// One API row (a site or a TM) -> clean numbers
export const normalizeRow = (row) => ({
  code: String(row.code),
  name: String(row.description),
  valTarget: toNumber(row.target),
  valActual: toNumber(row.achievement),
  volTarget: toNumber(row.target_qty),
  volActual: toNumber(row.achievement_qty),
  valPctApi: row.achievement_percentage == null ? null : toNumber(row.achievement_percentage),
  volPctApi: row.achievement_qty_percentage == null ? null : toNumber(row.achievement_qty_percentage),
});

/* ---------------- RUN RATE ---------------- */
// Run rate = achievement / planned to date (what the target says should be done by now).
//   Wholesale: daily target = monthly target / weekdays, x weekdays gone.
//   Retail:    70% of the target on weekdays, 30% on weekends, each over its own day count.
// Mon-Fri are weekdays. Holidays are not removed. Today counts as gone.

const isWeekday = (d) => d.getDay() >= 1 && d.getDay() <= 5;

const countWeekdays = (from, to) => {
  let n = 0;
  for (const d = new Date(from); d < to; d.setDate(d.getDate() + 1)) if (isWeekday(d)) n++;
  return n;
};

// last day counted: the start of tomorrow, so today counts
const countUpTo = ({ year, month }, today) => {
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 1);
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  return tomorrow >= end ? end : tomorrow > start ? tomorrow : start;
};

export const monthWeekdays = ({ year, month }, today = new Date()) => {
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 1);
  return { total: countWeekdays(start, end), elapsed: countWeekdays(start, countUpTo({ year, month }, today)) };
};

const countWeekends = (from, to) => {
  let n = 0;
  for (const d = new Date(from); d < to; d.setDate(d.getDate() + 1)) if (!isWeekday(d)) n++;
  return n;
};

export const monthDays = ({ year, month }, today = new Date()) => {
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 1);
  const upTo = countUpTo({ year, month }, today);
  return {
    weekdays: { total: countWeekdays(start, end), elapsed: countWeekdays(start, upTo) },
    weekends: { total: countWeekends(start, end), elapsed: countWeekends(start, upTo) },
  };
};

export const plannedToDate = (monthTarget, w) =>
  w.total > 0 ? (monthTarget / w.total) * w.elapsed : 0;

export const WEEKDAY_SHARE = 0.7;
export const plannedToDateRetail = (monthTarget, d) => {
  const weekdayDaily = d.weekdays.total > 0 ? (monthTarget * WEEKDAY_SHARE) / d.weekdays.total : 0;
  const weekendDaily = d.weekends.total > 0 ? (monthTarget * (1 - WEEKDAY_SHARE)) / d.weekends.total : 0;
  return weekdayDaily * d.weekdays.elapsed + weekendDaily * d.weekends.elapsed;
};

// mode 'retail' = retail formula, anything else = wholesale. Returns: month target -> planned to date
const plannerFor = (mode, { year, month }) => {
  if (mode === 'retail') {
    const d = monthDays({ year, month });
    return (monthTarget) => plannedToDateRetail(monthTarget, d);
  }
  const w = monthWeekdays({ year, month });
  return (monthTarget) => plannedToDate(monthTarget, w);
};

// no planned target = not available (null)
export const runRatePct = (actual, planned) =>
  planned > 0 ? Math.round((actual / planned) * 1000) / 10 : null;

export const trendOf = (rate) => (rate == null ? 'na' : rate >= 100 ? 'up' : 'down');

// Adds valPlanned / volPlanned to a row.
// YTD = past months' targets + this month's plan (monthRow = the MTD row, it holds this month's target)
export const addPlan = (row, { period, year, month, mode }, monthRow = row) => {
  const planned = plannerFor(mode, { year, month });
  const plan = (key) =>
    period === 'mtd'
      ? planned(row[key])
      : row[key] - monthRow[key] + planned(monthRow[key]);
  return { ...row, valPlanned: plan('valTarget'), volPlanned: plan('volTarget') };
};

// April = 0 ... March = 11 
const fyIndex = (m) => (m + 8) % 12;

// Many rows -> one total. The % comes from the totals, never from adding row %s.
export const summarize = (rows) => {
  const valTarget = sumOf(rows, 'valTarget');
  const valActual = sumOf(rows, 'valActual');
  const volTarget = sumOf(rows, 'volTarget');
  const volActual = sumOf(rows, 'volActual');
 // ONE row (a site) uses the API's own %. Many rows are calculated from the sums
  const one = rows.length === 1 ? rows[0] : null;
  const round1 = (n) => Math.round(n * 10) / 10;
  const valPct = one && one.valPctApi != null && valTarget > 0 ? round1(one.valPctApi) : pct(valActual, valTarget);
  const volPct = one && one.volPctApi != null && volTarget > 0 ? round1(one.volPctApi) : pct(volActual, volTarget);
  const valRunRate = runRatePct(valActual, sumOf(rows, 'valPlanned'));
  const volRunRate = runRatePct(volActual, sumOf(rows, 'volPlanned'));

  const valLastYear = sumOf(rows, 'valLastYear');
  const volLastYear = sumOf(rows, 'volLastYear');
  return {
    count: rows.filter((r) => !r.lastYearOnly).length, 
    valTarget, valActual, valPct, valStatus: statusOf(valPct),
    volTarget, volActual, volPct, volStatus: statusOf(volPct),
    valRunRate, valTrend: trendOf(valRunRate),
    volRunRate, volTrend: trendOf(volRunRate),
    valLastYear, valGrowth: growth(valActual, valLastYear),
    volLastYear, volGrowth: growth(volActual, volLastYear),
  };
};

// main-channel-monthly-wise answer -> overall KPIs. MTD = the month's row, YTD = all months added.
export const overallFromMonthly = (answer, { period, year, month, mode }) => {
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

  // planned = past months' full targets (YTD only) + this month's plan so far
  const planned = plannerFor(mode, { year, month });
  const current = months.find((r) => r.month === month) ?? { valTarget: 0, volTarget: 0 };
  const past = period === 'mtd' ? [] : months.filter((r) => fyIndex(r.month) < fyIndex(month));
  const plannedSum = (key) => sumOf(past, key) + planned(current[key]);

  const valRunRate = runRatePct(t.valActual, plannedSum('valTarget'));
  const volRunRate = runRatePct(t.volActual, plannedSum('volTarget'));
  return {
    ...t,
    valRunRate, valTrend: trendOf(valRunRate),
    volRunRate, volTrend: trendOf(volRunRate),
    valLastYear, valGrowth: growth(t.valActual, valLastYear),
    volLastYear, volGrowth: growth(t.volActual, volLastYear),
  };
};

// best value % first, no target last
export const byValuePct = (a, b) => (b.valPct ?? -1) - (a.valPct ?? -1);