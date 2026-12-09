// Static lists (src/data). Swap this file if the lists ever come from a database.
import {
  company, districts, retailChannels, retailTerritories,
  wholesaleRegions, wholesaleTms, wholesaleSubChannels, wholesaleSitePages,
} from '../data/masters.js';
import showrooms from '../data/showrooms.js';

export default {
  getCompany: async () => company,
  getDistricts: async () => districts,
  getRetailChannels: async () => retailChannels,
  getRetailTerritories: async () => retailTerritories,
  getShowrooms: async () => showrooms,
  getWholesaleRegions: async () => wholesaleRegions,
  getWholesaleTms: async () => wholesaleTms,
  getWholesaleSubChannels: async () => wholesaleSubChannels,
  getWholesaleSitePages: async () => wholesaleSitePages,
};
