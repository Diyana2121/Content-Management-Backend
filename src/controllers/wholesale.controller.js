import * as wholesaleService from '../services/wholesale.service.js';
import { sendList } from '../utils/respond.js';

export async function listRegions(req, res) {
  const data = await wholesaleService.getRegions();
  sendList(res, data);
}

export async function listTms(req, res) {
  const { regionId } = req.query;

  const data = await wholesaleService.getTms({ regionId });
  sendList(res, data);
}

export async function listSubChannels(req, res) {
  const data = await wholesaleService.getSubChannels();
  sendList(res, data);
}

export async function listRecords(req, res) {
  const { regionId, tmId, subChannelId, districtId } = req.query;

  const data = await wholesaleService.getRecords({ regionId, tmId, subChannelId, districtId });
  sendList(res, data);
}

export async function listSitePages(req, res) {
  const data = await wholesaleService.getSitePages();
  sendList(res, data);
}