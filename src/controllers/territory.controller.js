import * as territoryService from '../services/territory.service.js';

export async function listTerritories(req, res) {
  const data = await territoryService.getAllTerritories();
  res.json({ success: true, count: data.length, data });
}