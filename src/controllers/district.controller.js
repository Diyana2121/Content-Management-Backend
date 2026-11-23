import * as districtService from '../services/district.service.js';

export async function listDistricts(req, res) {
  const data = await districtService.getAllDistricts();
  res.json({ success: true, count: data.length, data });
}