import * as recordService from '../services/record.service.js';

export async function listRecords(req, res) {
  const { territoryId, channelId, districtId } = req.query;

  const data = await recordService.getRecords({ territoryId, channelId, districtId });
  res.json({ success: true, count: data.length, data });
}