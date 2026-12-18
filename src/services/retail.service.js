import masters from '../repositories/masters.repository.js';
import api from '../repositories/api.repository.js';
import { loadRows } from './rows.js';
import { summarize, statusOf, overallFromMonthly, byValuePct } from '../utils/calc.js';
import { jsonLines } from '../utils/json.js';

const SPECIAL_SALES_ID = 'T11';

// Sites left out of every retail number 
const EXCLUDED_SITE_CODES = new Set(['53803']); // RA-INSTITUTIONAL SALES

export async function getTerritories() {
  const territories = await masters.getRetailTerritories();
  return territories.map(({ tmCode, ...rest }) => rest); // the EPF is internal
}

export async function getChannels() {
  return masters.getRetailChannels();
}

/* ---------- helpers ---------- */

// One TM's showrooms, each with its channel and district from the showroom master
async function loadTerritorySites(territory, params, showroomByCode) {
  if (!territory.tmCode) return [];
  const rows = await loadRows(
    (q) => api.getTmSite({ tmCode: territory.tmCode, ...q }),
    { ...params, mode: 'retail' }
  );
  const ownDistrict = territory.districtIds.length === 1 ? territory.districtIds[0] : null;
  const ownChannel = territory.id === SPECIAL_SALES_ID ? 'specialSale' : null;
  return rows.filter((site) => !EXCLUDED_SITE_CODES.has(site.code)).map((site) => {
    const info = showroomByCode.get(site.code);
    return {
      ...site,
      territoryId: territory.id,
      channelId: info?.channelId ?? ownChannel,
      districtId: info?.districtId ?? ownDistrict,
    };
  });
}

// All territories. One failing TM does not stop the others
async function loadAllSites(params) {
  const [territories, showrooms] = await Promise.all([
    masters.getRetailTerritories(),
    masters.getShowrooms(),
  ]);
  const showroomByCode = new Map(showrooms.map((s) => [s.code, s]));
  const results = await Promise.allSettled(
    territories.map((t) => loadTerritorySites(t, params, showroomByCode))
  );

  const sites = [];
  const errors = [];
  results.forEach((r, i) => {
    if (r.status === 'fulfilled') sites.push(...r.value);
    else errors.push({ territoryId: territories[i].id, message: r.reason.message });
  });
  return { territories, sites, errors };
}

/* ---------- endpoints ---------- */

export async function getSummary({ period, year, month }) {
  const [monthly, channels, { territories, sites, errors }] = await Promise.all([
    api.getMainChannelMonthly({ channel: 501, year, month }),
    masters.getRetailChannels(),
    loadAllSites({ period, year, month }),
  ]);

  // the Special Sales card only counts Territory 11's showrooms
  const channelRows = channels.map((c) => ({
    id: c.id,
    name: c.name,
    ...summarize(sites.filter((s) => s.channelId === c.id && (c.id !== 'specialSale' || s.territoryId === SPECIAL_SALES_ID))),
  }));

  const territoryRows = territories
    .filter((t) => t.id !== SPECIAL_SALES_ID)
    .map((t) => ({
      id: t.id,
      name: t.name,
      tm: t.tm,
      ...summarize(sites.filter((s) => s.territoryId === t.id)),
    }))
    .sort(byValuePct);

  return {
    period, year, month,
    overall: overallFromMonthly(monthly, { period, year, month, mode: 'retail' }),
    channels: channelRows,
    territories: territoryRows,
    unmappedSites: sites
      .filter((s) => !s.channelId && !s.lastYearOnly)
      .map((s) => ({ territoryId: s.territoryId, code: s.code, name: s.name })),
    errors,
  };
}

export async function getTerritoryDetail(territoryId, { period, year, month }) {
  const [territories, channels, showrooms] = await Promise.all([
    masters.getRetailTerritories(),
    masters.getRetailChannels(),
    masters.getShowrooms(),
  ]);
  const territory = territories.find((t) => t.id === territoryId);
  if (!territory) return null;

  const showroomByCode = new Map(showrooms.map((s) => [s.code, s]));
  const sites = await loadTerritorySites(territory, { period, year, month }, showroomByCode);
  const siteCard = (s) => ({ code: s.code, name: s.name, ...summarize([s]) });

  const channelCards = channels
    .map((c) => {
      const own = sites.filter((s) => s.channelId === c.id);
      if (!own.length) return null;
      return {
        id: c.id,
        name: c.name,
        ...summarize(own),
        sites: own.filter((s) => !s.lastYearOnly).sort((a, b) => b.valActual - a.valActual).map(siteCard),
      };
    })
    .filter(Boolean);

  const districtIds = [...new Set(sites.filter((s) => !s.lastYearOnly).map((s) => s.districtId).filter(Boolean))];
  const districts = districtIds.map((districtId) => {
    const s = summarize(sites.filter((x) => x.districtId === districtId));
    const mapPct = s.volPct == null || s.valPct == null ? null : (s.volPct + s.valPct) / 2;
    return { districtId, volPct: s.volPct, valPct: s.valPct, mapPct, status: statusOf(mapPct) };
  });

  return {
    id: territory.id,
    name: territory.name,
    tm: territory.tm,
    period, year, month,
    ...summarize(sites),
    channels: channelCards,
    districts,
    unclassifiedSites: sites.filter((s) => !s.channelId && !s.lastYearOnly).map(siteCard),
  };
}
 
export async function getShowroomTemplate({ period, year, month }) {
  const [{ sites }, raw] = await Promise.all([loadAllSites({ period, year, month }), masters.getShowroomsRaw()]);
  const known = new Set(raw.map((s) => s.code));
  const added = new Map();
  sites.forEach((s) => {
    if (s.lastYearOnly || known.has(s.code) || added.has(s.code)) return;
    added.set(s.code, {
      code: s.code, name: s.name,
      channelId: s.channelId ?? '?', districtId: s.districtId ?? null,
      territoryId: s.territoryId,
    });
  });
  return jsonLines([...raw, ...added.values()]);
}
