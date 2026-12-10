import masters from '../repositories/masters.repository.js';
import api from '../repositories/api.repository.js';
import {loadRows} from '../services/rows.js'
import { normalizeRow, summarize, statusOf, overallFromMonthly, byValuePct } from '../utils/calc.js';

// territory list for the frontend (the EPF is internal)
export async function getTerritories() {
  const territories = await masters.getRetailTerritories();
  return territories.map(({ tmCode, ...rest }) => rest);
}

export async function getChannels() {
  return masters.getRetailChannels();
}

/* ---------- helpers ---------- */

// One TM's showrooms, each one with its channel and district from the showroom master
async function loadTerritorySites(territory, params, showroomByCode) {
  if (!territory.tmCode) return []; // EPF not known yet
  const rows = await loadRows(
    (q) => api.getTmSite({ tmCode: territory.tmCode, ...q }),
    params
  );
  const ownDistrict = territory.districtIds.length === 1 ? territory.districtIds[0] : null;
    // every showroom of the Special Sales territory is in the Special Sales channel
  const ownChannel = territory.kind === 'special-sales' ? 'specialSale' : null;
  return rows.map((site) => {
    const info = showroomByCode.get(site.code);
    return {
      ...site,
      territoryId: territory.id,
      channelId: info?.channelId ?? ownChannel,
      districtId: info?.districtId ?? ownDistrict,
    };
  });
}

// All territories. One failing TM does not stop the others - it is listed in "errors".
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

// Retail MTD / YTD summary: overall KPIs + channels + the 10 territories
export async function getSummary({ period, year, month }) {
  const [monthly, channels, { territories, sites, errors }] = await Promise.all([
    api.getMainChannelMonthly({ channel: 501, year, month }),
    masters.getRetailChannels(),
    loadAllSites({ period, year, month }),
  ]);

  const channelRows = channels.map((c) => ({
    id: c.id,
    name: c.name,
    ...summarize(sites.filter((s) => s.channelId === c.id)),
  }));

  // only the 10 geographic territories (Special Sales is not one), best value % first
  const territoryRows = territories
    .filter((t) => t.kind !== 'special-sales')
    .map((t) => ({
      id: t.id,
      name: t.name,
      tm: t.tm,
      ...summarize(sites.filter((s) => s.territoryId === t.id)),
    }))
    .sort(byValuePct);

  return {
    period, year, month,
    overall: overallFromMonthly(monthly, { period, year, month }),
    channels: channelRows,
    territories: territoryRows,
    // showrooms missing from src/data/showroom.js (add them there: code, channel, district)
    unmappedSites: sites
      .filter((s) => !s.channelId)
      .map((s) => ({ territoryId: s.territoryId, code: s.code, name: s.name })),
    errors,
  };
}

// One territory's page: KPIs, channel cards with their sites, and the map districts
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
      if (!own.length) return null; // the territory has no site in this channel
      return {
        id: c.id,
        name: c.name,
        ...summarize(own),
        sites: own.sort((a, b) => b.valActual - a.valActual).map(siteCard),
      };
    })
    .filter(Boolean);

  // mini map: each district coloured by the average of its volume and value %
  const districtIds = [...new Set(sites.map((s) => s.districtId).filter(Boolean))];
  const districts = districtIds.map((districtId) => {
    const s = summarize(sites.filter((x) => x.districtId === districtId));
    const mapPct = s.volPct == null || s.valPct == null ? null : (s.volPct + s.valPct) / 2;
    return { districtId, volPct: s.volPct, valPct: s.valPct, mapPct, status: statusOf(mapPct) };
  });

  return {
    id: territory.id,
    name: territory.name,
    tm: territory.tm,
    kind: territory.kind,
    period, year, month,
    ...summarize(sites),
    channels: channelCards,
    districts,
    // showrooms whose code is not in the showroom master yet
    unclassifiedSites: sites.filter((s) => !s.channelId).map(siteCard),
  };
}


// Paste-ready rows for src/data/showroom.js: every showroom the master does not know yet.
// Replace each '?' with the channel (retail1 | retail2 | franchisee | factoryOutlets).
export async function getShowroomTemplate({ period, year, month }) {
  const { territories, sites } = await loadAllSites({ period, year, month });
  const lines = [];
  territories.forEach((t) => {
    const missing = sites.filter((s) => s.territoryId === t.id && !s.channelId);
    if (!missing.length) return;
    lines.push(`  // ${t.name}`);
    missing.forEach((s) => {
      const district = s.districtId ? `'${s.districtId}'` : 'null';
      lines.push(`  ['${s.code}', '?', ${district}], // ${s.name}`);
    });
  });
  return lines.join('\n');
}