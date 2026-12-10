// Static lists (src/data). Swap this file if the lists ever come from a database.
import {
  company, districts, retailChannels, retailTerritories,
  wholesaleRegions, wholesaleTms, wholesaleSubChannels, wholesaleSitePages,
} from '../data/masters.js';
import showrooms from '../data/showroom.js';
import wholesaleSites from '../data/wholesaleSites.js';  

// a showroom row whose channel is not one of the real channels (for example '?') counts as missing
const channelIds = new Set(retailChannels.map((c) => c.id));
const subChannelIds = new Set(wholesaleSubChannels.map((c) => c.id));  

export default {
  getCompany: async () => company,
  getDistricts: async () => districts,
  getRetailChannels: async () => retailChannels,
  getRetailTerritories: async () => retailTerritories,
  getShowrooms: async () => showrooms.filter((s) => channelIds.has(s.channelId)),
  getWholesaleRegions: async () => wholesaleRegions,
  getWholesaleTms: async () => wholesaleTms,
  getWholesaleSubChannels: async () => wholesaleSubChannels,
  getWholesaleSitePages: async () => wholesaleSitePages,
  getWholesaleSites: async () => wholesaleSites.filter((s) => subChannelIds.has(s.subChannelId)),  
};
