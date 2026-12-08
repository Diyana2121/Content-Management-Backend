import fs from 'fs';
import path from 'path';

/* ====================================================================
   1. FIXED LISTS (shared)
   ==================================================================== */

const districts = [
  { id: 'LK-11', slug: 'colombo', name: 'Colombo', province: 'western' },
  { id: 'LK-12', slug: 'gampaha', name: 'Gampaha', province: 'western' },
  { id: 'LK-13', slug: 'kalutara', name: 'Kalutara', province: 'western' },
  { id: 'LK-21', slug: 'kandy', name: 'Kandy', province: 'central' },
  { id: 'LK-22', slug: 'matale', name: 'Matale', province: 'central' },
  { id: 'LK-23', slug: 'nuwara-eliya', name: 'Nuwara Eliya', province: 'central' },
  { id: 'LK-31', slug: 'galle', name: 'Galle', province: 'southern' },
  { id: 'LK-32', slug: 'matara', name: 'Matara', province: 'southern' },
  { id: 'LK-33', slug: 'hambantota', name: 'Hambantota', province: 'southern' },
  { id: 'LK-41', slug: 'jaffna', name: 'Jaffna', province: 'northern' },
  { id: 'LK-42', slug: 'kilinochchi', name: 'Kilinochchi', province: 'northern' },
  { id: 'LK-43', slug: 'mannar', name: 'Mannar', province: 'northern' },
  { id: 'LK-44', slug: 'vavuniya', name: 'Vavuniya', province: 'northern' },
  { id: 'LK-45', slug: 'mullaitivu', name: 'Mullaitivu', province: 'northern' },
  { id: 'LK-51', slug: 'batticaloa', name: 'Batticaloa', province: 'eastern' },
  { id: 'LK-52', slug: 'ampara', name: 'Ampara', province: 'eastern' },
  { id: 'LK-53', slug: 'trincomalee', name: 'Trincomalee', province: 'eastern' },
  { id: 'LK-61', slug: 'kurunegala', name: 'Kurunegala', province: 'north-western' },
  { id: 'LK-62', slug: 'puttalam', name: 'Puttalam', province: 'north-western' },
  { id: 'LK-71', slug: 'anuradhapura', name: 'Anuradhapura', province: 'north-central' },
  { id: 'LK-72', slug: 'polonnaruwa', name: 'Polonnaruwa', province: 'north-central' },
  { id: 'LK-81', slug: 'badulla', name: 'Badulla', province: 'uva' },
  { id: 'LK-82', slug: 'moneragala', name: 'Moneragala', province: 'uva' },
  { id: 'LK-91', slug: 'ratnapura', name: 'Ratnapura', province: 'sabaragamuwa' },
  { id: 'LK-92', slug: 'kegalle', name: 'Kegalle', province: 'sabaragamuwa' },
];

/* ====================================================================
   2. RETAIL LISTS
   ==================================================================== */

const territories = [
  { id: 'T01', name: 'Territory 01', tm: 'Isuru Sampath', shopCount: 21, kind: 'premier-ebo', districtIds: [] },
  { id: 'T02', name: 'Territory 02', tm: 'Chaminda Silva', shopCount: 27, kind: 'regular', districtIds: ['LK-11'] },
  { id: 'T03', name: 'Territory 03', tm: 'Sandun Weerathunga', shopCount: 21, kind: 'regular', districtIds: ['LK-11'] },
  { id: 'T04', name: 'Territory 04', tm: 'Ranga Mahesh', shopCount: 31, kind: 'regular', districtIds: ['LK-12'] },
  { id: 'T05', name: 'Territory 05', tm: 'Gayan Chinthana', shopCount: 28, kind: 'regular', districtIds: ['LK-61', 'LK-62', 'LK-92'] },
  { id: 'T06', name: 'Territory 06', tm: 'Anoj Perera', shopCount: 31, kind: 'regular', districtIds: ['LK-21', 'LK-23', 'LK-22'] },
  { id: 'T07', name: 'Territory 07', tm: 'Roshan Amaraweera', shopCount: 29, kind: 'regular', districtIds: ['LK-31', 'LK-32', 'LK-33'] },
  { id: 'T08', name: 'Territory 08', tm: 'Yohan Chinthaka', shopCount: 26, kind: 'regular', districtIds: ['LK-91', 'LK-13'] },
  { id: 'T09', name: 'Territory 09', tm: 'Yohan Shalinda', shopCount: 23, kind: 'regular', districtIds: ['LK-51', 'LK-52', 'LK-82', 'LK-81'] },
  { id: 'T10', name: 'Territory 10', tm: 'N. Mangaleshwaran', shopCount: 23, kind: 'regular', districtIds: ['LK-71', 'LK-72', 'LK-53', 'LK-42', 'LK-45', 'LK-44', 'LK-41'] },
  { id: 'T11', name: 'Territory 11', tm: 'Mr. Chandima Sumanadasa', shopCount: 3, kind: 'special-sales', districtIds: [] },
];

const channels = [
  { id: 'retail1', name: 'Retail 01' },
  { id: 'retail2', name: 'Retail 02' },
  { id: 'franchisee', name: 'Franchise' },
  { id: 'factoryOutlets', name: 'Factory Outlet' },
  { id: 'specialSale', name: 'Special Sales' },
];

const UNIT_PRICE = { retail1: 3500, retail2: 8200, franchisee: 3100, factoryOutlets: 2600, specialSale: 2400 };

// Real site names: [name, channelId, subChannelId, districtName]
const T01_SITES = [
  ['ASICS MBC', 'retail1', 'premier', 'Colombo'], ['ASICS OGF', 'retail1', 'premier', 'Colombo'],
  ['AVI CCC', 'retail1', 'premier', 'Colombo'], ['AVI MBC', 'retail1', 'premier', 'Colombo'],
  ['DSI Premier CCC', 'retail1', 'premier', 'Colombo'], ['DSI Premier Havelock', 'retail1', 'premier', 'Colombo'],
  ['DSI Premier Kandy', 'retail1', 'premier', 'Kandy'], ['DSI Premier MBC', 'retail1', 'premier', 'Colombo'],
  ['DSI Premier OGF', 'retail1', 'premier', 'Colombo'], ['Galle City Centre Premier', 'retail1', 'premier', 'Galle'],
  ['Infinity COD', 'retail2', 'infinity', 'Colombo'], ['Infinity Negombo', 'retail2', 'infinity', 'Gampaha'],
  ['Infinity Nugegoda', 'retail2', 'infinity', 'Colombo'], ['Outlet Store Navinna', 'retail2', 'ebo', 'Colombo'],
  ['Puma MBC', 'retail1', 'premier', 'Colombo'], ['Puma OGF', 'retail1', 'premier', 'Colombo'],
  ['US Polo CCC EBO', 'retail2', 'ebo', 'Colombo'], ['US Polo Havelock', 'retail1', 'premier', 'Colombo'],
  ['US Polo KCC', 'retail1', 'premier', 'Kandy'], ['US Polo MBC', 'retail1', 'premier', 'Colombo'],
  ['US Polo OGF', 'retail1', 'premier', 'Colombo'],
];
const T02_SITES = ['Bambalapitiya', 'Borella', 'Dehiwala', 'Dematagoda', 'Grandpass', 'Jampettah', 'Kollupitiya',
  'Kolonnawa', 'Maradana', 'Moratuwa', 'Mount Lavinia', 'Narahenpita', 'Pettah', 'Ratmalana', 'Town Hall',
  'Wellampitiya', 'Wellawatte'];
const T03_SITES = ['Athurugiriya', 'Avissawella', 'Battaramulla', 'Hanwella', 'Homagama', 'Kaduwela', 'Kottawa',
  'Maharagama', 'Malambe', 'Nugegoda', 'Padukka', 'Pelawatta', 'Piliyandala'];

/* ====================================================================
   3. WHOLESALE LISTS
   ==================================================================== */

const regions = [
  { id: 'R1', name: 'Region 1', manager: 'Mr. Buddika Udakara' },
  { id: 'R2', name: 'Region 2', manager: 'Mr. Amitha Samarasinghe' },
];

const tms = [
  { id: 'TM01', name: 'N. Nithiyawarman', regionId: 'R2', districtIds: ['LK-11'], base: 'Colombo Depot' },
  { id: 'TM02', name: 'Sisira Wijesinghe', regionId: 'R2', districtIds: ['LK-12'], base: 'Gampaha Depot' },
  { id: 'TM03', name: 'P. H. Buddika', regionId: 'R2', districtIds: ['LK-13', 'LK-91', 'LK-92'], base: 'Kalutara Depot' },
  { id: 'TM04', name: 'Lakmal Jayawansa', regionId: 'R2', districtIds: ['LK-21', 'LK-22', 'LK-23'], base: 'Kandy Depot' },
  { id: 'TM05', name: 'L. P. Roshan', regionId: 'R1', districtIds: ['LK-31', 'LK-32', 'LK-33'], base: 'Galle Depot' },
  { id: 'TM06', name: 'Nalaka Kumara', regionId: 'R1', districtIds: ['LK-61', 'LK-62'], base: 'Kurunegala Depot' },
  { id: 'TM07', name: 'Manoj Lakshitha', regionId: 'R1', districtIds: ['LK-41', 'LK-42', 'LK-43', 'LK-44', 'LK-45'], base: 'Jaffna Depot' },
  { id: 'TM08', name: 'Thusitha Priyankara', regionId: 'R1', districtIds: ['LK-51', 'LK-52', 'LK-53'], base: 'Batticaloa Depot' },
  { id: 'TM09', name: 'Imesh Dasanayaka', regionId: 'R1', districtIds: ['LK-71', 'LK-72'], base: 'Anuradhapura Depot' },
  { id: 'TM10', name: 'Nelson Kumara', regionId: 'R1', districtIds: ['LK-81', 'LK-82'], base: 'Badulla Depot' },
];

const subChannels = [
  { id: 'vansale', name: 'Vansale' },
  { id: 'distributors', name: 'Distributors' },
  { id: 'mbo', name: 'MBO' },
  { id: 'institutional', name: 'Institutional' },
];

const WS_UNIT_PRICE = { vansale: 2200, distributors: 1600, mbo: 2400, institutional: 1900 };

// Real outlet names (only TM01 is confirmed so far; the others get generated names)
const REAL_OUTLETS = {
  TM01: {
    vansale: ['RA-DSI COLOMBO 2', 'RA-DSI COLOMBO 1'],
    distributors: ['SAMANALA DISTRIBUTORS (COLOMBO 1)'],
    institutional: ['WO-COLOMBO'],
  },
};

// The MBO and Institutional pages (a manager plus a few sites each)
const SITE_PAGES = [
  {
    id: 'mbo', subChannelId: 'mbo', title: 'MBO', manager: 'Madhushan Adithya', role: 'SM',
    sites: ['53801 - RA-MULTI BRANDED OUTLET 1', '53802 - RA-MULTI BRANDED OUTLET 2', '53810 - RA-MULTI BRANDED OUTLET 4'],
  },
  {
    id: 'institutional', subChannelId: 'institutional', title: 'Institutional Sales', manager: 'Ruvini Wadasinghe', role: 'SM',
    sites: ['53805 - RA-OUTSIDE INSTITUTIONAL SALES', '53806 - RA-GIFT VOUCHER SALES'],
  },
];

/* ====================================================================
   4. COMPANY OVERVIEW (heads and TM counts; the achievement rows are calculated from the records)
   ==================================================================== */

const company = {
  retail: { headName: 'Haritha Indeepa', headTitle: 'Head of Retail', territoryManagerCount: 12 },
  wholesale: { headName: 'Raj Kumar', headTitle: 'Head of Wholesale', territoryManagerCount: 10 },
};

/* ====================================================================
   5. HELPERS
   ==================================================================== */

// Seeded random generator: same seed => same numbers every run
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rng = mulberry32(20261118); // retail
const wsRng = mulberry32(20261125); // wholesale
const siteRng = mulberry32(20261202); // MBO / Institutional pages

// One shared counter: retail gets R-0001..., wholesale continues after it
let nextId = 1;
const uid = (prefix) => `${prefix}-${String(nextId++).padStart(4, '0')}`;

const findDistrict = (id) => districts.find((d) => d.id === id);
const districtIdByName = (name) => districts.find((d) => d.name === name)?.id;

function buildRecord(channelId, subChannelId, districtId, tmId, location, valTarget) {
  const valPerf = 0.78 + rng() * 0.42;
  const volPerf = 0.7 + rng() * 0.5;
  const valActual = Math.round((valTarget * valPerf) / 1e4) * 1e4;
  const price = UNIT_PRICE[channelId] || 3200;
  const volTarget = Math.round(valTarget / price);
  const volActual = Math.round(volTarget * volPerf);
  const valGrowthSeed = -0.4 + rng() * 0.7;
  const volGrowthSeed = -0.4 + rng() * 0.7;
  const valLastYear = Math.max(1, Math.round(valActual / (1 + valGrowthSeed)));
  const volLastYear = Math.max(1, Math.round(volActual / (1 + volGrowthSeed)));

  return {
    id: uid('R'),
    channelId,
    subChannelId,
    districtId,
    tmId,
    location,
    valTarget: Math.round(valTarget),
    valActual,
    valLastYear,
    volTarget,
    volActual,
    volLastYear,
  };
}

function buildWsRecord(subChannelId, districtId, tmId, location, valTarget, random = wsRng) {
  const valPerf = 0.76 + random() * 0.44;
  const volPerf = 0.7 + random() * 0.5;
  const valActual = Math.round((valTarget * valPerf) / 1e4) * 1e4;
  const price = WS_UNIT_PRICE[subChannelId] || 2000;
  const volTarget = Math.round(valTarget / price);
  const volActual = Math.round(volTarget * volPerf);
  const valGrowthSeed = -0.35 + random() * 0.65;
  const volGrowthSeed = -0.35 + random() * 0.65;
  const valLastYear = Math.max(1, Math.round(valActual / (1 + valGrowthSeed)));
  const volLastYear = Math.max(1, Math.round(volActual / (1 + volGrowthSeed)));

  return {
    id: uid('R'),
    subChannelId,
    districtId,
    tmId,
    location,
    valTarget: Math.round(valTarget),
    valActual,
    valLastYear,
    volTarget,
    volActual,
    volLastYear,
  };
}

/* ====================================================================
   6. BUILD RETAIL RECORDS
   ==================================================================== */

function buildRetailRecords() {
  const records = [];

  territories.forEach((t) => {
    if (t.kind === 'special-sales') return; // Territory 11 only has Special Sales (added below)

    if (t.id === 'T01') {
      T01_SITES.forEach(([name, chan, sub, distName]) => {
        const base = chan === 'retail1' ? 14e6 + rng() * 18e6 : 20e6 + rng() * 22e6;
        records.push(buildRecord(chan, sub, districtIdByName(distName), t.id, name, base));
      });
      return;
    }

    if (t.id === 'T02' || t.id === 'T03') {
      const sites = t.id === 'T02' ? T02_SITES : T03_SITES;
      sites.forEach((name) => {
        records.push(buildRecord('retail1', 'dsiA', t.districtIds[0], t.id, name, 6e6 + rng() * 12e6));
      });
    } else {
      // T04 - T10: spread shops over the DSI sub-channels
      const mix = [['dsiA', 0.35], ['dsiB', 0.3], ['dsiAPlus', 0.2], ['dsiBPlus', 0.15]];
      let placed = 0;
      mix.forEach(([subId, weight], mi) => {
        const count = mi === mix.length - 1 ? t.shopCount - placed : Math.round(t.shopCount * weight);
        placed += count;
        for (let i = 1; i <= count; i++) {
          const distId = t.districtIds[i % t.districtIds.length];
          records.push(buildRecord('retail1', subId, distId, t.id, `${t.name} ${subId.toUpperCase()} #${i}`, 6e6 + rng() * 12e6));
        }
      });
    }

    // Retail 02 (all of T02 - T10)
    const retail2Count = 1 + Math.floor(rng() * 2);
    for (let i = 1; i <= retail2Count; i++) {
      const distId = t.districtIds[i % t.districtIds.length];
      const sub = i % 2 === 0 ? 'ebo' : 'infinity';
      const label = sub === 'ebo' ? 'EBO' : 'Infinity';
      records.push(buildRecord('retail2', sub, distId, t.id, `${label} ${t.name} #${i}`, 15e6 + rng() * 18e6));
    }

    // Franchise (all of T02 - T10)
    const franCount = 2 + Math.floor(rng() * 3);
    for (let i = 1; i <= franCount; i++) {
      const distId = t.districtIds[i % t.districtIds.length];
      records.push(buildRecord('franchisee', null, distId, t.id, `${t.name} Franchisee #${i}`, 5e6 + rng() * 10e6));
    }
  });

  // Factory Outlets belong to territories T03, T04, T06, T07 and T10
  [['Wijerama', 'Colombo', 'T03'], ['Kandana', 'Gampaha', 'T04'], ['Kandy', 'Kandy', 'T06'],
    ['Galle', 'Galle', 'T07'], ['Anuradhapura', 'Anuradhapura', 'T10']].forEach(([place, distName, tmId]) => {
    records.push(buildRecord('factoryOutlets', null, districtIdByName(distName), tmId, `${place} Factory Outlet`, 10e6 + rng() * 15e6));
  });

  // Special Sales all belong to Territory 11
  [['Navinna', 'Colombo'], ['Kurunegala', 'Kurunegala'], ['Anuradhapura', 'Anuradhapura']].forEach(([place, distName]) => {
    records.push(buildRecord('specialSale', 'megaSale', districtIdByName(distName), 'T11', `Special Sales — ${place}`, 8e6 + rng() * 12e6));
  });

  return records;
}

/* ====================================================================
   7. BUILD WHOLESALE RECORDS
   ==================================================================== */

function buildWholesaleRecords() {
  const records = [];

  tms.forEach((tm) => {
    subChannels.forEach(({ id: sub, name }) => {
      const realNames = REAL_OUTLETS[tm.id]?.[sub];

      if (realNames) {
        realNames.forEach((outletName, i) => {
          const d = findDistrict(tm.districtIds[i % tm.districtIds.length]);
          records.push(buildWsRecord(sub, d.id, tm.id, outletName, 8e6 + wsRng() * 16e6));
        });
        return;
      }

      const count = 2 + Math.floor(wsRng() * 3); // 2-4 mock outlets per TM per sub-channel
      for (let i = 1; i <= count; i++) {
        const d = findDistrict(tm.districtIds[i % tm.districtIds.length]);
        records.push(buildWsRecord(sub, d.id, tm.id, `${name} — ${d.name} #${i}`, 8e6 + wsRng() * 16e6));
      }
    });
  });

  return records;
}

function buildSitePages() {
  return SITE_PAGES.map(({ sites, ...page }) => ({
    ...page,
    records: sites.map((name) =>
      buildWsRecord(page.subChannelId, 'LK-11', 'SITE', name, 8e6 + siteRng() * 16e6, siteRng)
    ),
  }));
}

/* ====================================================================
   8. SAMPLE FIGURES (mock only)
   Gives every territory / TM a realistic mix of green, yellow and red.
   vol / val = achievement %, volG / valG = growth against last year %.
   The real API will send real numbers, so none of this is needed then.
   ==================================================================== */

const RETAIL_SAMPLE = {
  T01: { vol: 96, val: 104, volG: 3.4, valG: 9.7 },
  T02: { vol: 103, val: 106, volG: 5.8, valG: 11.2 },
  T03: { vol: 94, val: 97, volG: -0.9, valG: 4.1 },
  T04: { vol: 83, val: 86, volG: -7.6, valG: -4.2 },
  T05: { vol: 92, val: 95, volG: -1.8, valG: 2.6 },
  T06: { vol: 101, val: 102, volG: 4.3, valG: 8.5 },
  T07: { vol: 107, val: 109, volG: 9.1, valG: 12.4 },
  T08: { vol: 98, val: 101, volG: 1.2, valG: 6.3 },
  T09: { vol: 81, val: 84, volG: -9.3, valG: -6.8 },
  T10: { vol: 89, val: 93, volG: -3.5, valG: 0.8 },
  T11: { vol: 108, val: 103, volG: 7.2, valG: 9.5 },
};

const WHOLESALE_SAMPLE = {
  TM01: { vol: 102, val: 105, volG: 5.1, valG: 9.4 },
  TM02: { vol: 99, val: 103, volG: 2.2, valG: 7.1 },
  TM03: { vol: 93, val: 96, volG: -1.4, valG: 3.0 },
  TM04: { vol: 85, val: 88, volG: -6.9, valG: -3.8 },
  TM05: { vol: 101, val: 101, volG: 3.9, valG: 6.2 },
  TM06: { vol: 105, val: 108, volG: 8.3, valG: 11.6 },
  TM07: { vol: 91, val: 94, volG: -2.7, valG: 1.5 },
  TM08: { vol: 97, val: 99, volG: 0.9, valG: 4.4 },
  TM09: { vol: 82, val: 85, volG: -8.8, valG: -5.9 },
  TM10: { vol: 88, val: 92, volG: -4.1, valG: -0.6 },
};

// Scales each TM's "actual" numbers so the TM hits the goal %, and sets last year from the growth %
function applySample(rows, goals) {
  Object.entries(goals).forEach(([tmId, goal]) => {
    const tmRows = rows.filter((r) => r.tmId === tmId);
    ['vol', 'val'].forEach((k) => {
      const total = (key) => tmRows.reduce((sum, r) => sum + r[key], 0);
      const factor = goal[k] / 100 / (total(`${k}Actual`) / total(`${k}Target`));
      tmRows.forEach((r) => {
        r[`${k}Actual`] = Math.round(r[`${k}Actual`] * factor);
        r[`${k}LastYear`] = Math.max(1, Math.round(r[`${k}Actual`] / (1 + goal[`${k}G`] / 100)));
      });
    });
  });
}

/* ====================================================================
   9. WRITE THE FILE
   ==================================================================== */

// ORDER MATTERS: retail, then wholesale, then the site pages (they share the R-xxxx id counter)
const retailRecords = buildRetailRecords();
const wholesaleRecords = buildWholesaleRecords();
const sitePages = buildSitePages();

applySample(retailRecords, RETAIL_SAMPLE);
applySample(wholesaleRecords, WHOLESALE_SAMPLE);

const db = {
  company,
  districts,
  retail: { channels, territories, records: retailRecords },
  wholesale: { regions, tms, subChannels, records: wholesaleRecords, sitePages },
};

const outPath = path.join(process.cwd(), 'src/data/mock-db.json');
fs.writeFileSync(outPath, JSON.stringify(db, null, 2));

console.log(`mock-db.json written: ${districts.length} districts, ${territories.length} territories, ${retailRecords.length} retail records, ${tms.length} TMs, ${wholesaleRecords.length} wholesale records, ${sitePages.length} site pages`);