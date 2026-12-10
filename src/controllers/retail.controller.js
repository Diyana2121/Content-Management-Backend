import * as retailService from '../services/retail.service.js';
import { sendList, sendOne } from '../utils/respond.js';
import { withPeriod } from '../utils/period.js';

export async function listTerritories(req, res) {
  sendList(res, await retailService.getTerritories());
}

export async function listChannels(req, res) {
  sendList(res, await retailService.getChannels());
}

export const getSummary = withPeriod(async (req, res, params) => {
  sendOne(res, await retailService.getSummary(params));
});

export const getTerritory = withPeriod(async (req, res, params) => {
  const data = await retailService.getTerritoryDetail(req.params.id, params);
  if (!data) return res.status(404).json({ success: false, message: 'Territory not found' });
  sendOne(res, data);
});

export const getShowroomTemplate = withPeriod(async (req, res, params) => {
  res.type('text/plain').send(await retailService.getShowroomTemplate(params));
});