// Where the master lists come from. Services only call this file.
//  - src/data/masters.js            : fixed lists (districts, channels, sub-channels + their API codes)
//  - src/data/employees.json        : company heads, retail territories + TMs, wholesale regions, TMs, pages
//  - src/data/retail-showrooms.json : showroom -> channel + district
//  - src/data/wholesale-sites.json  : wholesale site -> sub-channel
// When the employee API arrives, only the functions below change - nothing else.
import { readFile } from 'node:fs/promises';
import { districts, retailChannels, wholesaleSubChannels } from '../data/masters.js';

// reads a JSON file of src/data each time it is called
const readJson = async (file) =>
  JSON.parse(await readFile(new URL(`../data/${file}`, import.meta.url), 'utf8'));

// one section of employees.json (this is the file the employee API will replace later)
const employees = async (section) => (await readJson('employees.json'))[section];

// a row whose channel is not a real one (for example '?') counts as "not filled in yet"
const channelIds = new Set(retailChannels.map((c) => c.id));
const subChannelIds = new Set(wholesaleSubChannels.map((c) => c.id));

export default {
  getCompany: () => employees('company'),
  getDistricts: async () => districts,
  getRetailChannels: async () => retailChannels,
  getRetailTerritories: () => employees('retailTerritories'),
  getShowrooms: async () => (await readJson('retail-showrooms.json')).filter((s) => channelIds.has(s.channelId)),
  getShowroomsRaw: () => readJson('retail-showrooms.json'),

  getWholesaleRegions: () => employees('wholesaleRegions'),
  getWholesaleTms: () => employees('wholesaleTms'),
  getWholesaleSubChannels: async () => wholesaleSubChannels,
  getWholesaleSites: async () => (await readJson('wholesale-sites.json')).filter((s) => subChannelIds.has(s.subChannelId)),
  getWholesaleSitesRaw: () => readJson('wholesale-sites.json'),
  getWholesalePages: () => employees('wholesalePages'),
};