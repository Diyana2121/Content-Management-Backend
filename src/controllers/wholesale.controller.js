import * as wholesaleService from '../services/wholesale.service.js';
import { sendList, sendOne } from '../utils/respond.js';
import { withPeriod } from '../utils/period.js';

export async function listRegions(req, res) {
  sendList(res, await wholesaleService.getRegions());
}

export async function listTms(req, res) {
  sendList(res, await wholesaleService.getTms({ regionId: req.query.regionId }));
}

export async function listSubChannels(req, res) {
  sendList(res, await wholesaleService.getSubChannels());
}

export const getSummary = withPeriod(async (req, res, params) => {
  sendOne(res, await wholesaleService.getSummary(params));
});

export const getRegion = withPeriod(async (req, res, params) => {
  const data = await wholesaleService.getRegionDetail(req.params.id, params);
  if (!data) return res.status(404).json({ success: false, message: 'Region not found' });
  sendOne(res, data);
});

export const getTm = withPeriod(async (req, res, params) => {
  const data = await wholesaleService.getTmDetail(req.params.id, params);
  if (!data) return res.status(404).json({ success: false, message: 'TM not found' });
  sendOne(res, data);
});

export const listSitePages = withPeriod(async (req, res, params) => {
  sendList(res, await wholesaleService.getSitePages(params));
});

export const getSiteTemplate = withPeriod(async (req, res, params) => {
  res.type('text/plain').send(await wholesaleService.getSiteTemplate(params));
});