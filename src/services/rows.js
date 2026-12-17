import { normalizeRow, addPlan } from '../utils/calc.js';

// Reads one API call and returns clean rows that already include their plan (for the run rate).
// fetch(period) must return the API answer for that period.
// YTD also reads the MTD answer, because it holds this month's own target.
// mode = 'retail' uses the weekday + weekend run rate; anything else uses the wholesale (weekday) one.
export async function loadRows(fetch, { period, year, month, mode }) {
  const [answer, monthAnswer, lastAnswer] = await Promise.all([
    fetch({ period, year, month }),                                      // this year
    period === 'ytd' ? fetch({ period: 'mtd', year, month }) : null,     // this month's target (target)
    fetch({ period, year: year - 1, month }).catch(() => null),          // last year: same call, year - 1
  ]);

  // answer -> Map of code -> clean row
  const byCode = (list) =>
    new Map((list?.data ?? []).map((r) => {
      const row = normalizeRow(r);
      return [row.code, row];
    }));

  const monthByCode = byCode(monthAnswer);
  const lastByCode = byCode(lastAnswer);

  const rows = answer.data.map((r) => {
    const row = normalizeRow(r);
    const monthRow = monthByCode.get(row.code) ?? { valTarget: 0, volTarget: 0 };
    const last = lastByCode.get(row.code); // the same site / TM last year, matched by code
    return {
      ...addPlan(row, { period, year, month, mode }, monthRow),
      valLastYear: last?.valActual ?? 0,
      volLastYear: last?.volActual ?? 0,
    };
  });

  // Sites that sold last year but are not in this year's answer (closed, moved to another TM...)
  // must still be in last year's total. They have no numbers this year, so they only add last year.
  const thisYear = new Set(rows.map((r) => r.code));
  const lastYearOnly = [...lastByCode.values()]
    .filter((l) => !thisYear.has(l.code))
    .map((l) => ({
      code: l.code, name: l.name,
      valTarget: 0, valActual: 0, volTarget: 0, volActual: 0,
      valPlanned: 0, volPlanned: 0,
      valLastYear: l.valActual, volLastYear: l.volActual,
      lastYearOnly: true, // lists must skip these rows (see the services)
    }));

  return [...rows, ...lastYearOnly];
}