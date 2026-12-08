import * as retailService from '../services/retail.service.js';
import { sendList } from '../utils/respond.js';

export async function listTerritories(req, res) {
  const data = await retailService.getTerritories();
  sendList(res, data);
}

export async function listChannels(req, res) {
  const data = await retailService.getChannels();
  sendList(res, data);
}

export async function listRecords(req, res) {
  const { territoryId, channelId, districtId } = req.query;

  const data = await retailService.getRecords({ territoryId, channelId, districtId });
  sendList(res, data);
}