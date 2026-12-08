import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'src/data/mock-db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

export default {
  // shared
  getCompany: async () => db.company,
  getDistricts: async () => db.districts,

  // retail
  getRetailTerritories: async () => db.retail.territories,
  getRetailChannels: async () => db.retail.channels,
  getRetailRecords: async () => db.retail.records,

  // wholesale
  getWholesaleRegions: async () => db.wholesale.regions,
  getWholesaleTms: async () => db.wholesale.tms,
  getWholesaleSubChannels: async () => db.wholesale.subChannels,
  getWholesaleRecords: async () => db.wholesale.records,
  getWholesaleSitePages: async () => db.wholesale.sitePages,
};