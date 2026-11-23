import fs from 'fs';
import path from 'path';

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

const territories = [
  { id: 'T01', name: 'Territory 01', shopCount: 21, kind: 'premier-ebo', districtIds: [] },
  { id: 'T02', name: 'Territory 02', shopCount: 27, kind: 'regular', districtIds: ['LK-11'] },
  { id: 'T03', name: 'Territory 03', shopCount: 21, kind: 'regular', districtIds: ['LK-11'] },
  { id: 'T04', name: 'Territory 04', shopCount: 31, kind: 'regular', districtIds: ['LK-12'] },
  { id: 'T05', name: 'Territory 05', shopCount: 28, kind: 'regular', districtIds: ['LK-61', 'LK-62', 'LK-92'] },
  { id: 'T06', name: 'Territory 06', shopCount: 31, kind: 'regular', districtIds: ['LK-21', 'LK-23', 'LK-22'] },
  { id: 'T07', name: 'Territory 07', shopCount: 29, kind: 'regular', districtIds: ['LK-31', 'LK-32', 'LK-33'] },
  { id: 'T08', name: 'Territory 08', shopCount: 26, kind: 'regular', districtIds: ['LK-91', 'LK-13'] },
  { id: 'T09', name: 'Territory 09', shopCount: 23, kind: 'regular', districtIds: ['LK-51', 'LK-52', 'LK-82', 'LK-81'] },
  { id: 'T10', name: 'Territory 10', shopCount: 23, kind: 'regular', districtIds: ['LK-71', 'LK-72', 'LK-53', 'LK-42', 'LK-45', 'LK-44', 'LK-41'] },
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
  'Kolonnawa', 'Maradana', 'Moratuwa', 'Mount Lavinia', 'Narahenpita', 'Pettah', 'Rathmalana', 'Townhall',
  'Wellampitiya', 'Wellawatte'];
const T03_SITES = ['Athurugiriya', 'Awissawella', 'Battaramulla', 'Hanwella', 'Homagama', 'Kaduwela', 'Kottawa',
  'Maharagama', 'Malambe', 'Nugegoda', 'Padukka', 'Pelawatta', 'Piliyandala'];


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
const rng = mulberry32(20261118);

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

function buildRecords() {
  const records = [];

  territories.forEach((t) => {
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

  // Factory Outlets and Special Sales have no territory (tmId = null)
  [['Wijerama', 'Colombo'], ['Galle', 'Galle'], ['Kadana', 'Gampaha']].forEach(([place, distName]) => {
    records.push(buildRecord('factoryOutlets', null, districtIdByName(distName), null, `${place} Factory Outlet`, 10e6 + rng() * 15e6));
  });
  [['Nawinna', 'Colombo'], ['Kurunegala', 'Kurunegala'], ['Anuradhapura', 'Anuradhapura']].forEach(([place, distName]) => {
    records.push(buildRecord('specialSale', 'megaSale', districtIdByName(distName), null, `Special Sale — ${place}`, 8e6 + rng() * 12e6));
  });

  return records;
}

const db = { territories, districts, channels, records: buildRecords() };

const outPath = path.join(process.cwd(), 'src/data/mock-db.json');
fs.writeFileSync(outPath, JSON.stringify(db, null, 2));

console.log(`mock-db.json written: ${db.territories.length} territories, ${db.districts.length} districts, ${db.records.length} records`);

