import masters from '../repositories/masters.repository.js';
import api from '../repositories/api.repository.js';
import {loadRows} from '../services/rows.js'
import { normalizeRow, summarize, overallFromMonthly, byValuePct } from '../utils/calc.js';
import { jsonLines } from '../utils/json.js';

export async function getRegions() {
  return masters.getWholesaleRegions();
}

export async function getTms({ regionId }) {
  const tms = await masters.getWholesaleTms();
  return tms
    .filter((tm) => !regionId || tm.regionId === regionId)
    .map(({ tmCode, ...rest }) => rest); // the EPF is internal
}

export async function getSubChannels() {
  const subChannels = await masters.getWholesaleSubChannels();
  return subChannels.map(({ apiCode, ...rest }) => rest);
}

/* ---------- helpers ---------- */

// sub-channel-tm gives ONE ROW PER TM for a sub-channel. Reading all 4 sub-channels gives a
// "cell" for every TM x sub-channel, and every total (TM, region, sub-channel) is a sum of cells.
async function loadCells({ period, year, month }) {
  const [subChannels, tms] = await Promise.all([
    masters.getWholesaleSubChannels(),
    masters.getWholesaleTms(),
  ]);
  const tmByCode = new Map(tms.map((tm) => [tm.tmCode, tm]));

  const results = await Promise.allSettled(
    subChannels.map((sc) =>
      loadRows(
        (q) => api.getSubChannelTm({ subChannel: sc.apiCode, ...q }),
        { period, year, month }
      )
    )
  );

  const cells = [];
  const errors = [];
  const unknownTmCodes = new Set();
  results.forEach((r, i) => {
    const sc = subChannels[i];
    if (r.status === 'rejected') {
      errors.push({ subChannelId: sc.id, message: r.reason.message });
      return;
    }
    r.value.forEach((cell) => {
      const tm = tmByCode.get(cell.code);
      if (!tm && !cell.lastYearOnly) unknownTmCodes.add(cell.code);
      cells.push({ ...cell, tmId: tm?.id, regionId: tm?.regionId ?? null, tmName: tm?.name ?? null, subChannelId: sc.id });
    });
  });
  return { cells, subChannels, tms, errors, unknownTmCodes: [...unknownTmCodes] };
}

const subChannelCards = (subChannels, cells) =>
  subChannels.map((sc) => ({
    id: sc.id,
    name: sc.name,
    ...summarize(cells.filter((c) => c.subChannelId === sc.id)),
  }));

const tmRow = (tm, cells) => ({
  id: tm.id, name: tm.name, regionId: tm.regionId,
  ...summarize(cells.filter((c) => c.tmId === tm.id)),
});

/* ---------- endpoints ---------- */

// Wholesale MTD / YTD summary: overall KPIs, sub-channels, regions and all TMs
export async function getSummary({ period, year, month }) {
  const [monthly, data, regions] = await Promise.all([
    api.getMainChannelMonthly({ channel: 500, year, month }),
    loadCells({ period, year, month }),
    masters.getWholesaleRegions(),
  ]);
  const { cells, subChannels, tms } = data;

  return {
    period, year, month,
    overall: overallFromMonthly(monthly, { period, year, month }),
    subChannels: subChannelCards(subChannels, cells),
    regions: regions.map((r) => ({
      id: r.id, name: r.name, manager: r.manager,
      ...summarize(cells.filter((c) => c.regionId === r.id)),
    })),
    tms: tms.map((tm) => tmRow(tm, cells)).sort(byValuePct),
    unknownTmCodes: data.unknownTmCodes,
    errors: data.errors,
  };
}

// One region: its KPIs, sub-channel cards and TMs
export async function getRegionDetail(regionId, { period, year, month }) {
  const regions = await masters.getWholesaleRegions();
  const region = regions.find((r) => r.id === regionId);
  if (!region) return null;

  const { cells: all, subChannels, tms, errors } = await loadCells({ period, year, month });
  const cells = all.filter((c) => c.regionId === regionId);

  return {
    id: region.id, name: region.name, manager: region.manager,
    period, year, month,
    ...summarize(cells),
    subChannels: subChannelCards(subChannels, cells),
    tms: tms.filter((tm) => tm.regionId === regionId).map((tm) => tmRow(tm, cells)).sort(byValuePct),
    errors,
  };
}

// One TM: KPIs, sub-channel cards (sub-channel-tm) and the TM's own sites (tm-site)
export async function getTmDetail(tmId, { period, year, month }) {
  const tms = await masters.getWholesaleTms();
  const tm = tms.find((t) => t.id === tmId);
  if (!tm) return null;

  const [{ cells: all, subChannels, errors }, siteRows, siteMaster] = await Promise.all([
    loadCells({ period, year, month }),
    loadRows((q) => api.getTmSite({ tmCode: tm.tmCode, ...q }), { period, year, month }),
    masters.getWholesaleSites(),
  ]);
  const cells = all.filter((c) => c.tmId === tmId);
  const sites = siteRows
  .filter((s) => !s.lastYearOnly)
  .sort((a, b) => b.valActual - a.valActual)
  .map((s) => ({ code: s.code, name: s.name, ...summarize([s]) }));
  // site code -> sub-channel, then put each site under its sub-channel card
  const subChannelOf = new Map(siteMaster.map((s) => [s.code, s.subChannelId]));
  const cards = subChannelCards(subChannels, cells).map((card) => ({
    ...card,
    sites: sites.filter((s) => subChannelOf.get(s.code) === card.id),
  }));

  return {
    id: tm.id, name: tm.name, regionId: tm.regionId, districtIds: tm.districtIds,
    period, year, month,
    ...summarize(cells),
    subChannels: cards,
    sites,
    // sites that are not in wholesaleSites.js yet
    unclassifiedSites: sites.filter((s) => !subChannelOf.has(s.code)).map(({ code, name }) => ({ code, name })),
    errors,
  };
}

// The whole new wholesale-sites.json: the rows already there + every TM site that is not in it yet
export async function getSiteTemplate({ period, year, month }) {
  const [tms, raw] = await Promise.all([masters.getWholesaleTms(), masters.getWholesaleSitesRaw()]);
  const known = new Set(raw.map((s) => s.code));
  const results = await Promise.allSettled(
    tms.map((tm) => api.getTmSite({ tmCode: tm.tmCode, period, year, month }))
  );
  const added = new Map();
  results.forEach((r, i) => {
    if (r.status === 'rejected') return;
    r.value.data.forEach((s) => {
      const code = String(s.code);
      if (!known.has(code) && !added.has(code)) {
        added.set(code, { code, name: String(s.description).trim(), subChannelId: '?', tmId: tms[i].id });
      }
    });
  });
  return jsonLines([...raw, ...added.values()]);
}

// MBO and Institutional pages: numbers from the sub-channel API (556-500 / 558-500),
// manager from employees.json, rows = whatever the API returns for that sub-channel
export async function getSitePages({ period, year, month }) {
  const pages = await masters.getWholesalePages();
  return Promise.all(pages.map(async ({ subChannelId, managerEpf, ...page }) => {
    const rows = await loadRows(
      (q) => api.getTmSite({ tmCode: managerEpf, ...q }),
      { period, year, month },
    ).catch(() => []);
    return {
      id: subChannelId, subChannelId, managerEpf, ...page,
      period, year, month,
      ...summarize(rows),
      sites: rows
        .filter((r) => !r.lastYearOnly)
        .map((r) => ({ code: r.code, name: r.name, ...summarize([r]) }))
        .sort(byValuePct),
    };
  }));
}
