import masters from '../repositories/masters.repository.js';
import etarget from '../repositories/etarget.repository.js';
import { normalizeRow, summarize, overallFromMonthly, byValuePct } from '../utils/calc.js';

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
    subChannels.map((sc) => etarget.getSubChannelTm({ subChannel: sc.apiCode, period, year, month }))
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
    r.value.data.forEach((row) => {
      const cell = normalizeRow(row);
      const tm = tmByCode.get(cell.code);
      if (!tm) return unknownTmCodes.add(cell.code);
      cells.push({ ...cell, tmId: tm.id, regionId: tm.regionId, subChannelId: sc.id });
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
  id: tm.id, name: tm.name, regionId: tm.regionId, base: tm.base,
  ...summarize(cells.filter((c) => c.tmId === tm.id)),
});

/* ---------- endpoints ---------- */

// Wholesale MTD / YTD summary: overall KPIs, sub-channels, regions and all TMs
export async function getSummary({ period, year, month }) {
  const [monthly, data, regions] = await Promise.all([
    etarget.getMainChannelMonthly({ channel: 500, year, month }),
    loadCells({ period, year, month }),
    masters.getWholesaleRegions(),
  ]);
  const { cells, subChannels, tms } = data;

  return {
    period, year, month,
    overall: overallFromMonthly(monthly, { period, month }),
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

  const [{ cells: all, subChannels, errors }, sitesAnswer] = await Promise.all([
    loadCells({ period, year, month }),
    etarget.getTmSite({ tmCode: tm.tmCode, period, year, month }),
  ]);
  const cells = all.filter((c) => c.tmId === tmId);
  const sites = sitesAnswer.data
    .map(normalizeRow)
    .sort((a, b) => b.valActual - a.valActual)
    .map((s) => ({ code: s.code, name: s.name, ...summarize([s]) }));

  return {
    id: tm.id, name: tm.name, regionId: tm.regionId, base: tm.base, districtIds: tm.districtIds,
    period, year, month,
    ...summarize(cells),
    subChannels: subChannelCards(subChannels, cells),
    sites,
    errors,
  };
}

// MBO and Institutional pages: the manager and the numbers of each listed site
export async function getSitePages({ period, year, month }) {
  const pages = await masters.getWholesaleSitePages();

  return Promise.all(
    pages.map(async ({ managerTmCode, sites, ...page }) => {
      if (!managerTmCode) {
        // manager's EPF not known yet: the page is listed, but without numbers
        return { ...page, pending: true, sites: sites.map((s) => ({ ...s, ...summarize([]) })), ...summarize([]) };
      }
      const answer = await etarget.getTmSite({ tmCode: managerTmCode, period, year, month });
      const byCode = new Map(answer.data.map(normalizeRow).map((s) => [s.code, s]));
      const rows = sites.map((s) => ({ ...s, ...summarize(byCode.has(s.code) ? [byCode.get(s.code)] : []) }));
      const found = sites.filter((s) => byCode.has(s.code)).map((s) => byCode.get(s.code));
      return { ...page, pending: false, ...summarize(found), sites: rows };
    })
  );
}
