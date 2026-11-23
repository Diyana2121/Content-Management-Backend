import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'src/data/mock-db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));

export default {
  getTerritories: async () => db.territories,
  getDistricts: async () => db.districts,
  getChannels: async () => db.channels,
  getRecords: async () => db.records,
};