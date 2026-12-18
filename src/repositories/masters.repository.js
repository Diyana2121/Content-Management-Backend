// All master data comes from here. When the employee API arrives, only this file changes.
import { readFile } from 'node:fs/promises';
import { districts, retailChannels, wholesaleSubChannels } from '../data/masters.js';

const readJson = async (file) =>
  JSON.parse(await readFile(new URL(`../data/${file}`, import.meta.url), 'utf8'));

const employees = async (section) => (await readJson('employees.json'))[section];

// rows with a channel / sub-channel that is not in the lists (for example '?') are ignored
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